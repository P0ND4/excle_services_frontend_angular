import { Component, inject, signal, effect, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HistoryService } from '../../../lib/services/history.service';
import type { HistoryItemDto, HistoryType } from '../../../lib/types/history';

const PAGE_SIZE = 20;

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './history.html',
  styleUrl: './history.css',
})
export class History implements OnInit {
  private readonly historyService = inject(HistoryService);

  readonly items = signal<HistoryItemDto[]>([]);
  readonly types = signal<HistoryType[]>([]);
  readonly page = signal(1);
  readonly selectedTypeId = signal<number | null>(null);
  readonly totalPages = signal(1);
  readonly loading = signal(false);
  readonly totalCount = signal(0);

  selectedTypeIdStr = '';

  constructor() {
    effect(() => {
      // Re-load whenever page or type changes
      const p = this.page();
      const t = this.selectedTypeId();
      void this.loadHistory(p, t);
    });
  }

  async ngOnInit(): Promise<void> {
    try {
      const types = await this.historyService.getHistoryTypes();
      this.types.set(types);
    } catch {
      // silent
    }
  }

  async loadHistory(page: number, historyTypeId: number | null): Promise<void> {
    this.loading.set(true);
    try {
      const result = await this.historyService.getUserHistory({
        page,
        pageSize: PAGE_SIZE,
        historyTypeId: historyTypeId ?? undefined,
      });
      this.items.set(result.items);
      this.totalCount.set(result.totalCount);
      this.totalPages.set(Math.ceil(result.totalCount / PAGE_SIZE) || 1);
    } catch {
      // silent
    } finally {
      this.loading.set(false);
    }
  }

  onTypeChange(value: string): void {
    this.selectedTypeId.set(value ? Number(value) : null);
    this.page.set(1);
  }

  prevPage(): void {
    const p = this.page();
    if (p > 1) this.page.set(p - 1);
  }

  nextPage(): void {
    const p = this.page();
    if (p < this.totalPages()) this.page.set(p + 1);
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleString();
  }
}
