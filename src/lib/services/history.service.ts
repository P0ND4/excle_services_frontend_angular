import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { endpoints } from '../api/endpoints';
import { extractData, type ApiSuccessResponse } from '../api/client';
import type { HistoryListResponse, HistoryType } from '../types/history';

@Injectable({ providedIn: 'root' })
export class HistoryService {
  private readonly http = inject(HttpClient);

  async getUserHistory(params: {
    page?: number;
    pageSize?: number;
    historyTypeId?: number;
  }): Promise<HistoryListResponse> {
    const query = new URLSearchParams();
    if (params.page) query.set('page', String(params.page));
    if (params.pageSize) query.set('pageSize', String(params.pageSize));
    if (params.historyTypeId) query.set('historyTypeId', String(params.historyTypeId));
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<HistoryListResponse>>(
        `${endpoints.history}?${query.toString()}`,
      ),
    );
    return extractData(body);
  }

  async getHistoryTypes(): Promise<HistoryType[]> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<HistoryType[]>>(endpoints.historyTypes),
    );
    return extractData(body);
  }
}
