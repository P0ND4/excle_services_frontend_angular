import { Component, input, computed } from '@angular/core';
import { BarChartModule } from '@swimlane/ngx-charts';
import type { DataPointDto } from '../../../../lib/services/admin.service';

@Component({
  selector: 'app-user-growth-chart',
  standalone: true,
  imports: [BarChartModule],
  templateUrl: './user-growth-chart.html',
})
export class UserGrowthChartComponent {
  data = input<DataPointDto[]>([]);
  period = input<string>('monthly');

  scheme = { domain: ['#f97316'] } as any;

  chartData = computed(() =>
    this.data().map((d) => ({
      name: this.formatLabel(d.date),
      value: d.value,
    })),
  );

  private formatLabel(date: string): string {
    const d = new Date(date);
    if (this.period() === 'monthly') {
      return d.toLocaleDateString('es', { month: 'short', day: 'numeric' });
    }
    return d.toLocaleDateString('es', { month: 'short', year: '2-digit' });
  }
}
