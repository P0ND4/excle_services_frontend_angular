import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { endpoints } from '../api/endpoints';
import { extractData, type ApiSuccessResponse } from '../api/client';

export interface AdminUserResponse {
  id: number;
  email: string;
  name: string;
  lastName: string;
  accountTypeId: number;
  accountTypeName: string;
  accountStatusId: number;
  accountStatusName: string;
  emailVerified: boolean;
  balance: number;
  isExonerated: boolean;
  enterpriseName?: string;
  enterpriseNit?: string;
  enterprisePhone?: string;
  enterpriseAddress?: string;
  createdAt: string;
}

export interface AdminServiceResponse {
  id: number;
  name: string;
  key: string | null;
  description: string;
  serviceTypeId: number;
  serviceTypeName: string;
  price: number;
  createdAt: string;
}

export interface CatalogItemDto {
  id: number;
  name: string;
  description?: string;
}

export interface HistoryItemDto {
  id: number;
  userId: number;
  userEmail: string;
  historyTypeName: string;
  action: string;
  createdAt: string;
}

export interface RevenueDto {
  serviceId: number;
  serviceName: string;
  totalRevenue: number;
  consumptionCount: number;
  periodStart?: string;
  periodEnd?: string;
}

export interface DataPointDto {
  date: string;
  value: number;
}

export interface DashboardStatsResponse {
  totalUsers: number;
  activeUsers: number;
  bannedUsers: number;
  totalServices: number;
  totalRevenue: number;
  totalApiTokens: number;
  periodStart?: string;
  periodEnd?: string;
  dataRevenue: DataPointDto[];
  dataUsers: DataPointDto[];
}

export interface PagedResponse<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}

export interface CreateUserPayload {
  email: string;
  name: string;
  lastName: string;
  enterpriseName?: string;
  enterpriseNit?: string;
  enterprisePhone?: string;
  enterpriseAddress?: string;
  password: string;
  accountTypeId: number;
  accountStatusId: number;
  balance?: number;
  isExonerated?: boolean;
}

export interface UpdateUserPayload {
  email?: string;
  name?: string;
  lastName?: string;
  enterpriseName?: string;
  enterpriseNit?: string;
  enterprisePhone?: string;
  enterpriseAddress?: string;
  password?: string;
  accountTypeId?: number;
  accountStatusId?: number;
  balance?: number;
  isExonerated?: boolean;
}

export interface HistoryQuery {
  userId?: number;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  pageSize?: number;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly http = inject(HttpClient);

  async listUsers(
    page = 1,
    pageSize = 20,
    search?: string,
    statusId?: number,
    typeId?: number,
  ): Promise<PagedResponse<AdminUserResponse>> {
    const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
    if (search) params.set('search', search);
    if (statusId != null) params.set('statusId', String(statusId));
    if (typeId != null) params.set('typeId', String(typeId));
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<PagedResponse<AdminUserResponse>>>(
        `${endpoints.admin.users}?${params}`,
      ),
    );
    return extractData(body);
  }

  async getUser(id: number): Promise<AdminUserResponse> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<AdminUserResponse>>(endpoints.admin.userById(id)),
    );
    return extractData(body);
  }

  async createUser(data: CreateUserPayload): Promise<AdminUserResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<AdminUserResponse>>(endpoints.admin.users, data),
    );
    return extractData(body);
  }

  async updateUser(id: number, data: UpdateUserPayload): Promise<AdminUserResponse> {
    const body = await firstValueFrom(
      this.http.put<ApiSuccessResponse<AdminUserResponse>>(endpoints.admin.updateUser(id), data),
    );
    return extractData(body);
  }

  async deleteUser(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(endpoints.admin.userById(id)));
  }

  async updateUserStatus(id: number, statusId: number): Promise<AdminUserResponse> {
    const body = await firstValueFrom(
      this.http.put<ApiSuccessResponse<AdminUserResponse>>(endpoints.admin.updateUserStatus(id), {
        statusId,
      }),
    );
    return extractData(body);
  }

  async getService(id: number): Promise<AdminServiceResponse> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<AdminServiceResponse>>(endpoints.admin.serviceById(id)),
    );
    return extractData(body);
  }

  async listServices(page = 1, pageSize = 20, search?: string): Promise<PagedResponse<AdminServiceResponse>> {
    const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
    if (search) params.set('search', search);
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<PagedResponse<AdminServiceResponse>>>(
        `${endpoints.admin.services}?${params}`,
      ),
    );
    return extractData(body);
  }

  async createService(data: {
    name: string;
    description: string;
    price: number;
    serviceTypeId: number;
  }): Promise<AdminServiceResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<AdminServiceResponse>>(endpoints.admin.services, data),
    );
    return extractData(body);
  }

  async updateService(
    id: number,
    data: { name: string; description: string; price: number; serviceTypeId: number },
  ): Promise<AdminServiceResponse> {
    const body = await firstValueFrom(
      this.http.put<ApiSuccessResponse<AdminServiceResponse>>(endpoints.admin.serviceById(id), data),
    );
    return extractData(body);
  }

  async deleteService(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(endpoints.admin.serviceById(id)));
  }

  async getServiceRevenue(id: number, from?: string, to?: string): Promise<RevenueDto> {
    const params = new URLSearchParams();
    if (from) params.set('from', from);
    if (to) params.set('to', to);
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<RevenueDto>>(
        `${endpoints.admin.serviceRevenue(id)}?${params}`,
      ),
    );
    return extractData(body);
  }

  async getAccountTypes(): Promise<CatalogItemDto[]> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<CatalogItemDto[]>>(endpoints.admin.accountTypes),
    );
    return extractData(body);
  }

  async getAccountStatuses(): Promise<CatalogItemDto[]> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<CatalogItemDto[]>>(endpoints.admin.accountStatuses),
    );
    return extractData(body);
  }

  async getServiceTypes(): Promise<CatalogItemDto[]> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<CatalogItemDto[]>>(endpoints.admin.serviceTypes),
    );
    return extractData(body);
  }

  async getHistory(query?: HistoryQuery): Promise<PagedResponse<HistoryItemDto>> {
    const params = new URLSearchParams();
    if (query?.page) params.set('page', String(query.page));
    params.set('pageSize', String(query?.pageSize ?? 20));
    if (query?.userId) params.set('userId', String(query.userId));
    if (query?.dateFrom) params.set('dateFrom', query.dateFrom);
    if (query?.dateTo) params.set('dateTo', query.dateTo);
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<PagedResponse<HistoryItemDto>>>(
        `${endpoints.admin.history}?${params}`,
      ),
    );
    return extractData(body);
  }

  async getStats(from?: string, to?: string, period?: string): Promise<DashboardStatsResponse> {
    const params = new URLSearchParams();
    if (from) params.set('from', from);
    if (to) params.set('to', to);
    if (period) params.set('period', period);
    const qs = params.toString();
    const url = qs ? `${endpoints.admin.stats}?${qs}` : endpoints.admin.stats;
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<DashboardStatsResponse>>(url),
    );
    return extractData(body);
  }
}
