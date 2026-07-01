import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserServiceService } from '../../../lib/services/user-service.service';
import { ConsumptionHistoryService } from '../../../lib/services/consumption-history.service';
import { AuthStateService } from '../../../lib/services/auth-state.service';
import { ServiceCatalogService } from '../../../lib/api/services';
import { confirmDelete, fireSuccess, fireError, fireWarning } from '../../../lib/sweetalert';
import type { UserServiceResponse } from '../../../lib/types/user-service.types';
import type { ConsumptionHistoryResponse } from '../../../lib/types/consumption-history.types';

const STATUS_ACTIVE = 1;

interface ServiceCatalogEntry {
  name: string;
  description: string;
  serviceType?: string;
  price?: number;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services implements OnInit, OnDestroy {
  private readonly userServiceService = inject(UserServiceService);
  private readonly consumptionHistoryService = inject(ConsumptionHistoryService);
  private readonly serviceCatalogService = inject(ServiceCatalogService);
  readonly authState = inject(AuthStateService);

  readonly userServices = signal<UserServiceResponse[]>([]);
  readonly serviceInfo = signal<Record<number, ServiceCatalogEntry>>({});
  readonly loading = signal(true);
  readonly subscribing = signal<number | null>(null);
  readonly error = signal<string | null>(null);

  // Local state for debounced inputs
  localServiceLimits: Record<number, number | null> = {};
  localAlarmLimits: Record<number, number | null> = {};
  private timers = new Map<number, ReturnType<typeof setTimeout>>();

  // Consumption history
  readonly history = signal<ConsumptionHistoryResponse | null>(null);
  readonly historyLoading = signal(false);
  readonly historyError = signal<string | null>(null);
  readonly historyPage = signal(1);
  readonly historyPageSize = 10;

  historyServiceId = '';
  historyFrom = '';
  historyTo = '';

  // Response detail modal
  readonly viewingResponse = signal<string | null>(null);

  readonly STATUS_ACTIVE = STATUS_ACTIVE;

  // Computed: available services not subscribed yet
  get availableServices(): [string, ServiceCatalogEntry][] {
    const subscribedIds = new Set(this.userServices().map((s) => s.serviceId));
    return Object.entries(this.serviceInfo()).filter(([id]) => !subscribedIds.has(Number(id))) as [string, ServiceCatalogEntry][];
  }

  async ngOnInit(): Promise<void> {
    await this.loadData();
    await this.loadHistory();
  }

  ngOnDestroy(): void {
    this.timers.forEach((t) => clearTimeout(t));
    this.timers.clear();
  }

  async loadData(): Promise<void> {
    this.error.set(null);
    try {
      const [services, catalog] = await Promise.all([
        this.userServiceService.getMyServices(),
        this.serviceCatalogService.fetchServiceCatalog(),
      ]);
      this.userServices.set(services);
      this.serviceInfo.set(catalog as Record<number, ServiceCatalogEntry>);
      for (const svc of services) {
        this.localServiceLimits[svc.id] = svc.serviceLimit ?? null;
        this.localAlarmLimits[svc.id] = svc.alarmLimit ?? null;
      }
    } catch {
      this.error.set('Error al cargar los servicios. Intenta de nuevo.');
    } finally {
      this.loading.set(false);
    }
  }

  async loadHistory(): Promise<void> {
    this.historyLoading.set(true);
    this.historyError.set(null);
    try {
      const result = await this.consumptionHistoryService.getConsumptionHistory({
        serviceId: this.historyServiceId ? Number(this.historyServiceId) : undefined,
        from: this.historyFrom || undefined,
        to: this.historyTo || undefined,
        page: this.historyPage(),
        pageSize: this.historyPageSize,
      });
      this.history.set(result);
      await this.authState.refreshUser();
    } catch {
      this.historyError.set('Error al cargar el historial de consumo.');
    } finally {
      this.historyLoading.set(false);
    }
  }

  async subscribeToService(serviceId: number): Promise<void> {
    this.subscribing.set(serviceId);
    this.error.set(null);
    try {
      const newService = await this.userServiceService.createMyService({ serviceId });
      this.userServices.set([...this.userServices(), newService]);
      this.localServiceLimits[newService.id] = newService.serviceLimit ?? null;
      this.localAlarmLimits[newService.id] = newService.alarmLimit ?? null;
      fireSuccess('Servicio activado correctamente');
    } catch {
      fireError('Error al suscribirte al servicio');
      this.error.set('Error al suscribirte al servicio');
    } finally {
      this.subscribing.set(null);
    }
  }

  async deleteService(id: number): Promise<void> {
    const confirmed = await confirmDelete('este servicio');
    if (!confirmed) return;
    try {
      await this.userServiceService.delete(id);
      this.userServices.set(this.userServices().filter((s) => s.id !== id));
      fireSuccess('Servicio eliminado correctamente');
    } catch {
      this.error.set('Error al eliminar el servicio');
    }
  }

  // ─── Service limit debounce ──────────────────────────────────────────────────

  onServiceLimitInput(svc: UserServiceResponse, rawValue: string): void {
    const clean = rawValue.replace(/[^0-9]/g, '');
    if (clean.length > 8) return;
    const num = clean ? Math.min(Number(clean), 99999999) : null;
    this.localServiceLimits[svc.id] = num;
    this.debounceSaveServiceLimit(svc, num);
  }

  onServiceLimitBlur(svc: UserServiceResponse): void {
    const timer = this.timers.get(svc.id);
    if (timer) {
      clearTimeout(timer);
      this.timers.delete(svc.id);
    }
    const local = this.localServiceLimits[svc.id];
    const confirmed = svc.serviceLimit ?? null;
    if (local !== confirmed) {
      void this.saveServiceLimit(svc, local);
    }
  }

  private debounceSaveServiceLimit(svc: UserServiceResponse, value: number | null): void {
    const existing = this.timers.get(svc.id);
    if (existing) clearTimeout(existing);
    const timer = setTimeout(() => {
      this.timers.delete(svc.id);
      void this.saveServiceLimit(svc, value);
    }, 300);
    this.timers.set(svc.id, timer);
  }

  private async saveServiceLimit(svc: UserServiceResponse, value: number | null): Promise<void> {
    try {
      const updated = await this.userServiceService.updateServiceLimit(svc.id, value);
      this.userServices.set(this.userServices().map((s) => (s.id === svc.id ? updated : s)));
    } catch {
      this.localServiceLimits[svc.id] = svc.serviceLimit ?? null;
      this.error.set('Error al actualizar el límite del servicio');
    }
  }

  // ─── Alarm limit debounce ────────────────────────────────────────────────────

  onAlarmLimitInput(svc: UserServiceResponse, rawValue: string): void {
    const clean = rawValue.replace(/[^0-9]/g, '');
    if (clean.length > 8) return;
    const serviceMax = this.localServiceLimits[svc.id] ?? svc.serviceLimit ?? 99999999;
    const num = clean ? Math.min(Number(clean), serviceMax) : null;
    this.localAlarmLimits[svc.id] = num;
    this.debounceAlarmLimit(svc, num);
  }

  onAlarmLimitBlur(svc: UserServiceResponse): void {
    const timer = this.timers.get(-(svc.id));
    if (timer) {
      clearTimeout(timer);
      this.timers.delete(-(svc.id));
    }
    const local = this.localAlarmLimits[svc.id];
    const confirmed = svc.alarmLimit ?? null;
    if (local !== confirmed) {
      void this.saveAlarmLimit(svc, local);
    }
  }

  private debounceAlarmLimit(svc: UserServiceResponse, value: number | null): void {
    const key = -(svc.id);
    const existing = this.timers.get(key);
    if (existing) clearTimeout(existing);
    const timer = setTimeout(() => {
      this.timers.delete(key);
      void this.saveAlarmLimit(svc, value);
    }, 300);
    this.timers.set(key, timer);
  }

  private async saveAlarmLimit(svc: UserServiceResponse, value: number | null): Promise<void> {
    try {
      const updated = await this.userServiceService.updateAlarm(svc.id, {
        alarmEnabled: svc.alarmEnabled,
        alarmLimit: value,
      });
      this.userServices.set(this.userServices().map((s) => (s.id === svc.id ? updated : s)));
    } catch {
      this.localAlarmLimits[svc.id] = svc.alarmLimit ?? null;
    }
  }

  // ─── Alarm toggle ────────────────────────────────────────────────────────────

  async toggleAlarm(svc: UserServiceResponse): Promise<void> {
    const currentAlarmLimit = this.localAlarmLimits[svc.id] ?? svc.alarmLimit;
    const newEnabled = !svc.alarmEnabled;
    if (newEnabled && (currentAlarmLimit == null || currentAlarmLimit <= 0)) {
      fireWarning('Establece un límite mayor a 0 antes de activar la alarma');
      return;
    }
    try {
      const updated = await this.userServiceService.updateAlarm(svc.id, {
        alarmEnabled: newEnabled,
        alarmLimit: newEnabled ? currentAlarmLimit : null,
      });
      this.userServices.set(this.userServices().map((s) => (s.id === svc.id ? updated : s)));
    } catch {
      this.error.set('Error al actualizar la alarma');
    }
  }

  // ─── Consumption history helpers ─────────────────────────────────────────────

  applyHistoryFilters(): void {
    this.historyPage.set(1);
    void this.loadHistory();
  }

  clearHistoryFilters(): void {
    this.historyServiceId = '';
    this.historyFrom = '';
    this.historyTo = '';
    this.historyPage.set(1);
    void this.loadHistory();
  }

  historyPrev(): void {
    const p = this.historyPage();
    if (p > 1) {
      this.historyPage.set(p - 1);
      void this.loadHistory();
    }
  }

  historyNext(): void {
    const h = this.history();
    if (!h) return;
    const p = this.historyPage();
    if (p < h.totalPages) {
      this.historyPage.set(p + 1);
      void this.loadHistory();
    }
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('es-AR');
  }

  formatTime(dateStr: string): string {
    return new Date(dateStr).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  formatPrice(price: number): string {
    return '$' + price.toFixed(5).replace(/\.?0+$/, '');
  }

  getServiceLimitDisplay(svc: UserServiceResponse): string {
    const v = this.localServiceLimits[svc.id];
    return v != null ? String(v) : '';
  }

  getAlarmLimitDisplay(svc: UserServiceResponse): string {
    const v = this.localAlarmLimits[svc.id];
    return v != null ? String(v) : '';
  }

  tryFormatResponse(raw: string): string {
    try {
      return JSON.stringify(JSON.parse(raw), null, 2);
    } catch {
      return raw;
    }
  }
}
