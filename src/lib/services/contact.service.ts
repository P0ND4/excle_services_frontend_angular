import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { endpoints } from '../api/endpoints';
import { extractData, type ApiSuccessResponse } from '../api/client';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);

  async sendMessage(
    email: string,
    subject: string,
    message: string,
  ): Promise<{ sent: boolean }> {
    const body = await firstValueFrom(
      this.http.post<ApiSuccessResponse<{ sent: boolean }>>(endpoints.contact, {
        email,
        subject,
        message,
      }),
    );
    return extractData(body);
  }
}
