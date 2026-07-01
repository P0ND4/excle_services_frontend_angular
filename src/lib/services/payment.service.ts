import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { endpoints } from '../api/endpoints';
import { extractData, type ApiSuccessResponse } from '../api/client';
import type {
  PaymentRequest,
  PaymentResponse,
  PaymentMethodRequest,
  PaymentMethodResponse,
} from '../types/payment.types';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private readonly http = inject(HttpClient);

  async createPayment(data: PaymentRequest): Promise<PaymentResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<PaymentResponse>>(endpoints.payments, data),
    );
    return extractData(body);
  }

  async getPayment(id: number): Promise<PaymentResponse> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<PaymentResponse>>(`${endpoints.payments}/${id}`),
    );
    return extractData(body);
  }

  async updatePayment(id: number, data: PaymentRequest): Promise<PaymentResponse> {
    const body = await firstValueFrom(
      this.http.put<ApiSuccessResponse<PaymentResponse>>(`${endpoints.payments}/${id}`, data),
    );
    return extractData(body);
  }

  async deletePayment(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(`${endpoints.payments}/${id}`));
  }

  async createPaymentMethod(data: PaymentMethodRequest): Promise<PaymentMethodResponse> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<PaymentMethodResponse>>(endpoints.paymentMethods, data),
    );
    return extractData(body);
  }

  async getPaymentMethod(id: number): Promise<PaymentMethodResponse> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<PaymentMethodResponse>>(`${endpoints.paymentMethods}/${id}`),
    );
    return extractData(body);
  }

  async updatePaymentMethod(id: number, data: PaymentMethodRequest): Promise<PaymentMethodResponse> {
    const body = await firstValueFrom(
      this.http.put<ApiSuccessResponse<PaymentMethodResponse>>(
        `${endpoints.paymentMethods}/${id}`,
        data,
      ),
    );
    return extractData(body);
  }

  async deletePaymentMethod(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(`${endpoints.paymentMethods}/${id}`));
  }

  async getAllPaymentsByUser(): Promise<PaymentResponse[]> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<PaymentResponse[]>>(endpoints.payments),
    );
    return extractData(body);
  }

  async getAllMethodsByUser(): Promise<PaymentMethodResponse[]> {
    const body = await firstValueFrom(
      this.http.get<ApiSuccessResponse<PaymentMethodResponse[]>>(endpoints.paymentMethods),
    );
    return extractData(body);
  }
}
