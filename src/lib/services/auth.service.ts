import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { endpoints } from '../api/endpoints';
import { extractData, type ApiSuccessResponse } from '../api/client';
import type {
  LoginRequest,
  RegisterRequest,
  RegisterResponse,
  GoogleTokenRequest,
  GithubTokenRequest,
  AppleTokenRequest,
  RecoveryRequest,
  VerifyRecoveryRequest,
  AuthResponse,
  VerifyRecoveryResponse,
  UpdateProfileRequest,
  UserData,
} from '../types/auth.types';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<AuthResponse>>(endpoints.auth.login, credentials),
    );
    return extractData(body);
  }

  async register(data: RegisterRequest): Promise<RegisterResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<RegisterResponse>>(endpoints.auth.register, data),
    );
    return extractData(body);
  }

  async google(token: GoogleTokenRequest): Promise<AuthResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<AuthResponse>>(endpoints.auth.google, token),
    );
    return extractData(body);
  }

  async github(token: GithubTokenRequest): Promise<AuthResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<AuthResponse>>(endpoints.auth.github, token),
    );
    return extractData(body);
  }

  async apple(token: AppleTokenRequest): Promise<AuthResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<AuthResponse>>(endpoints.auth.apple, token),
    );
    return extractData(body);
  }

  async recovery(data: RecoveryRequest): Promise<void> {
    await firstValueFrom(this.http.post<ApiSuccessResponse<void>>(endpoints.auth.recovery, data));
  }

  async resendVerification(email: string): Promise<{ message: string }> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<{ message: string }>>(endpoints.auth.resendVerification, { email }),
    );
    return extractData(body);
  }

  async verifyRecovery(data: VerifyRecoveryRequest): Promise<VerifyRecoveryResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<VerifyRecoveryResponse>>(endpoints.auth.verifyRecovery, data),
    );
    return extractData(body);
  }

  async logout(): Promise<void> {
    await firstValueFrom(
      this.http.post<ApiSuccessResponse<void>>(endpoints.auth.logout, undefined),
    );
  }

  async verifyEmail(email: string, code: string): Promise<{ verified: boolean }> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<{ verified: boolean }>>(endpoints.auth.verifyEmail, { email, code }),
    );
    return extractData(body);
  }

  async resetPassword(email: string, code: string, newPassword: string): Promise<{ success: boolean }> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<{ success: boolean }>>(endpoints.auth.resetPassword, {
        email,
        code,
        newPassword,
      }),
    );
    return extractData(body);
  }

  async updateProfile(data: UpdateProfileRequest): Promise<UserData> {
    const body = await firstValueFrom(
      this.http.put<ApiSuccessResponse<UserData>>(endpoints.profile, data),
    );
    return extractData(body);
  }

  async me(): Promise<UserData> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<UserData>>(endpoints.auth.me),
    );
    return extractData(body);
  }
}
