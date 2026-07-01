import { Component } from '@angular/core';
import { HeroComponent } from './hero/hero';
import { FeaturesComponent } from './features/features';
import { DemoComponent } from './demo/demo';
import { IntegrationsComponent } from './integrations/integrations';
import { TestimonialsComponent } from './testimonials/testimonials';
import { FaqComponent } from './faq/faq';
import { CtaSectionComponent } from './cta-section/cta-section';

@Component({
  selector: 'app-public-home',
  standalone: true,
  imports: [
    HeroComponent,
    FeaturesComponent,
    DemoComponent,
    IntegrationsComponent,
    TestimonialsComponent,
    FaqComponent,
    CtaSectionComponent,
  ],
  template: `
    <app-hero />
    <app-features />
    <app-demo />
    <app-integrations />
    <app-testimonials />
    <app-faq />
    <app-cta-section />
  `,
})
export class Home {}
