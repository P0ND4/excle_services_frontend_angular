import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { endpoints } from '../api/endpoints';
import { extractData, type ApiSuccessResponse } from '../api/client';

export interface ServiceForwardRequest {
  path: string;
  method: string;
  body?: unknown;
}

export interface ServiceForwardResponse {
  data: unknown;
}

@Injectable({ providedIn: 'root' })
export class ServiceForwardService {
  private readonly http = inject(HttpClient);

  async forward(service: string, request: ServiceForwardRequest): Promise<ServiceForwardResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<ServiceForwardResponse>>(endpoints.serviceForward, {
        ...request,
        service,
      }),
    );
    return extractData(body);
  }
}
