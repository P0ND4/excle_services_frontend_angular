import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonComponent } from '../../../shared/ui/button/button';
import { CardComponent } from '../../../shared/ui/card/card';
import { SERVICE_LANDINGS, type ServiceLandingConfig } from '../service-landing.data';

@Component({
  selector: 'app-service-landing',
  standalone: true,
  imports: [RouterLink, ButtonComponent, CardComponent],
  templateUrl: './service-landing.html',
})
export class ServiceLanding implements OnInit {
  private readonly route = inject(ActivatedRoute);

  readonly config = signal<ServiceLandingConfig | null>(null);

  ngOnInit(): void {
    const slug = this.route.snapshot.data['slug'] as string;
    this.config.set(SERVICE_LANDINGS[slug] ?? null);
  }
}
