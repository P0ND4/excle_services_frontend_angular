import { Component, input, output } from '@angular/core';

type OAuthProvider = 'google' | 'github' | 'apple';

@Component({
  selector: 'app-oauth-button',
  standalone: true,
  templateUrl: './oauth-button.html',
})
export class OAuthButtonComponent {
  provider = input.required<OAuthProvider>();
  clicked = output<void>();

  get providerLabel(): string {
    const labels: Record<OAuthProvider, string> = {
      google: 'Continue with Google',
      github: 'Continue with GitHub',
      apple: 'Continue with Apple',
    };
    return labels[this.provider()];
  }

  handleClick(): void {
    this.clicked.emit();
  }
}
