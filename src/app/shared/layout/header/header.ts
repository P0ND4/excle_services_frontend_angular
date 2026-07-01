import { Component, inject, signal, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthStateService } from '../../../../lib/services/auth-state.service';
import { COMPANY } from '../../../../lib/constants/company';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
})
export class HeaderComponent {
  private readonly auth = inject(AuthStateService);

  protected readonly company = COMPANY;
  protected readonly isAuthenticated = this.auth.isAuthenticated;
  protected readonly isLoading = this.auth.isLoading;
  protected readonly mobileMenuOpen = signal(false);
  protected readonly scrolled = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 4);
  }

  async handleLogout(): Promise<void> {
    await this.auth.logout();
    this.mobileMenuOpen.set(false);
    window.location.href = '/';
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }
}
