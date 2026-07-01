import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY, CYCLOPS_SOLUTIONS } from '../../../lib/constants/company';

interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  color: string;
  link: string;
  comingSoon: boolean;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.html',
})
export class Services {
  protected readonly company = COMPANY;
  protected readonly cyclopsSolutions = CYCLOPS_SOLUTIONS;

  services: Service[] = [
    {
      id: 'iam',
      title: 'Gestión de Accesos e Identidad (IAM)',
      description:
        'Control de identidad y acceso para aplicaciones en sectores regulados, respaldado por la experiencia de ExCle en biometría e identidad digital.',
      features: [
        'Gestión visual de usuarios y grupos',
        'Roles predefinidos y personalizables',
        'Autenticación de múltiples factores',
        'Auditoría completa de actividades',
      ],
      color: 'bg-primary/10',
      link: '/services/iam',
      comingSoon: false,
    },
    {
      id: 'email',
      title: 'Correos Electrónicos (Email)',
      description:
        'Envía correos transaccionales y de marketing con alta deliverability y analítica avanzada.',
      features: [
        'Alta deliverability y reputación',
        'Envíos masivos escalables',
        'Analítica en tiempo real',
        'Plantillas personalizables',
      ],
      color: 'bg-primary/10',
      link: '/services/email',
      comingSoon: false,
    },
    {
      id: 'sms',
      title: 'Mensajes SMS',
      description:
        'Envío de SMS con confirmación de entrega. Ideal para notificaciones, alertas y autenticación.',
      features: [
        'Cobertura regional',
        'Entrega rápida',
        'Escalable y confiable',
        'Respuestas interactivas',
      ],
      color: 'bg-accent/10',
      link: '/services/sms',
      comingSoon: false,
    },
    {
      id: 'chatbot',
      title: 'Chatbot con IA',
      description:
        'Automatiza atención al cliente con chatbot inteligente. Integración con canales web y mensajería.',
      features: [
        'IA contextual',
        'Integración multicanal',
        'Soporte multilingüe',
        'Análisis de conversaciones',
      ],
      color: 'bg-accent/10',
      link: '/services/chatbot',
      comingSoon: false,
    },
  ];

  /** Roadmap interno de ExCleServices — no son ofertas corporativas ExCle */
  upcomingServices: Service[] = [
    {
      id: 'pigeon',
      title: 'Pigeon — Notificaciones',
      description:
        'Microservicio de mensajería y notificaciones push para alertas de consumo y eventos en tiempo real.',
      features: ['Entrega multicanal', 'Baja latencia', 'Webhooks de eventos', 'Integración ExCleServices'],
      color: 'bg-cyan-100',
      link: '/services/pigeon',
      comingSoon: true,
    },
    {
      id: 'pentesting',
      title: 'Pentesting como servicio',
      description:
        'Escaneos automatizados de seguridad y reportes de vulnerabilidades para tus APIs.',
      features: ['OWASP API Top 10', 'Reportes priorizados', 'Integración con IAM', 'Auditoría programada'],
      color: 'bg-rose-100',
      link: '/services/pentesting',
      comingSoon: true,
    },
    {
      id: 'monitoring',
      title: 'Monitoreo de Microservicios',
      description:
        'Supervisión de rendimiento y salud de microservicios con dashboards y alertas (roadmap ExCleServices).',
      features: ['Dashboards en tiempo real', 'Alertas proactivas', 'Trazabilidad distribuida', 'Análisis de rendimiento'],
      color: 'bg-purple-100',
      link: '/coming-soon',
      comingSoon: true,
    },
    {
      id: 'ai-instructions',
      title: 'Gestor de Instrucciones por IA',
      description:
        'Versionado y despliegue de prompts para modelos de IA (roadmap ExCleServices).',
      features: ['Versionado de instrucciones', 'Evaluación de rendimiento', 'Despliegue automatizado', 'Colaboración en equipo'],
      color: 'bg-green-100',
      link: '/coming-soon',
      comingSoon: true,
    },
  ];
}
