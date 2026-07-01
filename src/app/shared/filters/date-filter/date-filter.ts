import { Component, output, signal } from '@angular/core';
import { getDateRangeByPeriod } from '../../../../lib/utils/date-range';

export type FilterMode = 'monthly' | 'weekly' | 'custom';

@Component({
  selector: 'app-date-filter',
  standalone: true,
  imports: [],
  templateUrl: './date-filter.html',
})
export class DateFilterComponent {
  readonly changed = output<{ from: string; to: string; period: string }>();

  readonly mode = signal<FilterMode>('monthly');
  readonly customFrom = signal('');
  readonly customTo = signal('');

  readonly modes: { key: FilterMode; label: string }[] = [
    { key: 'monthly', label: 'Este mes' },
    { key: 'weekly', label: 'Esta semana' },
    { key: 'custom', label: 'Personalizado' },
  ];

  setMode(newMode: FilterMode): void {
    this.mode.set(newMode);
    if (newMode === 'custom') return;

    const period = newMode === 'monthly' ? 'monthly' : 'weekly';
    const { from, to } = getDateRangeByPeriod(period);
    this.changed.emit({ from, to, period });
  }

  applyCustom(): void {
    const from = this.customFrom();
    const to = this.customTo();
    if (!from || !to) return;

    const [fy, fm, fd] = from.split('-').map(Number);
    const [ty, tm, td] = to.split('-').map(Number);
    const fromDate = new Date(Date.UTC(fy, fm - 1, fd, 0, 0, 0));
    const toDate = new Date(Date.UTC(ty, tm - 1, td, 23, 59, 59, 999));
    this.changed.emit({ from: fromDate.toISOString(), to: toDate.toISOString(), period: 'custom' });
  }

  setCustomFrom(value: string): void {
    this.customFrom.set(value);
  }

  setCustomTo(value: string): void {
    this.customTo.set(value);
  }
}
