import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY, LEGAL, OFFICES } from '../../../../lib/constants/company';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './faq.html',
})
export class FaqComponent {
  protected readonly company = COMPANY;
  protected readonly legal = LEGAL;
  protected readonly offices = OFFICES;
  protected openIndex = signal<number | null>(0);

  protected readonly faqs = [
    {
      question: `¿Cuál es la relación entre ${COMPANY.parentName} y ${COMPANY.productName}?`,
      answer:
        `${COMPANY.parentName} es la empresa matriz con experiencia en biometría, fintech, sistemas electorales y digitalización documental. ${COMPANY.productName} es su plataforma de APIs para desarrolladores (IAM, email, SMS y chatbot).`,
    },
    {
      question: '¿Cómo se factura el servicio?',
      answer:
        'Facturamos por petición. Cada llamada exitosa a nuestra API cuenta como una petición. Ofrecemos $50 de crédito gratis al registrarte. Los precios por petición son transparentes y no hay costos fijos mensuales.',
    },
    {
      question: '¿Qué APIs ofrecen actualmente?',
      answer:
        'Ofrecemos APIs para Gestión de Identidad y Acceso (IAM), envío de correos electrónicos, envío de SMS, y chatbot con IA. Cada API tiene documentación completa con ejemplos en múltiples lenguajes de programación.',
    },
    {
      question: '¿Desde dónde brindan soporte?',
      answer:
        `Nuestro equipo atiende desde la sede de ${COMPANY.parentName} en Caracas, Venezuela, con cobertura en horario hábil para toda América Latina. Consultas corporativas sobre biometría o CYCLOPS se gestionan también vía ex-cle.com.`,
    },
    {
      question: '¿Cumplen con la normativa de protección de datos?',
      answer:
        `Sí. Cumplimos con la ${LEGAL.dataProtectionLaw} y aplicamos medidas de seguridad alineadas a sectores regulados (banca, salud, gobierno). Podés consultar nuestra página de Protección de Datos para más detalle.`,
    },
    {
      question: '¿Puedo consultar soluciones fuera de las APIs?',
      answer:
        `Sí. Para biometría, pagos electrónicos, automatización electoral o gestión documental, visitá ${COMPANY.website} o el formulario de contacto corporativo.`,
    },
  ];

  toggle(index: number): void {
    this.openIndex.set(this.openIndex() === index ? null : index);
  }
}
