import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthStateService } from '../../../lib/services/auth-state.service';
import { authenticateWithProvider } from '../../../lib/oauth';
import { ApiError } from '../../../lib/api/errors';
import { OAuthButtonComponent } from '../../shared/ui/oauth-button/oauth-button';
import { ButtonComponent } from '../../shared/ui/button/button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, OAuthButtonComponent, ButtonComponent],
  templateUrl: './login.html',
})
export class LoginComponent {
  private readonly auth = inject(AuthStateService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  protected readonly serverError = signal('');
  protected readonly appleComingSoon = signal(false);
  protected readonly loading = signal(false);
  protected readonly showPassword = signal(false);

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  protected get emailError(): string {
    const c = this.form.controls.email;
    if (!c.touched) return '';
    if (c.hasError('required')) return 'El correo es requerido';
    if (c.hasError('email')) return 'Correo electrónico inválido';
    return '';
  }

  protected get passwordError(): string {
    const c = this.form.controls.password;
    if (!c.touched) return '';
    if (c.hasError('required')) return 'La contraseña es requerida';
    return '';
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.serverError.set('');
    this.loading.set(true);
    try {
      const { email, password } = this.form.getRawValue();
      const user = await this.auth.login(email!, password!);
      this.router.navigate([user.isAdmin ? '/admin' : '/dashboard']);
    } catch (err) {
      this.serverError.set(err instanceof ApiError ? err.message : 'Error de conexión. Intenta de nuevo.');
    } finally {
      this.loading.set(false);
    }
  }

  async handleGoogle(): Promise<void> {
    this.serverError.set('');
    try {
      const token = await authenticateWithProvider('google');
      const user = await this.auth.googleAuth((token as { idToken: string }).idToken);
      this.router.navigate([user.isAdmin ? '/admin' : '/dashboard']);
    } catch (err) {
      this.serverError.set(err instanceof Error ? err.message : 'Error en autenticación con Google.');
    }
  }

  async handleGithub(): Promise<void> {
    this.serverError.set('');
    try {
      const token = await authenticateWithProvider('github');
      const user = await this.auth.githubAuth((token as { accessToken: string }).accessToken);
      this.router.navigate([user.isAdmin ? '/admin' : '/dashboard']);
    } catch (err) {
      this.serverError.set(err instanceof Error ? err.message : 'Error en autenticación con GitHub.');
    }
  }

  handleApple(): void {
    this.serverError.set('');
    this.appleComingSoon.set(true);
    setTimeout(() => this.appleComingSoon.set(false), 5000);
  }
}
