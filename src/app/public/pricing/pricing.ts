import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './pricing.html',
})
export class Pricing {
  protected readonly pricingData = [
    {
      service: 'Gestión de Identidad y Acceso (IAM)',
      unitPrice: '$0.0005 por autenticación',
      example1k: '$0.50',
      example10k: '$5.00',
    },
    {
      service: 'Correos Electrónicos',
      unitPrice: '$0.01 por correo enviado',
      example1k: '$10',
      example10k: '$100',
    },
    {
      service: 'Mensajes SMS',
      unitPrice: '$0.015 por mensaje',
      example1k: '$15',
      example10k: '$150',
    },
  ];

  protected readonly faqs = [
    {
      q: '¿Qué servicios incluyen los $50 de crédito gratis?',
      a: 'Los $50 de crédito se aplican a cualquier servicio de nuestra plataforma: IAM, Email o SMS. Puedes distribuirlos como prefieras entre los diferentes servicios.',
    },
    {
      q: '¿Hay cargos por configuración o setup?',
      a: 'No hay cargos de setup. Puedes comenzar a usar los servicios inmediatamente después de crear tu cuenta y verificar tu correo electrónico.',
    },
    {
      q: '¿Cómo se factura el consumo?',
      a: 'Facturamos mensualmente por el consumo acumulado. Puedes configurar alertas de gasto y límites mensuales en tu dashboard para controlar tus costos.',
    },
    {
      q: '¿Ofrecen planes empresariales?',
      a: 'Sí, ofrecemos planes empresariales con límites de consumo personalizados, SLA garantizado, soporte prioritario y facturación consolidada. Contáctanos para más detalles.',
    },
  ];
}
