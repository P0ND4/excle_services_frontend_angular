import { Component } from '@angular/core';
import { CardComponent } from '../../shared/ui/card/card';
import { COMPANY, COPYRIGHT_LINE, PRODUCT_EMAILS } from '../../../lib/constants/company';

interface Role {
  id: number;
  title: string;
  location: string;
  type: string;
  description: string;
}

@Component({
  selector: 'app-careers',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './careers.html',
})
export class Careers {
  protected readonly company = COMPANY;
  protected readonly emails = PRODUCT_EMAILS;
  protected readonly copyright = COPYRIGHT_LINE(new Date().getFullYear());

  roles: Role[] = [
    {
      id: 1,
      title: 'Ingeniero de Software — Plataforma ExCleServices',
      location: 'Remoto / Venezuela',
      type: 'Tiempo completo',
      description:
        'Desarrollo y mantenimiento de APIs y microservicios para ExCleServices. Experiencia en .NET, arquitectura distribuida y buenas prácticas de seguridad.',
    },
    {
      id: 2,
      title: 'Especialista en Biometría e Identidad',
      location: 'América Latina',
      type: 'Tiempo completo',
      description:
        'Implementación de soluciones biométricas y de identidad para sectores financiero, electoral y público. Conocimiento en enrolamiento, verificación y estándares de la industria.',
    },
    {
      id: 3,
      title: 'Consultor de Transformación Digital',
      location: 'América Latina',
      type: 'Tiempo completo / Proyecto',
      description:
        'Acompañamiento a clientes en digitalización documental, control de identidades web y automatización de procesos críticos en banca, salud y gobierno.',
    },
  ];
}
