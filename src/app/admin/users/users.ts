import {
  Component,
  OnInit,
  OnDestroy,
  inject,
  signal,
  effect,
} from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import {
  AdminService,
  AdminUserResponse,
  CatalogItemDto,
} from '../../../lib/services/admin.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './users.html',
})
export class Users implements OnInit, OnDestroy {
  private readonly adminService = inject(AdminService);
  private readonly fb = inject(FormBuilder);

  users = signal<AdminUserResponse[]>([]);
  totalCount = signal(0);
  page = signal(1);
  search = signal('');
  statusFilter = signal<number | undefined>(undefined);
  typeFilter = signal<number | undefined>(undefined);
  loading = signal(true);
  error = signal<string | null>(null);
  accountStatuses = signal<CatalogItemDto[]>([]);
  accountTypes = signal<CatalogItemDto[]>([]);

  showForm = signal(false);
  editUser = signal<AdminUserResponse | null>(null);
  saving = signal(false);

  // Debounce via Subject
  private searchSubject = new Subject<string>();
  private searchSub!: Subscription;
  private hasLoaded = false;

  // Reactive form — fields cover both create and update
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    name: ['', Validators.required],
    lastName: [''],
    password: [''],
    accountTypeId: [0, Validators.required],
    accountStatusId: [0, Validators.required],
    balance: [0],
    isExonerated: [false],
    enterpriseName: [''],
    enterpriseNit: [''],
    enterprisePhone: [''],
    enterpriseAddress: [''],
  });

  constructor() {
    // Re-load when filters/page change (after first load)
    effect(() => {
      // Touch all reactive deps
      const _page = this.page();
      const _status = this.statusFilter();
      const _type = this.typeFilter();
      if (this.hasLoaded) {
        this.loadUsers();
      }
    });
  }

  ngOnInit(): void {
    // Load catalogs
    this.adminService.getAccountStatuses().then((s) => this.accountStatuses.set(s)).catch(() => {});
    this.adminService.getAccountTypes().then((t) => this.accountTypes.set(t)).catch(() => {});

    // Debounced search — resets to page 1
    this.searchSub = this.searchSubject
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((val) => {
        this.search.set(val);
        this.page.set(1);
      });

    // First load — immediate
    this.loadUsers();
  }

  ngOnDestroy(): void {
    this.searchSub?.unsubscribe();
  }

  onSearchInput(value: string): void {
    this.searchSubject.next(value);
  }

  onStatusChange(value: string): void {
    this.statusFilter.set(value ? Number(value) : undefined);
    this.page.set(1);
  }

  onTypeChange(value: string): void {
    this.typeFilter.set(value ? Number(value) : undefined);
    this.page.set(1);
  }

  async loadUsers(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    try {
      const result = await this.adminService.listUsers(
        this.page(),
        20,
        this.search() || undefined,
        this.statusFilter(),
        this.typeFilter(),
      );
      this.users.set(result.items);
      this.totalCount.set(result.totalCount);
    } catch (err) {
      this.error.set(`Error al cargar usuarios: ${err}`);
    } finally {
      this.loading.set(false);
      this.hasLoaded = true;
    }
  }

  async handleDelete(user: AdminUserResponse): Promise<void> {
    if (!window.confirm(`¿Eliminar el usuario ${user.email}?`)) return;
    try {
      await this.adminService.deleteUser(user.id);
      await this.loadUsers();
    } catch {
      alert('Error al eliminar el usuario');
    }
  }

  handleEdit(user: AdminUserResponse): void {
    this.editUser.set(user);
    this.form.patchValue({
      email: user.email,
      name: user.name,
      lastName: user.lastName,
      password: '',
      accountTypeId: user.accountTypeId,
      accountStatusId: user.accountStatusId,
      balance: user.balance,
      isExonerated: user.isExonerated,
      enterpriseName: user.enterpriseName ?? '',
      enterpriseNit: user.enterpriseNit ?? '',
      enterprisePhone: user.enterprisePhone ?? '',
      enterpriseAddress: user.enterpriseAddress ?? '',
    });
    this.showForm.set(true);
  }

  handleCreate(): void {
    this.editUser.set(null);
    this.form.reset({
      email: '',
      name: '',
      lastName: '',
      password: '',
      accountTypeId: 0,
      accountStatusId: 0,
      balance: 0,
      isExonerated: false,
      enterpriseName: '',
      enterpriseNit: '',
      enterprisePhone: '',
      enterpriseAddress: '',
    });
    this.showForm.set(true);
  }

  cancelForm(): void {
    this.showForm.set(false);
    this.editUser.set(null);
  }

  async submitForm(): Promise<void> {
    if (this.form.invalid) return;
    const v = this.form.value;
    this.saving.set(true);
    try {
      const user = this.editUser();
      if (user) {
        // Update — only send non-empty password
        const payload: Record<string, unknown> = {
          email: v.email,
          name: v.name,
          lastName: v.lastName,
          accountTypeId: Number(v.accountTypeId),
          accountStatusId: Number(v.accountStatusId),
          balance: Number(v.balance),
          isExonerated: v.isExonerated,
          enterpriseName: v.enterpriseName || undefined,
          enterpriseNit: v.enterpriseNit || undefined,
          enterprisePhone: v.enterprisePhone || undefined,
          enterpriseAddress: v.enterpriseAddress || undefined,
        };
        if (v.password) payload['password'] = v.password;
        const updated = await this.adminService.updateUser(user.id, payload as never);
        this.users.update((list) => list.map((u) => (u.id === updated.id ? updated : u)));
      } else {
        // Create
        await this.adminService.createUser({
          email: v.email!,
          name: v.name!,
          lastName: v.lastName ?? '',
          password: v.password!,
          accountTypeId: Number(v.accountTypeId),
          accountStatusId: Number(v.accountStatusId),
          balance: Number(v.balance),
          isExonerated: v.isExonerated ?? false,
          enterpriseName: v.enterpriseName || undefined,
          enterpriseNit: v.enterpriseNit || undefined,
          enterprisePhone: v.enterprisePhone || undefined,
          enterpriseAddress: v.enterpriseAddress || undefined,
        });
        await this.loadUsers();
      }
      this.showForm.set(false);
      this.editUser.set(null);
    } catch {
      alert('Error al guardar el usuario');
    } finally {
      this.saving.set(false);
    }
  }

  get totalPages(): number {
    return Math.ceil(this.totalCount() / 20);
  }

  statusColor(statusName: string): string {
    const name = statusName.toLowerCase();
    if (name.includes('activo') || name.includes('active'))
      return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
    if (name.includes('baneado') || name.includes('banned'))
      return 'bg-rose-50 text-rose-700 border border-rose-100';
    if (name.includes('pendiente') || name.includes('pending'))
      return 'bg-amber-50 text-amber-700 border border-amber-100';
    return 'bg-slate-100 text-slate-700 border border-slate-200';
  }

  prevPage(): void {
    if (this.page() > 1) this.page.update((p) => p - 1);
  }

  nextPage(): void {
    if (this.page() < this.totalPages) this.page.update((p) => p + 1);
  }
}
