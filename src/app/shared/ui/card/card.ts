import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.html',
})
export class CardComponent {
  padding = input<'none' | 'sm' | 'md' | 'lg'>('md');
  shadow = input<'none' | 'sm' | 'md' | 'lg'>('md');

  get classes(): string {
    const paddings: Record<string, string> = {
      none: '',
      sm: 'p-3',
      md: 'p-6',
      lg: 'p-8',
    };

    const shadows: Record<string, string> = {
      none: '',
      sm: 'shadow-sm',
      md: 'shadow',
      lg: 'shadow-lg',
    };

    return [
      'bg-white rounded-xl border border-gray-200',
      paddings[this.padding()],
      shadows[this.shadow()],
    ]
      .filter(Boolean)
      .join(' ');
  }
}
