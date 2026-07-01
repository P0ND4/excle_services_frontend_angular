import { Component, input, computed } from '@angular/core';
import { BarChartModule } from '@swimlane/ngx-charts';
import type { ServiceConsumptionResponse } from '../../../../lib/services/consumption-monitor.service';
import { formatMoneyAxis } from '../../../../lib/utils/money';

const COLORS = ['#38bdf8', '#818cf8', '#a78bfa', '#34d399', '#fbbf24', '#f87171', '#60a5fa', '#fb923c'];

@Component({
  selector: 'app-top-consumers-chart',
  standalone: true,
  imports: [BarChartModule],
  templateUrl: './top-consumers-chart.html',
})
export class TopConsumersChartComponent {
  services = input<ServiceConsumptionResponse[]>([]);

  scheme = { domain: COLORS } as any;

  chartData = computed(() =>
    this.services().map((s, i) => ({
      name: s.serviceName,
      value: s.totalRevenue,
      extra: { color: COLORS[i % COLORS.length] },
    })),
  );

  yAxisTickFormat(value: number): string {
    return formatMoneyAxis(value);
  }
}
