import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../../../lib/services/contact.service';
import { ApiError } from '../../../lib/api/errors';
import { ButtonComponent } from '../../shared/ui/button/button';
import {
  COMPANY,
  CONTACT_TOPICS,
  COPYRIGHT_LINE,
  OFFICES,
  PRODUCT_EMAILS,
} from '../../../lib/constants/company';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, ButtonComponent],
  templateUrl: './contact.html',
})
export class Contact {
  private readonly contactService = inject(ContactService);
  private readonly fb = inject(FormBuilder);

  protected readonly company = COMPANY;
  protected readonly offices = OFFICES;
  protected readonly emails = PRODUCT_EMAILS;
  protected readonly topics = CONTACT_TOPICS;
  protected readonly copyright = COPYRIGHT_LINE(new Date().getFullYear());
  protected readonly loading = signal(false);
  protected readonly submitted = signal(false);
  protected readonly serverError = signal('');

  protected readonly form = this.fb.group({
    fullName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    company: [''],
    topic: ['soporte-tecnico', Validators.required],
    message: ['', [Validators.required, Validators.minLength(15)]],
  });

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.serverError.set('');
    this.loading.set(true);
    const v = this.form.getRawValue();
    try {
      const subject = `[${v.topic}] ${v.fullName}`;
      await this.contactService.sendMessage(v.email!, subject, v.message!);
      this.submitted.set(true);
      this.form.reset({ topic: 'soporte-tecnico' });
    } catch (err) {
      this.serverError.set(err instanceof ApiError ? err.message : 'Error de conexión. Intenta de nuevo.');
    } finally {
      this.loading.set(false);
    }
  }
}
