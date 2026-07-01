import { Component, input, computed, afterNextRender, signal } from '@angular/core';
import { AreaChartModule } from '@swimlane/ngx-charts';
import type { RpsPoint } from '../../../../lib/services/monitoring-hub.service';

@Component({
  selector: 'app-rps-chart',
  standalone: true,
  imports: [AreaChartModule],
  templateUrl: './rps-chart.html',
})
export class RpsChartComponent {
  data = input<RpsPoint[]>([]);
  totalRps = input(0);

  mounted = signal(false);
  scheme = { domain: ['#06b6d4'] } as any;

  chartData = computed(() => [
    {
      name: 'RPS',
      series: this.data().map((p) => ({
        name: new Date(p.time),
        value: p.rps,
      })),
    },
  ]);

  constructor() {
    afterNextRender(() => this.mounted.set(true));
  }
}
