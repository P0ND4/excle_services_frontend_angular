import { Component, DestroyRef, inject, input, output, signal, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import type { ServicePerfEvent } from '../../../../lib/signalr/admin-monitoring-hub';

@Component({
  selector: 'app-service-perf-grid',
  standalone: true,
  imports: [],
  templateUrl: './service-perf-grid.html',
})
export class ServicePerfGridComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  readonly services = input<ServicePerfEvent[]>([]);
  readonly serviceSelected = output<ServicePerfEvent>();

  readonly now = signal(Date.now());

  ngOnInit(): void {
    interval(5000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.now.set(Date.now()));
  }

  statusDot(svc: ServicePerfEvent): string {
    if (svc.rps > 0 && svc.errorRatePct < 50) return 'bg-emerald-500';
    return 'bg-red-500';
  }

  statusLabel(svc: ServicePerfEvent): string {
    if (svc.isReachable === false) return 'Apagado';
    if (svc.rps === 0) return 'Inactivo';
    if (svc.errorRatePct > 5) return 'Error';
    if (svc.errorRatePct > 1) return 'Alerta';
    return 'OK';
  }

  cpuColor(cpu: number | null | undefined): string {
    if (cpu == null) return 'bg-slate-300';
    if (cpu > 70) return 'bg-rose-500';
    if (cpu > 40) return 'bg-amber-500';
    return 'bg-emerald-500';
  }

  cpuWidth(cpu: number | null | undefined): string {
    if (cpu == null) return '0%';
    return Math.min(100, Math.max(0, cpu)) + '%';
  }

  formatMs(ms: number): string {
    if (!ms || !isFinite(ms)) return '—';
    if (ms < 1000) return `${Math.round(ms)}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
  }

  safeFixed(value: number | null | undefined, digits = 1): string {
    if (value == null || !isFinite(value)) return '—';
    return value.toFixed(digits);
  }

  ramWidth(mb: number | null | undefined): string {
    if (mb == null) return '0%';
    return Math.min(100, Math.max(0, (mb / 512) * 100)) + '%';
  }
}
