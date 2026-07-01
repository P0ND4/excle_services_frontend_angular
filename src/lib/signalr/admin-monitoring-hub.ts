import * as signalR from '@microsoft/signalr';
import { environment } from '../../environments/environment';

const API_BASE = environment.apiUrl;
const HUB_URL = `${API_BASE}/hubs/admin-monitoring`;

export interface ConsumptionEvent {
  eventId: string;
  timestamp: string;
  userId: number;
  userEmail: string;
  userDisplayName: string;
  serviceName: string;
  serviceTypeName: string;
  amount: number;
  balanceAfter: number;
  totalUserSpent: number;
  userActiveServices: number;
}

export interface MonitoringMetricsSnapshot {
  totalActiveUsers: number;
  totalBalance: number;
  todayConsumption: number;
  eventsPerSecond: number;
  totalActiveServices: number;
  totalUsers: number;
  lastUpdated: string;
}

export interface GatewayMetricsEvent {
  cpuPercent: number;
  workingSetMb: number;
  gcMemoryMb: number;
  threadCount: number;
  uptimeSeconds: number;
  totalRps: number;
}

export interface ServicePerfEvent {
  serviceKey: string;
  serviceName: string;
  rps: number;
  errorRatePct: number;
  avgLatencyMs: number;
  totalRequests: number;
  totalErrors: number;
  // Health metrics (null = not yet polled or unreachable)
  cpuPercent?: number | null;
  rssMemoryMb?: number | null;
  heapUsedMb?: number | null;
  uptimeSeconds?: number | null;
  isReachable?: boolean;
}

type ConnectionState = 'connected' | 'disconnected' | 'connecting';

type OnConsumptionEventHandler = (event: ConsumptionEvent) => void;
type OnMetricsSnapshotHandler = (metrics: MonitoringMetricsSnapshot) => void;
type OnConnectionChangeHandler = (state: ConnectionState) => void;
type OnGatewayMetricsHandler = (event: GatewayMetricsEvent) => void;
type OnServicePerfHandler = (events: ServicePerfEvent[]) => void;

class AdminMonitoringHubClient {
  private _hubConnection: signalR.HubConnection | null = null;
  private _connectionState: ConnectionState = 'disconnected';
  private _startPromise: Promise<void> | null = null;
  private _stopPromise: Promise<void> | null = null;
  private _onConsumptionHandlers: Set<OnConsumptionEventHandler> = new Set();
  private _onMetricsHandlers: Set<OnMetricsSnapshotHandler> = new Set();
  private _onConnectionHandlers: Set<OnConnectionChangeHandler> = new Set();
  private _onGatewayHandlers: Set<OnGatewayMetricsHandler> = new Set();
  private _onServicePerfHandlers: Set<OnServicePerfHandler> = new Set();

  get connectionState(): ConnectionState {
    return this._connectionState;
  }

  async start(): Promise<void> {
    // Guard: already connected
    if (this._hubConnection?.state === signalR.HubConnectionState.Connected) {
      return;
    }

    // If a stop is in progress, wait for it to complete before starting.
    if (this._stopPromise) {
      await this._stopPromise;
    }

    // If another start call is in flight, wait for it. If that start fails,
    // continue and attempt a fresh start below.
    if (this._startPromise) {
      try {
        await this._startPromise;
        return;
      } catch {
        // Ignore and continue with a fresh start attempt.
      }
    }

    this._startPromise = (async () => {
      const conn = new signalR.HubConnectionBuilder()
        .withUrl(HUB_URL, {
          withCredentials: true,
        })
        .withAutomaticReconnect({
          nextRetryDelayInMilliseconds: (retryContext) => {
            // Exponential backoff: 1s, 2s, 4s, 8s, max 30s
            const delay = Math.min(1000 * Math.pow(2, retryContext.previousRetryCount), 30000);
            return delay;
          },
        })
        .configureLogging(signalR.LogLevel.None)
        .build();

      this._hubConnection = conn;

      // Register event handlers
      conn.on('OnConsumptionEvent', (event: ConsumptionEvent) => {
        this._onConsumptionHandlers.forEach((handler) => handler(event));
      });

      conn.on('OnMetricsSnapshot', (metrics: MonitoringMetricsSnapshot) => {
        this._onMetricsHandlers.forEach((handler) => handler(metrics));
      });

      conn.on('OnGatewayMetrics', (event: GatewayMetricsEvent) => {
        this._onGatewayHandlers.forEach((handler) => handler(event));
      });

      conn.on('OnServicePerfUpdate', (events: ServicePerfEvent[]) => {
        this._onServicePerfHandlers.forEach((handler) => handler(events));
      });

      // Connection state change handlers
      conn.onclose(() => {
        this._setConnectionState('disconnected');
      });

      conn.onreconnecting(() => {
        this._setConnectionState('connecting');
      });

      conn.onreconnected(() => {
        this._setConnectionState('connected');
      });

      this._setConnectionState('connecting');

      try {
        await conn.start();
        this._setConnectionState('connected');

        // Join the admin monitoring group
        await conn.invoke('JoinMonitoring');
      } catch (error) {
        this._setConnectionState('disconnected');
        console.error('[AdminMonitoringHub] Failed to start connection:', error);
        throw error;
      }
    })();

    try {
      await this._startPromise;
    } finally {
      this._startPromise = null;
    }
  }

  async stop(): Promise<void> {
    if (this._stopPromise) {
      await this._stopPromise;
      return;
    }

    this._stopPromise = (async () => {
      // If a start is in flight, let it finish first to avoid aborting negotiation.
      if (this._startPromise) {
        try {
          await this._startPromise;
        } catch {
          // Ignore; we'll proceed to stop whatever exists.
        }
      }

      const conn = this._hubConnection;
      if (!conn) {
        this._setConnectionState('disconnected');
        return;
      }

      // Only invoke LeaveMonitoring if connected, otherwise skip
      const state = conn.state;
      try {
        if (state === signalR.HubConnectionState.Connected) {
          await conn.invoke('LeaveMonitoring');
        }
        await conn.stop();
      } catch (error) {
        console.error('[AdminMonitoringHub] Error stopping connection:', error);
      } finally {
        if (this._hubConnection === conn) {
          this._hubConnection = null;
        }
        this._setConnectionState('disconnected');
      }
    })();

    try {
      await this._stopPromise;
    } finally {
      this._stopPromise = null;
    }
  }

  onConsumptionEvent(handler: OnConsumptionEventHandler): () => void {
    this._onConsumptionHandlers.add(handler);
    return () => this._onConsumptionHandlers.delete(handler);
  }

  onMetricsSnapshot(handler: OnMetricsSnapshotHandler): () => void {
    this._onMetricsHandlers.add(handler);
    return () => this._onMetricsHandlers.delete(handler);
  }

  onConnectionChange(handler: OnConnectionChangeHandler): () => void {
    this._onConnectionHandlers.add(handler);
    // Immediately call with current state
    handler(this._connectionState);
    return () => this._onConnectionHandlers.delete(handler);
  }

  onGatewayMetrics(handler: OnGatewayMetricsHandler): () => void {
    this._onGatewayHandlers.add(handler);
    return () => this._onGatewayHandlers.delete(handler);
  }

  onServicePerf(handler: OnServicePerfHandler): () => void {
    this._onServicePerfHandlers.add(handler);
    return () => this._onServicePerfHandlers.delete(handler);
  }

  private _setConnectionState(state: ConnectionState) {
    this._connectionState = state;
    this._onConnectionHandlers.forEach((handler) => handler(state));
  }
}

// Singleton instance for admin monitoring
export const adminMonitoringHub = new AdminMonitoringHubClient();
