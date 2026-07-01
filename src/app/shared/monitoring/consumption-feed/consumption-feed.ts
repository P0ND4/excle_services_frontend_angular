import { Component, computed, input, signal, ElementRef, ViewChild, effect } from '@angular/core';
import type { AggregatedSecond } from '../../../../lib/services/monitoring-hub.service';

@Component({
  selector: 'app-consumption-feed',
  standalone: true,
  imports: [],
  templateUrl: './consumption-feed.html',
})
export class ConsumptionFeedComponent {
  readonly aggregated = input<AggregatedSecond[]>([]);
  readonly totalEvents = input(0);

  readonly autoScroll = signal(true);

  @ViewChild('feedContainer') feedContainer?: ElementRef<HTMLDivElement>;

  readonly maxCount = computed(() => {
    const items = this.aggregated();
    if (items.length === 0) return 1;
    return Math.max(...items.map((b) => b.count), 1);
  });

  constructor() {
    effect(() => {
      const _ = this.aggregated();
      if (this.autoScroll() && this.feedContainer) {
        const el = this.feedContainer.nativeElement;
        setTimeout(() => {
          el.scrollTop = el.scrollHeight;
        }, 0);
      }
    });
  }

  toggleAutoScroll(): void {
    this.autoScroll.update((v) => !v);
  }

  onScroll(event: Event): void {
    const el = event.currentTarget as HTMLDivElement;
    const atBottom = el.scrollHeight - el.scrollTop <= el.clientHeight + 60;
    this.autoScroll.set(atBottom);
  }

  barWidth(count: number): string {
    return Math.max(4, Math.round((count / this.maxCount()) * 120)) + 'px';
  }

  barColor(count: number): string {
    if (count > 20) return 'bg-rose-500';
    if (count > 5) return 'bg-amber-500';
    return 'bg-emerald-500';
  }

  formatAmount(value: number): string {
    return `$${value.toLocaleString('es-CO', { minimumFractionDigits: 5 })}`;
  }
}
