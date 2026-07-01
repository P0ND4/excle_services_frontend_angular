import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { endpoints } from '../api/endpoints';
import { extractData, type ApiSuccessResponse } from '../api/client';
import type {
  TokenRequest,
  TokenResponse,
  TokenGenerationResponse,
  TokenListItem,
} from '../types/token.types';

@Injectable({ providedIn: 'root' })
export class TokenService {
  private readonly http = inject(HttpClient);

  async create(data: TokenRequest): Promise<TokenResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<TokenResponse>>(endpoints.tokens, data),
    );
    return extractData(body);
  }

  async get(id: number): Promise<TokenResponse> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<TokenResponse>>(`${endpoints.tokens}/${id}`),
    );
    return extractData(body);
  }

  async update(id: number, data: TokenRequest): Promise<TokenResponse> {
    const body = await firstValueFrom(
      this.http.put<ApiSuccessResponse<TokenResponse>>(`${endpoints.tokens}/${id}`, data),
    );
    return extractData(body);
  }

  async delete(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(`${endpoints.tokens}/${id}`));
  }

  async getAllByUser(): Promise<TokenResponse[]> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<TokenResponse[]>>(endpoints.tokens),
    );
    return extractData(body);
  }

  async createToken(serviceId: number, name: string): Promise<TokenGenerationResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<TokenGenerationResponse>>(endpoints.tokens, {
        serviceId,
        name,
      }),
    );
    return extractData(body);
  }

  async getMyTokens(): Promise<TokenListItem[]> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<TokenListItem[]>>(endpoints.tokens),
    );
    return extractData(body);
  }
}
