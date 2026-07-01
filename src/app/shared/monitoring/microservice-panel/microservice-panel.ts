import { Component, inject, signal, DestroyRef, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { switchMap, startWith } from 'rxjs/operators';
import { AdminService } from '../../../../lib/services/admin.service';
import { ConsumptionMonitorService } from '../../../../lib/services/consumption-monitor.service';
import { adminMonitoringHub } from '../../../../lib/signalr/admin-monitoring-hub';
import { ServiceHistoryPanelComponent } from '../service-history-panel/service-history-panel';
import { formatMoney } from '../../../../lib/utils/money';

interface ServiceWithMetrics {
  id: number;
  name: string;
  typeName: string;
  todayRevenue: number;
  totalRevenue: number;
  todayConsumptions: number;
  totalConsumptions: number;
  price: number;
  lastActivityAt: number | null;
}

const TYPE_COLORS: Record<string, { badge: string; dot: string }> = {
  ia: { badge: 'bg-violet-100 text-violet-700 border-violet-200', dot: 'bg-violet-500' },
  payment: { badge: 'bg-emerald-100 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
  notification: { badge: 'bg-amber-100 text-amber-700 border-amber-200', dot: 'bg-amber-500' },
  email: { badge: 'bg-sky-100 text-sky-700 border-sky-200', dot: 'bg-sky-500' },
  storage: { badge: 'bg-orange-100 text-orange-700 border-orange-200', dot: 'bg-orange-500' },
  default: { badge: 'bg-slate-100 text-slate-600 border-slate-200', dot: 'bg-slate-400' },
};

@Component({
  selector: 'app-microservice-panel',
  standalone: true,
  imports: [ServiceHistoryPanelComponent],
  templateUrl: './microservice-panel.html',
})
export class MicroservicePanelComponent implements OnInit {
  private readonly adminService = inject(AdminService);
  private readonly monitorService = inject(ConsumptionMonitorService);
  private readonly destroyRef = inject(DestroyRef);

  readonly services = signal<ServiceWithMetrics[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly selectedServiceId = signal<number | null>(null);
  readonly now = signal(Date.now());

  ngOnInit(): void {
    interval(30000)
      .pipe(startWith(0), switchMap(() => this.loadServices()), takeUntilDestroyed(this.destroyRef))
      .subscribe();

    const unsubConsumption = adminMonitoringHub.onConsumptionEvent((event) => {
      this.services.update((prev) =>
        prev.map((s) =>
          s.name.toLowerCase() === event.serviceName?.toLowerCase()
            ? { ...s, todayRevenue: s.todayRevenue + event.amount, todayConsumptions: s.todayConsumptions + 1, lastActivityAt: Date.now() }
            : s,
        ),
      );
    });

    interval(1000).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.now.set(Date.now()));

    this.destroyRef.onDestroy(() => unsubConsumption());
  }

  private async loadServices(): Promise<void> {
    try {
      this.error.set(null);
      const [serviceList, topServices] = await Promise.all([
        this.adminService.listServices(1, 100),
        this.monitorService.getTopServices(50),
      ]);

      const flat: ServiceWithMetrics[] = serviceList.items.map((item) => {
        const top = topServices.find((s) => s.serviceId === item.id);
        return {
          id: item.id,
          name: item.name,
          typeName: item.serviceTypeName,
          todayRevenue: top?.todayRevenue ?? 0,
          totalRevenue: top?.totalRevenue ?? 0,
          todayConsumptions: 0,
          totalConsumptions: top?.totalConsumptions ?? 0,
          price: item.price,
          lastActivityAt: null,
        };
      });

      flat.sort((a, b) => a.typeName.localeCompare(b.typeName));
      this.services.set(flat);
    } catch {
      this.error.set('No se pudieron cargar los microservicios');
    } finally {
      this.loading.set(false);
    }
  }

  isLive(svc: ServiceWithMetrics): boolean {
    return svc.lastActivityAt !== null && this.now() - svc.lastActivityAt < 10000;
  }

  getTypeColors(typeName: string): { badge: string; dot: string } {
    const key = typeName.toLowerCase();
    if (key.includes('ia') || key.includes('ai')) return TYPE_COLORS['ia'];
    if (key.includes('pag') || key.includes('payment')) return TYPE_COLORS['payment'];
    if (key.includes('notif')) return TYPE_COLORS['notification'];
    if (key.includes('email') || key.includes('mail')) return TYPE_COLORS['email'];
    if (key.includes('stor')) return TYPE_COLORS['storage'];
    return TYPE_COLORS['default'];
  }

  selectedServiceName(): string {
    const id = this.selectedServiceId();
    return this.services().find((s) => s.id === id)?.name ?? '';
  }

  formatMoney = formatMoney;

  formatNumber(value: number): string {
    if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
    return value.toLocaleString('es-CO');
  }
}
