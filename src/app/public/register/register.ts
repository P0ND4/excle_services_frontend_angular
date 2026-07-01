import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthStateService } from '../../../lib/services/auth-state.service';
import { authenticateWithProvider } from '../../../lib/oauth';
import { ApiError } from '../../../lib/api/errors';
import { OAuthButtonComponent } from '../../shared/ui/oauth-button/oauth-button';
import { ButtonComponent } from '../../shared/ui/button/button';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, OAuthButtonComponent, ButtonComponent],
  templateUrl: './register.html',
})
export class RegisterComponent {
  private readonly auth = inject(AuthStateService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  protected readonly serverError = signal('');
  protected readonly loading = signal(false);
  protected readonly showPassword = signal(false);
  protected readonly accountType = signal<'natural' | 'empresa'>('natural');

  protected readonly form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    companyName: [''],
    companyNIT: [''],
    companyAddress: [''],
    companyPhone: [''],
    acceptTerms: [false, Validators.requiredTrue],
  });

  setAccountType(type: 'natural' | 'empresa'): void {
    this.accountType.set(type);
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.serverError.set('');
    this.loading.set(true);
    const v = this.form.getRawValue();
    const isEmpresa = this.accountType() === 'empresa';
    try {
      await this.auth.register({
        email: v.email!,
        password: v.password!,
        name: v.firstName!,
        lastName: v.lastName!,
        userType: this.accountType(),
        companyName: isEmpresa ? v.companyName ?? undefined : undefined,
        companyNit: isEmpresa ? v.companyNIT ?? undefined : undefined,
        companyAddress: isEmpresa ? v.companyAddress ?? undefined : undefined,
        companyPhone: isEmpresa ? v.companyPhone ?? undefined : undefined,
      });
      this.router.navigate(['/verify-email'], { queryParams: { email: v.email } });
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
    this.serverError.set('Apple Sign In estará disponible próximamente.');
    setTimeout(() => this.serverError.set(''), 5000);
  }
}
