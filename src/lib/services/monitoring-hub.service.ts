import { Injectable, inject, signal } from '@angular/core';
import {
  adminMonitoringHub,
  type ConsumptionEvent,
  type GatewayMetricsEvent,
  type ServicePerfEvent,
} from '../signalr/admin-monitoring-hub';
import { ConsumptionMonitorService } from './consumption-monitor.service';
import type {
  MonitoringMetricsResponse,
  TopUserSpendingResponse,
  ServiceConsumptionResponse,
} from './consumption-monitor.service';

export type ConnectionState = 'connected' | 'disconnected' | 'connecting';

export interface RpsPoint {
  time: string;
  rps: number;
}

export interface AggregatedSecond {
  second: string;
  count: number;
  totalAmount: number;
  events: ConsumptionEvent[];
}

@Injectable({ providedIn: 'root' })
export class MonitoringHubService {
  private readonly monitoringService = inject(ConsumptionMonitorService);

  readonly connectionState = signal<ConnectionState>('disconnected');
  readonly metrics = signal<MonitoringMetricsResponse | null>(null);
  readonly gatewayMetrics = signal<GatewayMetricsEvent | null>(null);
  readonly servicePerfMap = signal<Map<string, ServicePerfEvent>>(new Map());
  readonly events = signal<ConsumptionEvent[]>([]);
  readonly aggregatedFeed = signal<AggregatedSecond[]>([]);
  readonly rpsHistory = signal<RpsPoint[]>([]);
  readonly topUsers = signal<TopUserSpendingResponse[]>([]);
  readonly topServices = signal<ServiceConsumptionResponse[]>([]);
  readonly loading = signal(true);

  private cleanupFns: Array<() => void> = [];
  private pollInterval: ReturnType<typeof setInterval> | null = null;
  private prevConnectionState: ConnectionState = 'disconnected';

  async refresh(): Promise<void> {
    const [metricsResult, usersResult, servicesResult] = await Promise.allSettled([
      this.monitoringService.getMetrics(),
      this.monitoringService.getTopUsers(10),
      this.monitoringService.getTopServices(10),
    ]);
    if (metricsResult.status === 'fulfilled') this.metrics.set(metricsResult.value);
    if (usersResult.status === 'fulfilled') this.topUsers.set(usersResult.value);
    if (servicesResult.status === 'fulfilled') this.topServices.set(servicesResult.value);
    this.loading.set(false);
  }

  async start(): Promise<void> {
    await this.refresh();
    this.registerSignalRHandlers();
    adminMonitoringHub.start().catch(console.error);

    this.pollInterval = setInterval(async () => {
      try {
        const [usersData, servicesData, metricsData] = await Promise.all([
          this.monitoringService.getTopUsers(10),
          this.monitoringService.getTopServices(10),
          this.monitoringService.getMetrics(),
        ]);
        this.topUsers.set(usersData);
        this.topServices.set(servicesData);
        this.metrics.set(metricsData);
      } catch {
        // silent
      }
    }, 30000);
  }

  async stop(): Promise<void> {
    if (this.pollInterval) {
      clearInterval(this.pollInterval);
      this.pollInterval = null;
    }
    this.cleanupFns.forEach((fn) => fn());
    this.cleanupFns = [];
    await adminMonitoringHub.stop();
  }

  private registerSignalRHandlers(): void {
    const offConsumption = adminMonitoringHub.onConsumptionEvent((event) => {
      this.events.update((prev) => {
        const next = [...prev, event];
        return next.length > 200 ? next.slice(-200) : next;
      });

      this.topUsers.update((prev) => {
        const idx = prev.findIndex((u) => u.userId === event.userId);
        if (idx === -1) {
          const newUser: TopUserSpendingResponse = {
            userId: event.userId,
            email: event.userEmail,
            displayName: event.userDisplayName,
            totalSpent: event.totalUserSpent,
            totalConsumptions: 1,
            currentBalance: 0,
            lastActivity: event.timestamp,
          };
          return [...prev, newUser].sort((a, b) => b.totalSpent - a.totalSpent);
        }
        return prev
          .map((u) =>
            u.userId === event.userId
              ? {
                  ...u,
                  totalSpent: event.totalUserSpent,
                  totalConsumptions: u.totalConsumptions + 1,
                  lastActivity: event.timestamp,
                }
              : u,
          )
          .sort((a, b) => b.totalSpent - a.totalSpent);
      });

      this.topServices.update((prev) =>
        prev.map((s) =>
          s.serviceName.toLowerCase() === event.serviceName?.toLowerCase()
            ? {
                ...s,
                totalRevenue: s.totalRevenue + (event.amount ?? 0),
                todayRevenue: s.todayRevenue + (event.amount ?? 0),
                totalConsumptions: s.totalConsumptions + 1,
              }
            : s,
        ),
      );

      const secondKey = new Date(event.timestamp).toLocaleTimeString('es-CO', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });

      this.aggregatedFeed.update((prev) => {
        const existing = prev.find((b) => b.second === secondKey);
        if (existing) {
          return prev.map((b) =>
            b.second === secondKey
              ? {
                  ...b,
                  count: b.count + 1,
                  totalAmount: b.totalAmount + (event.amount ?? 0),
                  events: [...b.events, event],
                }
              : b,
          );
        }
        const next = [
          ...prev,
          { second: secondKey, count: 1, totalAmount: event.amount ?? 0, events: [event] },
        ];
        return next.length > 60 ? next.slice(-60) : next;
      });
    });

    const offMetrics = adminMonitoringHub.onMetricsSnapshot((snapshot) => {
      this.metrics.update((prev) => ({
        monthConsumption: prev?.monthConsumption ?? 0,
        activeUsers: snapshot.totalActiveUsers,
        totalBalance: snapshot.totalBalance,
        todayConsumption: snapshot.todayConsumption,
        eventsPerSecond: snapshot.eventsPerSecond,
        totalActiveServices: snapshot.totalActiveServices ?? prev?.totalActiveServices ?? 0,
        totalUsers: snapshot.totalUsers ?? prev?.totalUsers ?? 0,
        timestamp: snapshot.lastUpdated,
      }));
    });

    const offGateway = adminMonitoringHub.onGatewayMetrics((gw) => {
      this.gatewayMetrics.set(gw);
      const timeStr = new Date().toLocaleTimeString('es-CO', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      this.rpsHistory.update((prev) => {
        const next = [...prev, { time: timeStr, rps: gw.totalRps }];
        return next.length > 60 ? next.slice(-60) : next;
      });
    });

    const offServicePerf = adminMonitoringHub.onServicePerf((services) => {
      this.servicePerfMap.set(new Map(services.map((s) => [s.serviceKey, s])));
    });

    const offConnection = adminMonitoringHub.onConnectionChange((state) => {
      this.connectionState.set(state);
      if (state === 'connected' && this.prevConnectionState !== 'connected') {
        this.refresh();
      }
      this.prevConnectionState = state;
    });

    this.cleanupFns = [offConsumption, offMetrics, offGateway, offServicePerf, offConnection];
  }
}
