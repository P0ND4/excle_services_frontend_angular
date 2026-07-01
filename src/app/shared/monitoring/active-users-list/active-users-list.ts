import { Component, DestroyRef, inject, input, output, signal, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import type { TopUserSpendingResponse } from '../../../../lib/services/consumption-monitor.service';
import { formatMoney } from '../../../../lib/utils/money';

@Component({
  selector: 'app-active-users-list',
  standalone: true,
  imports: [],
  templateUrl: './active-users-list.html',
})
export class ActiveUsersListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  readonly users = input<TopUserSpendingResponse[]>([]);
  readonly openPanel = output<void>();

  readonly now = signal(Date.now());

  ngOnInit(): void {
    interval(30000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.now.set(Date.now()));
  }

  relativeTime(ts: string | null): string {
    if (!ts) return 'Sin actividad';
    const diffMs = this.now() - new Date(ts).getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return 'Ahora';
    if (diffMins < 60) return `Hace ${diffMins}m`;
    if (diffMins < 1440) return `Hace ${Math.floor(diffMins / 60)}h`;
    return new Date(ts).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' });
  }

  isRecentlyActive(ts: string | null): boolean {
    if (!ts) return false;
    return this.now() - new Date(ts).getTime() < 60000;
  }

  formatMoney = formatMoney;

  rankBg(index: number): string {
    if (index === 0) return 'bg-amber-100 text-amber-800 border border-amber-200';
    if (index === 1) return 'bg-slate-200 text-slate-600 border border-slate-300';
    if (index === 2) return 'bg-orange-100 text-orange-800 border border-orange-200';
    return 'bg-slate-100 text-slate-500 border border-slate-200';
  }

  topFive(): TopUserSpendingResponse[] {
    return this.users().slice(0, 5);
  }
}
