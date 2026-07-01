import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TokenService } from '../../../lib/services/token.service';
import { UserServiceService } from '../../../lib/services/user-service.service';
import { AuthStateService } from '../../../lib/services/auth-state.service';
import type { TokenListItem } from '../../../lib/types/token.types';
import type { UserServiceResponse } from '../../../lib/types/user-service.types';

const STATUS_ACTIVE = 1;

@Component({
  selector: 'app-api-keys',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './api-keys.html',
  styleUrl: './api-keys.css',
})
export class ApiKeys implements OnInit {
  private readonly tokenService = inject(TokenService);
  private readonly userServiceService = inject(UserServiceService);
  readonly authState = inject(AuthStateService);

  readonly tokens = signal<TokenListItem[]>([]);
  readonly services = signal<UserServiceResponse[]>([]);
  readonly loading = signal(false);
  readonly generating = signal(false);
  readonly error = signal('');
  readonly newKeyValue = signal('');

  newKeyName = '';
  selectedServiceId = '';

  readonly STATUS_ACTIVE = STATUS_ACTIVE;

  async ngOnInit(): Promise<void> {
    await Promise.all([this.loadTokens(), this.loadServices()]);
  }

  async loadTokens(): Promise<void> {
    this.loading.set(true);
    try {
      const tokens = await this.tokenService.getMyTokens();
      this.tokens.set(tokens);
    } catch {
      this.error.set('Error al cargar las claves API');
    } finally {
      this.loading.set(false);
    }
  }

  async loadServices(): Promise<void> {
    try {
      const svcs = await this.userServiceService.getMyServices();
      this.services.set(svcs);
    } catch {
      // silent
    }
  }

  async generateApiKey(): Promise<void> {
    if (!this.newKeyName.trim()) {
      this.error.set('Por favor ingresa un nombre para la clave');
      return;
    }
    this.generating.set(true);
    this.error.set('');
    try {
      const serviceId = this.selectedServiceId ? Number(this.selectedServiceId) : 0;
      const result = await this.tokenService.createToken(serviceId, this.newKeyName);
      this.newKeyValue.set(result.plainKey);
      this.newKeyName = '';
      this.selectedServiceId = '';
      await this.loadTokens();
    } catch {
      this.error.set('Error al generar la clave API');
    } finally {
      this.generating.set(false);
    }
  }

  copyKey(): void {
    const key = this.newKeyValue();
    if (key) {
      navigator.clipboard.writeText(key);
    }
  }

  dismissKey(): void {
    this.newKeyValue.set('');
  }

  async deleteKey(id: number): Promise<void> {
    if (!confirm('¿Estás seguro de que querés eliminar esta clave API?')) return;
    try {
      await this.tokenService.delete(id);
      this.tokens.set(this.tokens().filter((k) => k.id !== id));
    } catch {
      this.error.set('Error al eliminar la clave API');
    }
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString();
  }
}
