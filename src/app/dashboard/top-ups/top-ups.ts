import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PaymentService } from '../../../lib/services/payment.service';
import { AuthStateService } from '../../../lib/services/auth-state.service';
import type { PaymentResponse, PaymentMethodResponse } from '../../../lib/types/payment.types';

const STATUS_ACTIVE = 1;
const STATUS_PENDING = 2;
const MIN_AMOUNT = 5;
const MAX_AMOUNT = 10000;
const PRESET_AMOUNTS = [20, 50, 100, 200, 500];

@Component({
  selector: 'app-top-ups',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './top-ups.html',
  styleUrl: './top-ups.css',
})
export class TopUps implements OnInit {
  private readonly paymentService = inject(PaymentService);
  readonly authState = inject(AuthStateService);

  readonly payments = signal<PaymentResponse[]>([]);
  readonly methods = signal<PaymentMethodResponse[]>([]);
  readonly loading = signal(false);

  selectedAmount = 50;
  customAmount = '';

  readonly presetAmounts = PRESET_AMOUNTS;
  readonly MIN_AMOUNT = MIN_AMOUNT;
  readonly MAX_AMOUNT = MAX_AMOUNT;
  readonly STATUS_ACTIVE = STATUS_ACTIVE;
  readonly STATUS_PENDING = STATUS_PENDING;

  async ngOnInit(): Promise<void> {
    await Promise.all([this.loadMethods(), this.loadTransactions()]);
  }

  async loadMethods(): Promise<void> {
    try {
      const methods = await this.paymentService.getAllMethodsByUser();
      this.methods.set(methods);
    } catch {
      // silent
    }
  }

  async loadTransactions(): Promise<void> {
    try {
      const history = await this.paymentService.getAllPaymentsByUser();
      this.payments.set(history.slice(0, 5));
    } catch {
      // silent
    }
  }

  selectPreset(amount: number): void {
    this.selectedAmount = amount;
    this.customAmount = '';
  }

  getEffectiveAmount(): number {
    return this.customAmount ? parseFloat(this.customAmount) : this.selectedAmount;
  }

  async handleTopUp(): Promise<void> {
    const user = this.authState.user();
    if (!user) return;

    const amount = this.getEffectiveAmount();

    if (amount < MIN_AMOUNT) {
      alert(`El monto mínimo de recarga es $${MIN_AMOUNT}`);
      return;
    }
    if (amount > MAX_AMOUNT) {
      alert(`El monto máximo de recarga es $${MAX_AMOUNT.toLocaleString()}`);
      return;
    }
    if (this.methods().length === 0) {
      alert('No tienes métodos de pago registrados. Agrega uno en la sección de Facturación.');
      return;
    }

    this.loading.set(true);
    try {
      await this.paymentService.createPayment({
        userId: user.id,
        amount,
        paymentMethodId: this.methods()[0].id,
      });
      this.authState.setUser({ ...user, balance: user.balance + amount });
      await this.loadTransactions();
    } catch {
      alert('Error al procesar el pago. Intenta de nuevo.');
    } finally {
      this.loading.set(false);
    }
  }

  formatAmount(amount: number): string {
    return `$${amount.toFixed(2)}`;
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('es-CO', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  statusLabel(statusId: number): string {
    if (statusId === STATUS_ACTIVE) return 'Completado';
    if (statusId === STATUS_PENDING) return 'Pendiente';
    return 'Fallido';
  }

  statusClass(statusId: number): string {
    if (statusId === STATUS_ACTIVE) return 'bg-green-100 text-green-800';
    if (statusId === STATUS_PENDING) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  }
}
