import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { endpoints } from '../api/endpoints';
import { extractData, type ApiSuccessResponse } from '../api/client';
import type { GatewayMetricsEvent, ServicePerfEvent } from '../signalr/admin-monitoring-hub';

export interface MonitoringMetricsResponse {
  activeUsers: number;
  totalBalance: number;
  todayConsumption: number;
  monthConsumption: number;
  eventsPerSecond: number;
  totalActiveServices: number;
  totalUsers: number;
  timestamp: string;
}

export interface ConsumptionEventResponse {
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
}

export interface TopUserSpendingResponse {
  userId: number;
  email: string;
  displayName: string;
  totalSpent: number;
  totalConsumptions: number;
  currentBalance: number;
  lastActivity: string | null;
}

export interface ServiceConsumptionResponse {
  serviceId: number;
  serviceName: string;
  serviceTypeName: string;
  totalRevenue: number;
  totalConsumptions: number;
  todayRevenue: number;
}

export interface ServiceHistoryResponse {
  serviceId: number;
  serviceName: string;
  items: Array<{
    timestamp: string;
    revenue: number;
    consumptions: number;
  }>;
  totalCount: number;
}

export interface ConsumptionHistoryResponse {
  items: ConsumptionEventResponse[];
  totalCount: number;
  page: number;
  pageSize: number;
}

@Injectable({ providedIn: 'root' })
export class ConsumptionMonitorService {
  private readonly http = inject(HttpClient);

  async getMetrics(): Promise<MonitoringMetricsResponse> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<MonitoringMetricsResponse>>(
        endpoints.admin.monitoring.metrics,
      ),
    );
    return extractData(body);
  }

  async getConsumptionHistory(params: {
    from?: string;
    to?: string;
    page?: number;
    pageSize?: number;
  }): Promise<ConsumptionHistoryResponse> {
    const searchParams = new URLSearchParams();
    if (params.from) searchParams.set('from', params.from);
    if (params.to) searchParams.set('to', params.to);
    if (params.page) searchParams.set('page', String(params.page));
    if (params.pageSize) searchParams.set('pageSize', String(params.pageSize));
    const qs = searchParams.toString();
    const url = qs
      ? `${endpoints.admin.monitoring.consumption}?${qs}`
      : endpoints.admin.monitoring.consumption;
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<ConsumptionHistoryResponse>>(url),
    );
    return extractData(body);
  }

  async getTopUsers(count = 10): Promise<TopUserSpendingResponse[]> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<TopUserSpendingResponse[]>>(
        `${endpoints.admin.monitoring.topUsers}?count=${count}`,
      ),
    );
    const data = extractData(body);
    return Array.isArray(data) ? data : [];
  }

  async getServiceHistory(params: {
    serviceId: number;
    from?: string;
    to?: string;
  }): Promise<ServiceHistoryResponse> {
    const searchParams = new URLSearchParams();
    if (params.from) searchParams.set('from', params.from);
    if (params.to) searchParams.set('to', params.to);
    const qs = searchParams.toString();
    const url = `${endpoints.admin.monitoring.serviceHistory(params.serviceId)}${qs ? `?${qs}` : ''}`;
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<ServiceHistoryResponse>>(url),
    );
    return extractData(body);
  }

  async getTopServices(count = 10): Promise<ServiceConsumptionResponse[]> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<ServiceConsumptionResponse[]>>(
        `${endpoints.admin.monitoring.topServices}?count=${count}`,
      ),
    );
    const data = extractData(body);
    return Array.isArray(data) ? data : [];
  }

  async getGatewayMetrics(): Promise<GatewayMetricsEvent> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<GatewayMetricsEvent>>(endpoints.admin.monitoring.gateway),
    );
    return extractData(body);
  }

  async getServicePerformance(): Promise<ServicePerfEvent[]> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<ServicePerfEvent[]>>(endpoints.admin.monitoring.servicePerf),
    );
    const data = extractData(body);
    return Array.isArray(data) ? data : [];
  }
}
