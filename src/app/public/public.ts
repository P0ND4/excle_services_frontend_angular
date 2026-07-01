import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../shared/layout/header/header';
import { FooterComponent } from '../shared/layout/footer/footer';

@Component({
  selector: 'app-public',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './public.html',
})
export class Public {
  private readonly router = inject(Router);

  get isDocs(): boolean {
    return this.router.url.startsWith('/docs');
  }
}
