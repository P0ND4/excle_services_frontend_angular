import { Component, input, computed } from '@angular/core';
import { AreaChartModule } from '@swimlane/ngx-charts';
import type { DataPointDto } from '../../../../lib/services/admin.service';
import { formatMoneyAxis } from '../../../../lib/utils/money';

@Component({
  selector: 'app-revenue-chart',
  standalone: true,
  imports: [AreaChartModule],
  templateUrl: './revenue-chart.html',
})
export class RevenueChartComponent {
  data = input<DataPointDto[]>([]);
  period = input<string>('monthly');

  scheme = { domain: ['#0f172a'] } as any;

  chartData = computed(() => {
    const items = this.data();
    return [
      {
        name: 'Ingresos',
        series: items.map((d) => ({
          name: this.formatLabel(d.date),
          value: d.value,
        })),
      },
    ];
  });

  private formatLabel(date: string): string {
    const d = new Date(date);
    if (this.period() === 'monthly') {
      return d.toLocaleDateString('es', { month: 'short', day: 'numeric' });
    }
    return d.toLocaleDateString('es', { month: 'short', year: '2-digit' });
  }

  yAxisTickFormat(value: number): string {
    return formatMoneyAxis(value);
  }
}
