import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.html',
})
export class ButtonComponent {
  variant = input<'primary' | 'secondary' | 'outline'>('primary');
  size = input<'sm' | 'md' | 'lg'>('md');
  loading = input(false);
  fullWidth = input(false);
  disabled = input(false);
  type = input<'button' | 'submit' | 'reset'>('button');

  get classes(): string {
    const base =
      'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white hover:translate-y-[-1px] active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0';

    const variants: Record<string, string> = {
      primary:
        'bg-primary text-white hover:bg-primary-dark focus:ring-primary shadow-sm shadow-primary/15',
      secondary: 'bg-slate-100 text-slate-800 hover:bg-slate-200 focus:ring-slate-500',
      outline: 'border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 focus:ring-primary',
    };

    const sizes: Record<string, string> = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-5 py-2.5 text-sm',
      lg: 'px-7 py-3 text-base',
    };

    const width = this.fullWidth() ? 'w-full' : '';

    return [base, variants[this.variant()], sizes[this.size()], width]
      .filter(Boolean)
      .join(' ');
  }
}
