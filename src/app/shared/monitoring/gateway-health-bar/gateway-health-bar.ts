import { Component, computed, input } from '@angular/core';
import type { GatewayMetricsEvent } from '../../../../lib/signalr/admin-monitoring-hub';
import type { ConnectionState } from '../../../../lib/services/monitoring-hub.service';

@Component({
  selector: 'app-gateway-health-bar',
  standalone: true,
  imports: [],
  templateUrl: './gateway-health-bar.html',
})
export class GatewayHealthBarComponent {
  readonly gateway = input<GatewayMetricsEvent | null>(null);
  readonly connectionState = input<ConnectionState>('disconnected');
  readonly eventCount = input(0);

  readonly stateColor = computed(() => {
    const s = this.connectionState();
    if (s === 'connected') return 'text-emerald-400';
    if (s === 'connecting') return 'text-amber-400';
    return 'text-red-400';
  });

  readonly stateLabel = computed(() => {
    const s = this.connectionState();
    if (s === 'connected') return 'Conectado';
    if (s === 'connecting') return 'Conectando...';
    return 'Desconectado';
  });

  readonly cpuColor = computed(() => {
    const cpu = this.gateway()?.cpuPercent ?? 0;
    if (cpu > 80) return 'bg-red-500';
    if (cpu > 50) return 'bg-amber-500';
    return 'bg-emerald-500';
  });

  readonly cpuWidth = computed(() => {
    return Math.min(this.gateway()?.cpuPercent ?? 0, 100) + '%';
  });

  formatUptime(seconds: number): string {
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return `${h}h ${m}m`;
  }
}
