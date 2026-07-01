import { Component, DestroyRef, inject, output, signal, computed, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { ConsumptionMonitorService } from '../../../../lib/services/consumption-monitor.service';
import type { TopUserSpendingResponse } from '../../../../lib/services/consumption-monitor.service';
import { adminMonitoringHub } from '../../../../lib/signalr/admin-monitoring-hub';
import { formatMoney } from '../../../../lib/utils/money';

@Component({
  selector: 'app-all-users-panel',
  standalone: true,
  imports: [],
  templateUrl: './all-users-panel.html',
})
export class AllUsersPanelComponent implements OnInit {
  private readonly consumptionMonitor = inject(ConsumptionMonitorService);
  private readonly destroyRef = inject(DestroyRef);

  readonly closed = output<void>();

  readonly users = signal<TopUserSpendingResponse[]>([]);
  readonly searchTerm = signal('');
  readonly loading = signal(true);
  readonly nowMs = signal(Date.now());

  readonly filtered = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.users();
    return this.users().filter(
      (u) =>
        u.email.toLowerCase().includes(term) ||
        (u.displayName ?? '').toLowerCase().includes(term),
    );
  });

  formatMoney = formatMoney;

  ngOnInit(): void {
    this.loadUsers();

    interval(30000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.nowMs.set(Date.now()));

    const unsub = adminMonitoringHub.onConsumptionEvent((event) => {
      this.nowMs.set(Date.now());
      this.users.update((prev) => {
        const idx = prev.findIndex((u) => u.userId === event.userId);
        if (idx === -1) {
          const newUser: TopUserSpendingResponse = {
            userId: event.userId,
            email: event.userEmail,
            displayName: event.userDisplayName,
            totalSpent: event.totalUserSpent,
            totalConsumptions: 1,
            currentBalance: 0,
            lastActivity: event.timestamp,
          };
          return [...prev, newUser].sort((a, b) => b.totalSpent - a.totalSpent);
        }
        return prev
          .map((u) =>
            u.userId === event.userId
              ? {
                  ...u,
                  totalSpent: event.totalUserSpent,
                  totalConsumptions: u.totalConsumptions + 1,
                  lastActivity: event.timestamp,
                }
              : u,
          )
          .sort((a, b) => b.totalSpent - a.totalSpent);
      });
    });

    this.destroyRef.onDestroy(() => unsub());
  }

  private async loadUsers(): Promise<void> {
    try {
      const data = await this.consumptionMonitor.getTopUsers(1000);
      this.users.set(data);
    } catch (err) {
      console.error('[AllUsersPanel] Failed to load:', err);
    } finally {
      this.loading.set(false);
    }
  }

  setSearch(value: string): void {
    this.searchTerm.set(value);
  }

  formatDateTime(dateStr: string | null): string {
    if (!dateStr) return 'Sin actividad';
    const now = this.nowMs();
    const diffMs = now - new Date(dateStr).getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return 'Ahora';
    if (diffMins < 60) return `Hace ${diffMins}m`;
    if (diffMins < 1440) return `Hace ${Math.floor(diffMins / 60)}h`;
    return new Date(dateStr).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' });
  }

  isActive(dateStr: string | null): boolean {
    if (!dateStr) return false;
    return this.nowMs() - new Date(dateStr).getTime() < 60000;
  }
}
