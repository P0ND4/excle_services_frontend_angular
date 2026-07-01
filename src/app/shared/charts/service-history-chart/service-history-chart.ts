import { Component, input, computed } from '@angular/core';
import { LineChartModule } from '@swimlane/ngx-charts';
import { formatMoneyAxis } from '../../../../lib/utils/money';

export interface ServiceHistoryDataPoint {
  timestamp: string;
  revenue: number;
  consumptions: number;
}

@Component({
  selector: 'app-service-history-chart',
  standalone: true,
  imports: [LineChartModule],
  templateUrl: './service-history-chart.html',
})
export class ServiceHistoryChartComponent {
  data = input<ServiceHistoryDataPoint[]>([]);

  scheme = { domain: ['#38bdf8'] } as any;

  chartData = computed(() => {
    const items = this.data();
    return [
      {
        name: 'Ingresos',
        series: items.map((d) => ({ name: new Date(d.timestamp), value: d.revenue })),
      },
      {
        name: 'Consumos',
        series: items.map((d) => ({ name: new Date(d.timestamp), value: d.consumptions })),
      },
    ];
  });

  yAxisTickFormat(value: number): string {
    return formatMoneyAxis(value);
  }
}
