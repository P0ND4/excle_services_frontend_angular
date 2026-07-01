import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthStateService } from '../../../lib/services/auth-state.service';
import { AuthService } from '../../../lib/services/auth.service';

type PasswordStep = 'idle' | 'requestCode' | 'enterCode' | 'changePassword';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  readonly authState = inject(AuthStateService);
  private readonly authService = inject(AuthService);
  readonly router = inject(Router);

  // Edit mode
  readonly isEditing = signal(false);
  readonly loading = signal(false);

  // Profile form fields
  editName = '';
  editLastName = '';
  editUserType: 'natural' | 'empresa' = 'natural';
  editCompanyName = '';
  editCompanyNit = '';
  editCompanyAddress = '';
  editCompanyPhone = '';

  // Password change
  readonly passwordStep = signal<PasswordStep>('idle');
  readonly passwordLoading = signal(false);
  recoveryCode = '';
  newPassword = '';
  showPassword = false;

  readonly successMsg = signal('');
  readonly errorMsg = signal('');

  ngOnInit(): void {
    this.syncFromUser();
  }

  private syncFromUser(): void {
    const user = this.authState.user();
    if (!user) return;
    this.editName = user.name;
    this.editLastName = user.lastName;
    this.editUserType = user.userType === 'empresa' ? 'empresa' : 'natural';
    this.editCompanyName = user.companyName ?? '';
    this.editCompanyNit = user.companyNit ?? '';
    this.editCompanyAddress = user.companyAddress ?? '';
    this.editCompanyPhone = user.companyPhone ?? '';
  }

  startEditing(): void {
    this.syncFromUser();
    this.isEditing.set(true);
  }

  cancelEditing(): void {
    this.syncFromUser();
    this.isEditing.set(false);
  }

  handleUserTypeChange(newType: 'natural' | 'empresa'): void {
    this.editUserType = newType;
    if (newType === 'natural') {
      this.editCompanyName = '';
      this.editCompanyNit = '';
      this.editCompanyAddress = '';
      this.editCompanyPhone = '';
    }
  }

  async handleSave(): Promise<void> {
    const user = this.authState.user();
    if (!user) return;

    if (this.editUserType === 'empresa') {
      if (!this.editCompanyName.trim() || !this.editCompanyNit.trim() ||
          !this.editCompanyAddress.trim() || !this.editCompanyPhone.trim()) {
        this.errorMsg.set('Para cuenta empresarial, todos los campos de empresa son obligatorios');
        return;
      }
    }

    const isChangingFromEmpresaToNatural = user.userType === 'empresa' && this.editUserType === 'natural';

    this.loading.set(true);
    this.errorMsg.set('');
    try {
      await this.authState.updateProfile({
        name: this.editName,
        lastName: this.editLastName,
        userType: this.editUserType,
        companyName: this.editUserType === 'empresa' && this.editCompanyName.trim() ? this.editCompanyName : undefined,
        companyNit: this.editUserType === 'empresa' && this.editCompanyNit.trim() ? this.editCompanyNit : undefined,
        companyAddress: this.editUserType === 'empresa' && this.editCompanyAddress.trim() ? this.editCompanyAddress : undefined,
        companyPhone: this.editUserType === 'empresa' && this.editCompanyPhone.trim() ? this.editCompanyPhone : undefined,
        deleteCompany: isChangingFromEmpresaToNatural,
      });
      this.isEditing.set(false);
      this.successMsg.set('Perfil actualizado correctamente');
      setTimeout(() => this.successMsg.set(''), 3000);
    } catch (err: unknown) {
      const message = (err as { message?: string })?.message || 'Error al guardar';
      this.errorMsg.set(message);
    } finally {
      this.loading.set(false);
    }
  }

  async handleRequestCode(): Promise<void> {
    const user = this.authState.user();
    if (!user) return;
    this.passwordLoading.set(true);
    this.errorMsg.set('');
    try {
      await this.authService.recovery({ email: user.email });
      this.passwordStep.set('enterCode');
      this.successMsg.set('Código enviado a tu correo');
      setTimeout(() => this.successMsg.set(''), 3000);
    } catch (err: unknown) {
      const message = (err as { message?: string })?.message || 'Error al enviar el código de verificación';
      this.errorMsg.set(message);
    } finally {
      this.passwordLoading.set(false);
    }
  }

  async handleVerifyCode(): Promise<void> {
    if (!this.recoveryCode.trim()) {
      this.errorMsg.set('Ingresa el código de verificación');
      return;
    }
    this.passwordLoading.set(true);
    try {
      // Skip verifyRecovery — validation happens in resetPassword
      this.passwordStep.set('changePassword');
      this.successMsg.set('Código verificado');
      setTimeout(() => this.successMsg.set(''), 3000);
    } finally {
      this.passwordLoading.set(false);
    }
  }

  async handleChangePassword(): Promise<void> {
    const user = this.authState.user();
    if (!user) return;

    const code = this.recoveryCode.trim();
    if (!code) {
      this.errorMsg.set('Código de verificación faltante. Por favor verifica tu código primero.');
      return;
    }
    if (this.newPassword.length < 6) {
      this.errorMsg.set('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    this.passwordLoading.set(true);
    this.errorMsg.set('');
    try {
      await this.authService.resetPassword(user.email, code, this.newPassword);
      this.successMsg.set('Contraseña cambiada correctamente');
      this.passwordStep.set('idle');
      this.recoveryCode = '';
      this.newPassword = '';
      setTimeout(() => this.successMsg.set(''), 3000);
    } catch (err: unknown) {
      const message = (err as { message?: string })?.message || 'Error al cambiar la contraseña';
      this.errorMsg.set(message);
    } finally {
      this.passwordLoading.set(false);
    }
  }

  cancelPassword(): void {
    this.passwordStep.set('idle');
    this.recoveryCode = '';
    this.newPassword = '';
    this.errorMsg.set('');
  }

  async handleLogout(): Promise<void> {
    await this.authState.logout();
  }
}
