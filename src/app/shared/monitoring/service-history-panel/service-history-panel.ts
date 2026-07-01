import { Component, input, output, inject, signal, computed, DestroyRef, OnInit, effect } from '@angular/core';
import { ConsumptionMonitorService } from '../../../../lib/services/consumption-monitor.service';
import { adminMonitoringHub } from '../../../../lib/signalr/admin-monitoring-hub';
import { formatMoney } from '../../../../lib/utils/money';
import { ServiceHistoryChartComponent, type ServiceHistoryDataPoint } from '../../charts/service-history-chart/service-history-chart';

type TimeRange = '1D' | '7D' | '30D';

function getRange(range: TimeRange): { from: string; to: string } {
  const now = new Date();
  const to = now.toISOString();
  const from = new Date(now);
  if (range === '1D') from.setDate(from.getDate() - 1);
  else if (range === '7D') from.setDate(from.getDate() - 7);
  else from.setDate(from.getDate() - 30);
  return { from: from.toISOString(), to };
}

@Component({
  selector: 'app-service-history-panel',
  standalone: true,
  imports: [ServiceHistoryChartComponent],
  templateUrl: './service-history-panel.html',
})
export class ServiceHistoryPanelComponent implements OnInit {
  readonly serviceId = input.required<number>();
  readonly serviceName = input('');
  readonly closed = output<void>();

  private readonly monitorService = inject(ConsumptionMonitorService);
  private readonly destroyRef = inject(DestroyRef);

  readonly range = signal<TimeRange>('7D');
  readonly data = signal<ServiceHistoryDataPoint[]>([]);
  readonly loading = signal(true);
  readonly liveUpdating = signal(false);

  private refreshTimeout: ReturnType<typeof setTimeout> | null = null;

  readonly totalRevenue = computed(() => this.data().reduce((sum, i) => sum + i.revenue, 0));
  readonly totalConsumptions = computed(() => this.data().reduce((sum, i) => sum + i.consumptions, 0));

  readonly ranges: TimeRange[] = ['1D', '7D', '30D'];

  constructor() {
    effect(() => {
      const r = this.range();
      void this.loadData(r);
    });
  }

  ngOnInit(): void {
    const unsubscribe = adminMonitoringHub.onConsumptionEvent((event) => {
      if (event.serviceName?.toLowerCase() !== this.serviceName().toLowerCase()) return;
      if (this.refreshTimeout) clearTimeout(this.refreshTimeout);
      this.refreshTimeout = setTimeout(async () => {
        this.liveUpdating.set(true);
        await this.loadData(this.range());
        this.liveUpdating.set(false);
      }, 2000);
    });

    this.destroyRef.onDestroy(() => {
      unsubscribe();
      if (this.refreshTimeout) clearTimeout(this.refreshTimeout);
    });
  }

  async loadData(range: TimeRange): Promise<void> {
    this.loading.set(true);
    try {
      const { from, to } = getRange(range);
      const result = await this.monitorService.getServiceHistory({ serviceId: this.serviceId(), from, to });
      this.data.set(result.items.map((i) => ({ timestamp: i.timestamp, revenue: i.revenue, consumptions: i.consumptions })));
    } catch {
      // silent
    } finally {
      this.loading.set(false);
    }
  }

  formatCurrency(value: number): string { return formatMoney(value); }

  formatDateTime(dateStr: string): string {
    return new Date(dateStr).toLocaleString('es-CO', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  }

  close(): void { this.closed.emit(); }
}
