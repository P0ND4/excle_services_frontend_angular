import { Component, computed, input } from '@angular/core';
import type { ConnectionState } from '../../../../lib/services/monitoring-hub.service';

@Component({
  selector: 'app-realtime-indicator',
  standalone: true,
  imports: [],
  templateUrl: './realtime-indicator.html',
})
export class RealtimeIndicatorComponent {
  readonly state = input<ConnectionState>('disconnected');
  readonly eventCount = input(0);

  readonly config = computed(() => {
    const s = this.state();
    if (s === 'connected') {
      return {
        label: 'En vivo',
        color: 'text-emerald-600',
        dotColor: 'bg-emerald-500',
        bgColor: 'bg-emerald-50',
        borderColor: 'border-emerald-200',
        pulse: true,
      };
    }
    if (s === 'connecting') {
      return {
        label: 'Conectando',
        color: 'text-amber-600',
        dotColor: 'bg-amber-500',
        bgColor: 'bg-amber-50',
        borderColor: 'border-amber-200',
        pulse: false,
      };
    }
    return {
      label: 'Desconectado',
      color: 'text-rose-600',
      dotColor: 'bg-rose-400',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-200',
      pulse: false,
    };
  });
}
