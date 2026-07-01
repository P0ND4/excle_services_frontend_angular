import { Component } from '@angular/core';
import { CardComponent } from '../../shared/ui/card/card';
import { COMPANY, COPYRIGHT_LINE } from '../../../lib/constants/company';

interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-changelog',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './changelog.html',
})
export class Changelog {
  protected readonly company = COMPANY;
  protected readonly copyright = COPYRIGHT_LINE(new Date().getFullYear());

  changelog: ChangelogEntry[] = [
    {
      version: 'v1.3.0',
      date: 'Mayo 2026',
      title: 'Lanzamiento público de la plataforma',
      description:
        `Apertura oficial de ${COMPANY.productName} al público general, desarrollada por ${COMPANY.parentName}. Nuevo sitio con documentación, páginas legales, sección de empresa y mejoras en el dashboard de consumo.`,
    },
    {
      version: 'v1.2.0',
      date: 'Abril 2026',
      title: 'Chatbot API con IA y mejoras en IAM',
      description:
        'Incorporación del servicio Chatbot API con inteligencia artificial para automatización de conversaciones. Nuevos endpoints de IAM para gestión de roles y permisos personalizados. Mejoras en la latencia de autenticación y soporte para WebAuthn/FIDO2 en el flujo de login.',
    },
    {
      version: 'v1.1.0',
      date: 'Marzo 2026',
      title: 'Email API y SMS API en beta',
      description:
        'Lanzamiento en beta de los servicios de Email API (envío transaccional con plantillas HTML) y SMS API (mensajería con cobertura en 12 países de América Latina). Documentación de referencia con ejemplos en cURL, Python, JavaScript y .NET. Dashboard de consumo con gráficos de uso en tiempo real.',
    },
    {
      version: 'v1.0.0',
      date: 'Enero 2026',
      title: 'Beta cerrada — IAM API',
      description:
        'Primera versión de la plataforma en beta cerrada. Lanzamiento del servicio IAM API con autenticación OAuth 2.0 + OpenID Connect, integración con Google, GitHub y Apple, gestión de usuarios y verificación de correo electrónico. Acceso limitado a 100 equipos de desarrollo.',
    },
    {
      version: 'v0.1.0',
      date: 'Noviembre 2025',
      title: 'Prototipo interno',
      description:
        'Desarrollo del prototipo inicial de la plataforma. Definición de la arquitectura de microservicios, selección de stack tecnológico (.NET 9, NestJS, Angular) y diseño del modelo de datos.',
    },
  ];
}
