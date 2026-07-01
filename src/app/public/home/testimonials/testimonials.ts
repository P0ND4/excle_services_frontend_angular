import { Component } from '@angular/core';
import { INDUSTRIES } from '../../../../lib/constants/company';

interface UseCase {
  industry: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  templateUrl: './testimonials.html',
})
export class TestimonialsComponent {
  protected readonly useCases: UseCase[] = [
    {
      industry: INDUSTRIES[0].title,
      description:
        'Integración de IAM y notificaciones transaccionales para bancos que reinventan sus canales digitales con identidad verificable.',
      icon: 'BF',
    },
    {
      industry: INDUSTRIES[2].title,
      description:
        'Correo y SMS para alertas clínicas, recordatorios y comunicación segura con pacientes en entornos regulados.',
      icon: 'SA',
    },
    {
      industry: INDUSTRIES[3].title,
      description:
        'APIs de mensajería y autenticación para organismos estatales que modernizan trámites y servicios ciudadanos.',
      icon: 'GO',
    },
  ];

  protected readonly highlights = [
    { label: 'Presencia en LatAm', value: 'PY + VE' },
    { label: 'Líneas de negocio', value: '4 áreas' },
    { label: 'Industrias', value: '5 sectores' },
    { label: 'Suite CYCLOPS', value: '8 soluciones' },
  ];
}
