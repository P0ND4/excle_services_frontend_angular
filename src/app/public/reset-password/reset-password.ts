import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../lib/services/auth.service';
import { ApiError } from '../../../lib/api/errors';
import { ButtonComponent } from '../../shared/ui/button/button';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, ButtonComponent],
  templateUrl: './reset-password.html',
})
export class ResetPasswordComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);

  private readonly emailFromParams = this.route.snapshot.queryParams['email'] ?? '';

  protected readonly serverError = signal('');
  protected readonly success = signal(false);
  protected readonly loading = signal(false);
  protected readonly showPassword = signal(false);

  protected readonly form = this.fb.group({
    email: [this.emailFromParams, [Validators.required, Validators.email]],
    code: ['', [Validators.required, Validators.minLength(6)]],
    newPassword: ['', [Validators.required, Validators.minLength(8)]],
  });

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.serverError.set('');
    this.loading.set(true);
    const { email, code, newPassword } = this.form.getRawValue();
    try {
      const result = await this.authService.resetPassword(email!, code!, newPassword!);
      if (result.success) {
        this.success.set(true);
        setTimeout(() => this.router.navigate(['/login']), 3000);
      } else {
        this.serverError.set('No se pudo restablecer la contraseña. Verifica el código e intenta de nuevo.');
      }
    } catch (err) {
      this.serverError.set(err instanceof ApiError ? err.message : 'Error de conexión. Intenta de nuevo.');
    } finally {
      this.loading.set(false);
    }
  }
}
