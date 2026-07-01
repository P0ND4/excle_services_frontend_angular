import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthStateService } from '../../../../lib/services/auth-state.service';

interface NavItem {
  href: string;
  label: string;
  requiresEmail: boolean;
  icon: string;
}

@Component({
  selector: 'app-dashboard-sidebar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard-sidebar.html',
})
export class DashboardSidebarComponent {
  private readonly auth = inject(AuthStateService);
  private readonly router = inject(Router);

  protected readonly collapsed = signal(false);
  protected readonly user = this.auth.user;

  protected readonly navItems: NavItem[] = [
    { href: '/dashboard', label: 'Dashboard', requiresEmail: false, icon: 'home' },
    { href: '/dashboard/api-keys', label: 'API Keys', requiresEmail: true, icon: 'key' },
    { href: '/dashboard/services', label: 'Servicios', requiresEmail: true, icon: 'plug' },
    { href: '/dashboard/history', label: 'Historial', requiresEmail: false, icon: 'history' },
    { href: '/dashboard/billing', label: 'Facturación', requiresEmail: true, icon: 'credit-card' },
    { href: '/dashboard/top-ups', label: 'Recargas', requiresEmail: true, icon: 'dollar' },
    { href: '/dashboard/profile', label: 'Perfil', requiresEmail: false, icon: 'user' },
  ];

  protected readonly bottomNavItems = [
    { href: '/docs', label: 'Documentación', icon: 'help' },
    { href: '/contact', label: 'Soporte', icon: 'help' },
  ];

  isActive(href: string): boolean {
    return this.router.url === href;
  }

  isLocked(item: NavItem): boolean {
    return item.requiresEmail && this.user() !== null && !this.user()?.emailVerified;
  }

  handleNavClick(item: NavItem): void {
    if (this.isLocked(item)) {
      this.router.navigate(['/verify-email']);
    } else {
      this.router.navigate([item.href]);
    }
  }

  async handleLogout(): Promise<void> {
    await this.auth.logout();
    this.router.navigate(['/']);
  }

  get userName(): string {
    const u = this.user();
    if (!u) return 'Usuario';
    return u.name && u.lastName ? `${u.name} ${u.lastName}` : u.name || 'Usuario';
  }

  get initials(): string {
    const u = this.user();
    if (!u?.name) return 'U';
    return u.name.charAt(0).toUpperCase() + (u.lastName?.charAt(0).toUpperCase() || '');
  }
}
