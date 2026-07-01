import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../lib/services/auth.service';
import { ButtonComponent } from '../../shared/ui/button/button';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, ButtonComponent],
  templateUrl: './forgot-password.html',
})
export class ForgotPasswordComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  protected readonly loading = signal(false);
  protected readonly sent = signal(false);
  protected readonly sentEmail = signal('');

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  protected get emailError(): string {
    const c = this.form.controls.email;
    if (!c.touched) return '';
    if (c.hasError('required')) return 'El correo es requerido';
    if (c.hasError('email')) return 'Correo electrónico inválido';
    return '';
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    const email = this.form.getRawValue().email!;
    try {
      await this.authService.recovery({ email });
    } catch {
      // Always show success — prevents user enumeration
    } finally {
      this.loading.set(false);
    }
    this.sentEmail.set(email);
    this.sent.set(true);
  }

  goToReset(): void {
    this.router.navigate(['/reset-password'], { queryParams: { email: this.sentEmail() } });
  }
}
