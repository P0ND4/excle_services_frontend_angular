import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthStateService } from '../../../lib/services/auth-state.service';
import { ButtonComponent } from '../ui/button/button';

@Component({
  selector: 'app-blocked',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './blocked.html',
})
export class Blocked {
  private readonly auth = inject(AuthStateService);
  private readonly router = inject(Router);

  protected readonly isLoading = this.auth.isLoading;
  protected readonly user = this.auth.user;

  constructor() {
    if (!this.auth.isBanned()) {
      this.router.navigate(['/dashboard']);
    }
  }

  async logout(): Promise<void> {
    await this.auth.logout();
    this.router.navigate(['/login']);
  }
}
