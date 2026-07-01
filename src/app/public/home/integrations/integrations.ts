import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-integrations',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './integrations.html',
})
export class IntegrationsComponent {
  protected readonly integrations = [
    { name: 'JavaScript', badge: 'JS', color: 'text-yellow-600' },
    { name: 'TypeScript', badge: 'TS', color: 'text-blue-600' },
    { name: 'Python', badge: 'PY', color: 'text-indigo-600' },
    { name: 'Java', badge: 'JV', color: 'text-red-600' },
    { name: 'C# / .NET', badge: 'C#', color: 'text-purple-600' },
    { name: 'Go', badge: 'GO', color: 'text-cyan-600' },
    { name: 'PHP', badge: 'PHP', color: 'text-violet-600' },
    { name: 'Ruby', badge: 'RB', color: 'text-rose-600' },
    { name: 'Rust', badge: 'RS', color: 'text-orange-700' },
    { name: 'Kotlin', badge: 'KT', color: 'text-fuchsia-600' },
    { name: 'Swift', badge: 'SW', color: 'text-orange-500' },
    { name: 'Node.js', badge: 'ND', color: 'text-emerald-600' },
  ];
}
