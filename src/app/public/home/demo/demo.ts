import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './demo.html',
})
export class DemoComponent {
  protected readonly steps = [
    {
      num: 1,
      title: 'Registro y configuración',
      description: 'Creá tu cuenta, obtené tus API keys y configurá el entorno.',
    },
    {
      num: 2,
      title: 'Integración',
      description: 'Usá nuestras APIs con la documentación y ejemplos disponibles.',
    },
    {
      num: 3,
      title: 'Monitoreo',
      description: 'Dashboard para métricas, consumo y control de tu cuenta.',
    },
  ];
}
