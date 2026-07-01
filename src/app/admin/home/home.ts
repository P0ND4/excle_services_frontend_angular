import { Component, inject, signal, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { AdminService, DashboardStatsResponse } from '../../../lib/services/admin.service';
import { getDateRangeByPeriod } from '../../../lib/utils/date-range';
import { RevenueChartComponent } from '../../shared/charts/revenue-chart/revenue-chart';
import { UserGrowthChartComponent } from '../../shared/charts/user-growth-chart/user-growth-chart';
import { DateFilterComponent } from '../../shared/filters/date-filter/date-filter';

type Period = 'monthly' | 'weekly' | 'daily' | 'custom';

@Component({
  selector: 'app-admin-home',
  standalone: true,
  imports: [RevenueChartComponent, UserGrowthChartComponent, DateFilterComponent, DecimalPipe],
  templateUrl: './home.html',
})
export class AdminHome implements OnInit {
  private readonly adminService = inject(AdminService);

  protected readonly stats = signal<DashboardStatsResponse | null>(null);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);
  protected readonly period = signal<Period>('monthly');
  protected readonly trend = signal<{ delta: number; prevRevenue: number } | null>(null);

  protected get cards() {
    const s = this.stats();
    return [
      { label: 'Total Usuarios', value: s?.totalUsers ?? 0, color: 'text-blue-600', bg: 'bg-blue-50' },
      { label: 'Usuarios Activos', value: s?.activeUsers ?? 0, color: 'text-emerald-600', bg: 'bg-emerald-50' },
      { label: 'Usuarios Baneados', value: s?.bannedUsers ?? 0, color: 'text-rose-600', bg: 'bg-rose-50' },
      { label: 'Total Servicios', value: s?.totalServices ?? 0, color: 'text-violet-600', bg: 'bg-violet-50' },
      {
        label: 'Ingresos Totales',
        value: `$${(s?.totalRevenue ?? 0).toLocaleString()}`,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
        trend: this.trend(),
      },
      { label: 'API Tokens', value: s?.totalApiTokens ?? 0, color: 'text-cyan-600', bg: 'bg-cyan-50' },
    ];
  }

  ngOnInit(): void {
    const { from, to } = getDateRangeByPeriod('monthly');
    void this.loadStats(from, to, 'monthly');
  }

  onDateFilterChange(event: { from: string; to: string; period: string }): void {
    this.period.set(event.period as Period);
    void this.loadStats(event.from, event.to, event.period);
  }

  async loadStats(from?: string, to?: string, period?: string): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    const p = period ?? this.period();
    const range =
      from && to
        ? { from, to }
        : getDateRangeByPeriod(
            p === 'weekly' || p === 'daily' ? p : 'monthly',
          );
    const previousStats = this.stats();

    try {
      const data = await this.adminService.getStats(range.from, range.to, p);
      this.stats.set(data);

      if (previousStats && previousStats.totalRevenue >= 0 && data.totalRevenue >= 0) {
        if (previousStats.totalRevenue > 0) {
          const delta = ((data.totalRevenue - previousStats.totalRevenue) / previousStats.totalRevenue) * 100;
          this.trend.set({ delta, prevRevenue: previousStats.totalRevenue });
        } else if (data.totalRevenue > 0) {
          this.trend.set({ delta: 100, prevRevenue: 0 });
        } else {
          this.trend.set(null);
        }
      } else {
        this.trend.set(null);
      }
    } catch {
      this.error.set('Error al cargar las estadísticas');
    } finally {
      this.loading.set(false);
    }
  }
}
