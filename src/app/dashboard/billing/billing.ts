import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PaymentService } from '../../../lib/services/payment.service';
import { AuthStateService } from '../../../lib/services/auth-state.service';
import type { PaymentResponse, PaymentMethodResponse } from '../../../lib/types/payment.types';

const STATUS_ACTIVE = 1;
const STATUS_PENDING = 2;

const CARD_TYPES: Record<number, { name: string; bgColor: string }> = {
  1: { name: 'Visa', bgColor: 'bg-blue-700' },
  2: { name: 'Mastercard', bgColor: 'bg-red-600' },
  3: { name: 'American Express', bgColor: 'bg-green-700' },
  4: { name: 'Otra', bgColor: 'bg-gray-700' },
};

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './billing.html',
  styleUrl: './billing.css',
})
export class Billing implements OnInit {
  private readonly paymentService = inject(PaymentService);
  readonly authState = inject(AuthStateService);

  readonly methods = signal<PaymentMethodResponse[]>([]);
  readonly invoices = signal<PaymentResponse[]>([]);
  readonly showAddForm = signal(false);
  readonly loading = signal(true);
  readonly submitting = signal(false);
  readonly formError = signal('');

  // Add card form fields
  cardTypeId = '1';
  cardNumber = '';
  expiry = '';
  cvv = '';

  readonly cardTypeOptions = [
    { value: '1', label: 'Visa' },
    { value: '2', label: 'Mastercard' },
    { value: '3', label: 'American Express' },
    { value: '4', label: 'Otra' },
  ];

  async ngOnInit(): Promise<void> {
    await Promise.all([this.loadMethods(), this.loadPayments()]);
  }

  async loadMethods(): Promise<void> {
    try {
      const m = await this.paymentService.getAllMethodsByUser();
      this.methods.set(m);
    } catch {
      // silent
    }
  }

  async loadPayments(): Promise<void> {
    try {
      const p = await this.paymentService.getAllPaymentsByUser();
      this.invoices.set(p);
    } catch {
      // silent
    } finally {
      this.loading.set(false);
    }
  }

  getCardLabel(method: PaymentMethodResponse): string {
    const typeInfo = CARD_TYPES[method.paymentMethodTypeId];
    const last4 = method.details?.['last4'] as string | undefined;
    const mask = last4 ? `•••• ${last4}` : `•••• ${method.id}`;
    return typeInfo ? `${typeInfo.name} ${mask}` : `Método ${mask}`;
  }

  getCardBadgeColor(method: PaymentMethodResponse): string {
    return CARD_TYPES[method.paymentMethodTypeId]?.bgColor ?? 'bg-gray-700';
  }

  getCardTypeName(method: PaymentMethodResponse): string {
    return CARD_TYPES[method.paymentMethodTypeId]?.name ?? 'Card';
  }

  handleExpiryChange(value: string): void {
    const digits = value.replace(/\D/g, '');
    if (digits.length <= 2) {
      this.expiry = digits;
    } else {
      this.expiry = `${digits.slice(0, 2)}/${digits.slice(2, 4)}`;
    }
  }

  handleCardNumberChange(value: string): void {
    this.cardNumber = value.replace(/\D/g, '').slice(0, 16);
  }

  handleCvvChange(value: string): void {
    this.cvv = value.replace(/\D/g, '').slice(0, 4);
  }

  async submitAddCard(): Promise<void> {
    this.formError.set('');
    const user = this.authState.user();
    if (!user) return;

    if (!this.cardNumber.trim() || !this.expiry.trim() || !this.cvv.trim()) {
      this.formError.set('Completá todos los campos de la tarjeta.');
      return;
    }

    this.submitting.set(true);
    try {
      await this.paymentService.createPaymentMethod({
        userId: user.id,
        paymentMethodTypeId: Number(this.cardTypeId),
        details: {
          last4: this.cardNumber.slice(-4),
          expiry: this.expiry,
        },
      });
      this.showAddForm.set(false);
      this.resetForm();
      await this.loadMethods();
    } catch {
      this.formError.set('Error al agregar el método de pago. Intentá de nuevo.');
    } finally {
      this.submitting.set(false);
    }
  }

  cancelAddCard(): void {
    this.showAddForm.set(false);
    this.resetForm();
  }

  private resetForm(): void {
    this.cardTypeId = '1';
    this.cardNumber = '';
    this.expiry = '';
    this.cvv = '';
    this.formError.set('');
  }

  async removeMethod(id: number): Promise<void> {
    if (!confirm('¿Estás seguro de que querés eliminar este método de pago?')) return;
    try {
      await this.paymentService.deletePaymentMethod(id);
      this.methods.set(this.methods().filter((m) => m.id !== id));
    } catch {
      // silent
    }
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('es-CO', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  formatAmount(amount: number): string {
    return `$${amount.toFixed(2)}`;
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
