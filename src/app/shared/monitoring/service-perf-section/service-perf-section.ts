import { Component, inject, signal, computed, DestroyRef, OnInit } from '@angular/core';
import { AdminService } from '../../../../lib/services/admin.service';
import { ConsumptionMonitorService } from '../../../../lib/services/consumption-monitor.service';
import { adminMonitoringHub, type ServicePerfEvent } from '../../../../lib/signalr/admin-monitoring-hub';
import { ServicePerfGridComponent } from '../service-perf-grid/service-perf-grid';
import { ServiceHistoryPanelComponent } from '../service-history-panel/service-history-panel';

export interface ServiceWithMeta {
  id: number;
  name: string;
  key: string;
  typeName: string;
  price: number;
  todayRevenue: number;
  totalRevenue: number;
  lastActivityAt: number | null;
  perf: ServicePerfEvent | null;
}

@Component({
  selector: 'app-service-perf-section',
  standalone: true,
  imports: [ServicePerfGridComponent, ServiceHistoryPanelComponent],
  templateUrl: './service-perf-section.html',
})
export class ServicePerfSectionComponent implements OnInit {
  private readonly adminService = inject(AdminService);
  private readonly monitorService = inject(ConsumptionMonitorService);
  private readonly destroyRef = inject(DestroyRef);

  readonly allServices = signal<ServiceWithMeta[]>([]);
  readonly servicePerfMap = signal<Map<string, ServicePerfEvent>>(new Map());
  readonly loading = signal(true);
  readonly selectedService = signal<ServiceWithMeta | null>(null);

  readonly servicesWithPerf = computed<ServicePerfEvent[]>(() => {
    const map = this.servicePerfMap();
    return [...map.values()];
  });

  async ngOnInit(): Promise<void> {
    await this.loadServices();

    const offPerf = adminMonitoringHub.onServicePerf((services) => {
      this.servicePerfMap.set(new Map(services.map((s) => [s.serviceKey, s])));
    });

    const offConsumption = adminMonitoringHub.onConsumptionEvent((event) => {
      if (!event.serviceName) return;
      const now = Date.now();
      this.allServices.update((prev) =>
        prev.map((s) =>
          s.name.toLowerCase() === event.serviceName.toLowerCase()
            ? { ...s, lastActivityAt: now, todayRevenue: s.todayRevenue + (event.amount ?? 0) }
            : s,
        ),
      );
    });

    adminMonitoringHub.start().catch(() => {});

    this.destroyRef.onDestroy(() => {
      offPerf();
      offConsumption();
    });
  }

  private async loadServices(): Promise<void> {
    try {
      const [serviceList, topServices] = await Promise.all([
        this.adminService.listServices(1, 100),
        this.monitorService.getTopServices(100),
      ]);
      this.allServices.set(
        serviceList.items.map((item) => {
          const top = topServices.find((s) => s.serviceId === item.id);
          return {
            id: item.id,
            name: item.name,
            key: item.key ?? item.name.toLowerCase().replace(/\s+/g, '-'),
            typeName: item.serviceTypeName,
            price: item.price,
            todayRevenue: top?.todayRevenue ?? 0,
            totalRevenue: top?.totalRevenue ?? 0,
            lastActivityAt: null,
            perf: null,
          };
        }),
      );
    } catch {
      // silent
    } finally {
      this.loading.set(false);
    }
  }

  onServiceSelected(perf: ServicePerfEvent): void {
    const svc = this.allServices().find(
      (s) => s.key === perf.serviceKey || s.name.toLowerCase() === perf.serviceName.toLowerCase(),
    );
    if (svc) this.selectedService.set(svc);
  }
}
