import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { endpoints } from '../api/endpoints';
import { extractData, type ApiSuccessResponse } from '../api/client';
import type {
  UserServiceRequest,
  UserServiceResponse,
  CreateUserServicePayload,
  UpdateAlarmPayload,
} from '../types/user-service.types';

@Injectable({ providedIn: 'root' })
export class UserServiceService {
  private readonly http = inject(HttpClient);

  async create(data: UserServiceRequest): Promise<UserServiceResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<UserServiceResponse>>(endpoints.userServices, data),
    );
    return extractData(body);
  }

  async get(id: number): Promise<UserServiceResponse> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<UserServiceResponse>>(`${endpoints.userServices}/${id}`),
    );
    return extractData(body);
  }

  async update(id: number, data: UserServiceRequest): Promise<UserServiceResponse> {
    const body = await firstValueFrom(
      this.http.put<ApiSuccessResponse<UserServiceResponse>>(
        `${endpoints.userServices}/${id}`,
        data,
      ),
    );
    return extractData(body);
  }

  async delete(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(`${endpoints.userServices}/${id}`));
  }

  async getAllByUser(): Promise<UserServiceResponse[]> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<UserServiceResponse[]>>(endpoints.userServices),
    );
    return extractData(body);
  }

  async getMyServices(): Promise<UserServiceResponse[]> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<UserServiceResponse[]>>(endpoints.userServicesMe),
    );
    return extractData(body);
  }

  async createMyService(data: CreateUserServicePayload): Promise<UserServiceResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<UserServiceResponse>>(endpoints.userServices, data),
    );
    return extractData(body);
  }

  async updateAlarm(id: number, data: UpdateAlarmPayload): Promise<UserServiceResponse> {
    const body = await firstValueFrom(
      this.http.put<ApiSuccessResponse<UserServiceResponse>>(
        `${endpoints.userServices}/${id}/alarm`,
        data,
      ),
    );
    return extractData(body);
  }

  async updateServiceLimit(
    id: number,
    serviceLimit: number | null,
  ): Promise<UserServiceResponse> {
    const body = await firstValueFrom(
      this.http.put<ApiSuccessResponse<UserServiceResponse>>(
        `${endpoints.userServices}/${id}/limit`,
        { ServiceLimit: serviceLimit },
      ),
    );
    return extractData(body);
  }
}
