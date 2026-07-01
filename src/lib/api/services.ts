import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { extractData, type ApiSuccessResponse } from './client';

export interface ServiceInfo {
  id: number;
  name: string;
  description: string;
  serviceType: string;
  price: number;
  key: string | null;
}

@Injectable({ providedIn: 'root' })
export class ServiceCatalogService {
  private readonly http = inject(HttpClient);

  async fetchServiceCatalog(): Promise<
    Record<number, { name: string; description: string; serviceType?: string; price?: number }>
  > {
    try {
      const body = await firstValueFrom(
        this.http.get<ApiSuccessResponse<ServiceInfo[]>>('/service/catalog'),
      );
      const services = extractData(body);
      const catalog: Record<
        number,
        { name: string; description: string; serviceType?: string; price?: number }
      > = {};
      for (const svc of services) {
        catalog[svc.id] = {
          name: svc.name,
          description: svc.description || '',
          serviceType: svc.serviceType,
          price: svc.price,
        };
      }
      return catalog;
    } catch {
      return {};
    }
  }

  async fetchServiceList(): Promise<ServiceInfo[]> {
    try {
      const body = await firstValueFrom(
        this.http.get<ApiSuccessResponse<ServiceInfo[]>>('/service/catalog'),
      );
      return extractData(body);
    } catch {
      return [];
    }
  }
}
