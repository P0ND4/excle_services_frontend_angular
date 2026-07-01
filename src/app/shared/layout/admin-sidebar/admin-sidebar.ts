import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthStateService } from '../../../../lib/services/auth-state.service';

interface AdminNavItem {
  href: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-admin-sidebar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './admin-sidebar.html',
})
export class AdminSidebarComponent {
  private readonly auth = inject(AuthStateService);
  private readonly router = inject(Router);

  protected readonly collapsed = signal(false);

  protected readonly navItems: AdminNavItem[] = [
    { href: '/admin', label: 'Estadísticas', icon: 'chart-bar' },
    { href: '/admin/users', label: 'Usuarios', icon: 'users' },
    { href: '/admin/services', label: 'Servicios', icon: 'cogs' },
    { href: '/admin/monitoring', label: 'Monitoreo', icon: 'chart-line' },
  ];

  isActive(href: string): boolean {
    return this.router.url === href;
  }

  navigate(href: string): void {
    this.router.navigate([href]);
  }

  async handleLogout(): Promise<void> {
    await this.auth.logout();
    this.router.navigate(['/']);
  }
}
