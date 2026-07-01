import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../../../environments/environment';

interface NavItem {
  name: string;
  href: string;
}

const SERVICE_LINKS: NavItem[] = [
  { name: 'Servicio de Identidad', href: '/docs/identity' },
  { name: 'Servicio de Mensajería', href: '/docs/mailer' },
];

const GENERAL_LINKS: NavItem[] = [
  { name: 'Autenticación', href: '/docs/authentication' },
  { name: 'Límites de Tasa', href: '/docs/rate-limits' },
];

@Component({
  selector: 'app-docs-sidebar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './docs-sidebar.html',
})
export class DocsSidebarComponent {
  private readonly router = inject(Router);

  readonly serviceLinks = SERVICE_LINKS;
  readonly generalLinks = GENERAL_LINKS;
  readonly gatewayUrl = `${environment.apiUrl}/api/v1/microservice/services`;

  isActive(href: string): boolean {
    return this.router.url === href || this.router.url.startsWith(href + '?');
  }
}
