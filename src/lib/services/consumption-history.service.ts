import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { endpoints } from '../api/endpoints';
import { extractData, type ApiSuccessResponse } from '../api/client';
import type { ConsumptionHistoryResponse } from '../types/consumption-history.types';

@Injectable({ providedIn: 'root' })
export class ConsumptionHistoryService {
  private readonly http = inject(HttpClient);

  async getConsumptionHistory(params: {
    serviceId?: number;
    from?: string;
    to?: string;
    page?: number;
    pageSize?: number;
  }): Promise<ConsumptionHistoryResponse> {
    const searchParams = new URLSearchParams();
    if (params.serviceId !== undefined) searchParams.set('serviceId', String(params.serviceId));
    if (params.from) searchParams.set('from', params.from);
    if (params.to) searchParams.set('to', params.to);
    if (params.page) searchParams.set('page', String(params.page));
    if (params.pageSize) searchParams.set('pageSize', String(params.pageSize));
    const qs = searchParams.toString();
    const url = qs
      ? `${endpoints.userServices}/consumption-history?${qs}`
      : `${endpoints.userServices}/consumption-history`;
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<ConsumptionHistoryResponse>>(url),
    );
    return extractData(body);
  }
}
