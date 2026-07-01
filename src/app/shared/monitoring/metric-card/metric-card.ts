import { Component, computed, input } from '@angular/core';
import { formatMoney } from '../../../../lib/utils/money';

@Component({
  selector: 'app-metric-card',
  standalone: true,
  imports: [],
  templateUrl: './metric-card.html',
})
export class MetricCardComponent {
  readonly label = input('');
  readonly value = input<number>(0);
  readonly subValue = input<string>('');
  readonly iconBg = input('bg-blue-50');
  readonly trend = input<{ value: number; direction: 'up' | 'down' } | null>(null);
  readonly isCurrency = input(false);
  readonly isDecimal = input(false);
  readonly isPercentage = input(false);

  readonly displayValue = computed(() => {
    const v = this.value();
    if (this.isCurrency()) return formatMoney(v);
    if (this.isDecimal()) return v.toFixed(2);
    if (this.isPercentage()) return v.toFixed(1) + '%';
    return v.toLocaleString('es-CO');
  });

  readonly trendAbs = computed(() => {
    const t = this.trend();
    return t ? Math.abs(t.value).toFixed(1) : '0';
  });
}
