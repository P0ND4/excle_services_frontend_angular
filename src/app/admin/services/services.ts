import {
  Component,
  OnInit,
  OnDestroy,
  inject,
  signal,
} from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import {
  AdminService,
  AdminServiceResponse,
  CatalogItemDto,
} from '../../../lib/services/admin.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './services.html',
})
export class Services implements OnInit, OnDestroy {
  private readonly adminService = inject(AdminService);
  private readonly fb = inject(FormBuilder);

  services = signal<AdminServiceResponse[]>([]);
  revenues = signal<Record<number, number>>({});
  totalCount = signal(0);
  page = signal(1);
  loading = signal(true);
  error = signal<string | null>(null);
  showForm = signal(false);
  editingId = signal<number | null>(null);
  saving = signal(false);
  serviceTypes = signal<CatalogItemDto[]>([]);

  private searchSubject = new Subject<string>();
  private searchSub!: Subscription;
  private currentSearch = '';

  form = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    price: [0, [Validators.required, Validators.min(0)]],
    serviceTypeId: [0, Validators.required],
  });

  ngOnInit(): void {
    this.adminService
      .getServiceTypes()
      .then((t) => this.serviceTypes.set(t))
      .catch(() => {});

    this.searchSub = this.searchSubject
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((val) => {
        this.currentSearch = val;
        this.page.set(1);
        this.loadServices();
      });

    this.loadServices();
  }

  ngOnDestroy(): void {
    this.searchSub?.unsubscribe();
  }

  onSearchInput(value: string): void {
    this.searchSubject.next(value);
  }

  async loadServices(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    try {
      const result = await this.adminService.listServices(
        this.page(),
        20,
        this.currentSearch || undefined,
      );
      this.services.set(result.items);
      this.totalCount.set(result.totalCount);

      // Parallel revenue fetch
      const revMap: Record<number, number> = {};
      await Promise.all(
        result.items.map(async (svc) => {
          try {
            const rev = await this.adminService.getServiceRevenue(svc.id);
            revMap[svc.id] = rev.totalRevenue;
          } catch {
            revMap[svc.id] = 0;
          }
        }),
      );
      this.revenues.set(revMap);
    } catch {
      this.error.set('Error al cargar los servicios');
    } finally {
      this.loading.set(false);
    }
  }

  openCreate(): void {
    this.editingId.set(null);
    this.form.reset({ name: '', description: '', price: 0, serviceTypeId: 0 });
    this.showForm.set(true);
  }

  startEdit(service: AdminServiceResponse): void {
    this.editingId.set(service.id);
    this.form.patchValue({
      name: service.name,
      description: service.description,
      price: service.price,
      serviceTypeId: service.serviceTypeId,
    });
    this.showForm.set(true);
  }

  cancelForm(): void {
    this.showForm.set(false);
    this.editingId.set(null);
  }

  async submitForm(): Promise<void> {
    if (this.form.invalid) return;
    const v = this.form.value;
    if (!v.serviceTypeId) {
      alert('Seleccione un tipo de servicio');
      return;
    }
    this.saving.set(true);
    try {
      const payload = {
        name: v.name!,
        description: v.description ?? '',
        price: Number(v.price),
        serviceTypeId: Number(v.serviceTypeId),
      };
      const id = this.editingId();
      if (id) {
        await this.adminService.updateService(id, payload);
      } else {
        await this.adminService.createService(payload);
      }
      this.showForm.set(false);
      this.editingId.set(null);
      await this.loadServices();
    } catch {
      alert(this.editingId() ? 'Error al actualizar el servicio' : 'Error al crear el servicio');
    } finally {
      this.saving.set(false);
    }
  }

  async handleDelete(id: number, name: string): Promise<void> {
    if (!window.confirm(`¿Eliminar el servicio "${name}"?`)) return;
    try {
      await this.adminService.deleteService(id);
      await this.loadServices();
    } catch {
      alert('Error al eliminar el servicio');
    }
  }

  get totalPages(): number {
    return Math.ceil(this.totalCount() / 20);
  }

  prevPage(): void {
    if (this.page() > 1) {
      this.page.update((p) => p - 1);
      this.loadServices();
    }
  }

  nextPage(): void {
    if (this.page() < this.totalPages) {
      this.page.update((p) => p + 1);
      this.loadServices();
    }
  }

  formatPrice(price: number): string {
    return price.toFixed(5).replace(/\.?0+$/, '');
  }

  getRevenue(id: number): number {
    return this.revenues()[id] ?? 0;
  }
}
