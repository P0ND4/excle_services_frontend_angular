import { Component } from '@angular/core';

@Component({
  selector: 'app-rate-limits',
  standalone: true,
  imports: [],
  templateUrl: './rate-limits.html',
})
export class RateLimits {
  protected readonly identityLimits = [
    { service: 'IAM — Auth', limit: '60' },
    { service: 'IAM — Collaborators', limit: '120' },
    { service: 'IAM — Access', limit: '60' },
  ];

  protected readonly mailerLimits = [
    { service: 'Email', limit: '60' },
    { service: 'SMS', limit: '90' },
    { service: 'WhatsApp', limit: '45' },
    { service: 'Voice Call', limit: '30' },
  ];
}
