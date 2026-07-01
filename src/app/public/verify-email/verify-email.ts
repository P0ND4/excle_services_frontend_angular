import { Component, inject, signal, OnDestroy } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthStateService } from '../../../lib/services/auth-state.service';
import { AuthService } from '../../../lib/services/auth.service';
import { ApiError } from '../../../lib/api/errors';
import { ButtonComponent } from '../../shared/ui/button/button';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [ReactiveFormsModule, ButtonComponent],
  templateUrl: './verify-email.html',
})
export class VerifyEmailComponent implements OnDestroy {
  private readonly authService = inject(AuthService);
  private readonly authState = inject(AuthStateService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);

  private cooldownInterval: ReturnType<typeof setInterval> | null = null;

  protected readonly email: string =
    this.route.snapshot.queryParams['email'] ?? this.authState.user()?.email ?? '';

  protected readonly serverError = signal('');
  protected readonly successMessage = signal('');
  protected readonly resendSent = signal(false);
  protected readonly verified = signal(false);
  protected readonly loading = signal(false);
  protected readonly cooldown = signal(0);

  protected readonly form = this.fb.group({
    code: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor() {
    if (!this.email) {
      this.router.navigate(['/login']);
    }
  }

  ngOnDestroy(): void {
    if (this.cooldownInterval) clearInterval(this.cooldownInterval);
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.serverError.set('');
    this.loading.set(true);
    const code = this.form.getRawValue().code!;
    try {
      const result = await this.authService.verifyEmail(this.email, code);
      if (result.verified) {
        this.verified.set(true);
        this.successMessage.set('¡Correo verificado exitosamente! Redirigiendo al dashboard...');
        setTimeout(() => (window.location.href = '/dashboard'), 3000);
      } else {
        this.serverError.set('El código ingresado no es válido. Intenta de nuevo.');
      }
    } catch (err) {
      this.serverError.set(err instanceof ApiError ? err.message : 'Error de conexión. Intenta de nuevo.');
    } finally {
      this.loading.set(false);
    }
  }

  async resend(): Promise<void> {
    if (this.cooldown() > 0) return;
    this.serverError.set('');
    this.resendSent.set(false);
    this.cooldown.set(60);

    if (this.cooldownInterval) clearInterval(this.cooldownInterval);
    this.cooldownInterval = setInterval(() => {
      this.cooldown.update((v) => {
        if (v <= 1) {
          clearInterval(this.cooldownInterval!);
          return 0;
        }
        return v - 1;
      });
    }, 1000);

    try {
      await this.authService.resendVerification(this.email);
      this.resendSent.set(true);
    } catch (err) {
      this.serverError.set(err instanceof ApiError ? err.message : 'Error de conexión. Intenta de nuevo.');
    }
  }
}
