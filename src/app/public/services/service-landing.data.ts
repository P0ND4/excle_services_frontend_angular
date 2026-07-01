export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface ServiceFeatureColumn {
  title: string;
  items: string[];
}

export interface ServiceLandingConfig {
  slug: string;
  heroTitle: string;
  heroDescription: string;
  iconAccent?: boolean;
  benefitsTitle: string;
  benefits: ServiceBenefit[];
  featuresTitle: string;
  featureColumns: ServiceFeatureColumn[];
  ctaTitle: string;
  ctaDescription: string;
}

export const IAM_LANDING: ServiceLandingConfig = {
  slug: 'iam',
  heroTitle: 'Gestión de Accesos e Identidad (IAM)',
  heroDescription:
    'Simplifica la seguridad de tu empresa con nuestro sistema IAM diseñado para no técnicos. Controla quién accede a qué, sin necesidad de ser experto en ciberseguridad.',
  benefitsTitle: '¿Por qué elegir nuestro IAM?',
  benefits: [
    { title: 'Seguridad sin complicaciones', description: 'Interfaz intuitiva para configurar permisos y roles sin conocimientos técnicos avanzados.' },
    { title: 'Implementación rápida', description: 'Configura en minutos. Integración con tus sistemas existentes sin complicaciones.' },
    { title: 'Escalable y flexible', description: 'Desde 5 usuarios hasta 5,000, nuestro sistema se adapta a tus necesidades.' },
  ],
  featuresTitle: 'Características principales',
  featureColumns: [
    {
      title: 'Control de accesos simplificado',
      items: ['Gestión de usuarios y grupos visual', 'Roles predefinidos y personalizables', 'Aprobaciones de acceso con un clic'],
    },
    {
      title: 'Seguridad avanzada',
      items: ['Autenticación de múltiples factores (MFA)', 'Auditoría completa de actividades', 'Cumplimiento normativo automático'],
    },
  ],
  ctaTitle: '¿Listo para simplificar la seguridad de tu empresa?',
  ctaDescription: 'Comienza con 50 créditos gratis para explorar todas las características de nuestro sistema IAM.',
};

export const EMAIL_LANDING: ServiceLandingConfig = {
  slug: 'email',
  heroTitle: 'Correos Electrónicos (Email)',
  heroDescription:
    'Envía correos transaccionales y de marketing con alta deliverability y analítica avanzada. Llega a la bandeja de entrada, no al spam.',
  benefitsTitle: '¿Por qué elegir nuestro servicio de Email?',
  benefits: [
    { title: 'Alta deliverability', description: 'Infraestructura que garantiza que tus correos lleguen a la bandeja de entrada.' },
    { title: 'Envío escalable', description: 'Desde cientos hasta millones de correos con la misma API simple.' },
    { title: 'Analítica en tiempo real', description: 'Métricas de apertura, clics y rebotes integradas en tu dashboard.' },
  ],
  featuresTitle: 'Características principales',
  featureColumns: [
    {
      title: 'Plantillas y personalización',
      items: ['Editor HTML y plantillas predefinidas', 'Variables dinámicas por destinatario', 'Vista previa antes de enviar'],
    },
    {
      title: 'Entregabilidad y cumplimiento',
      items: ['Autenticación SPF, DKIM y DMARC', 'Gestión de rebotes y listas', 'Cumplimiento normativo aplicable'],
    },
  ],
  ctaTitle: 'Empieza a enviar correos hoy',
  ctaDescription: '50 créditos gratis para probar el servicio de Email API de ExCleServices.',
};

export const SMS_LANDING: ServiceLandingConfig = {
  slug: 'sms',
  heroTitle: 'Mensajes SMS',
  heroDescription:
    'Envía SMS masivos a nivel global con alta tasa de entrega y latencia mínima. Perfecto para notificaciones, alertas y marketing móvil.',
  benefitsTitle: '¿Por qué elegir nuestro servicio de SMS?',
  benefits: [
    { title: 'Cobertura global', description: 'Llega a más de 150 países con nuestra red de operadores directa y redundante.' },
    { title: 'Entrega instantánea', description: 'Latencia promedio inferior a 3 segundos para notificaciones críticas.' },
    { title: 'Precios transparentes', description: 'Pago por mensaje enviado, sin costos ocultos ni contratos mínimos.' },
  ],
  featuresTitle: 'Características principales',
  featureColumns: [
    {
      title: 'Tipos de mensaje',
      items: ['SMS transaccionales (OTP, alertas)', 'SMS promocionales con opt-out', 'Mensajes programados'],
    },
    {
      title: 'Integración y monitoreo',
      items: ['API REST simple', 'Webhooks de estado de entrega', 'Dashboard de consumo en tiempo real'],
    },
  ],
  ctaTitle: 'Activa SMS en tu aplicación',
  ctaDescription: 'Comienza con créditos gratis y envía tu primer SMS en minutos.',
};

export const CHATBOT_LANDING: ServiceLandingConfig = {
  slug: 'chatbot',
  heroTitle: 'Chatbot con IA para tu Negocio',
  heroDescription:
    'Automatiza la atención al cliente con nuestro chatbot inteligente. Responde preguntas, agenda citas y vende 24/7, entrenado para tu industria.',
  iconAccent: true,
  benefitsTitle: 'Cómo funciona nuestro chatbot',
  benefits: [
    { title: 'Entrenamiento personalizado', description: 'Sube documentos y FAQs. La IA aprende sobre tu negocio en horas.' },
    { title: 'Integración sencilla', description: 'Agrega el chatbot a tu sitio, WhatsApp o redes con una línea de código.' },
    { title: 'Análisis continuo', description: 'Monitorea conversaciones e identifica áreas de mejora automáticamente.' },
  ],
  featuresTitle: 'Características avanzadas',
  featureColumns: [
    {
      title: 'IA contextual',
      items: ['Reconoce intenciones y entidades', 'Aprendizaje continuo', 'Soporte multilingüe'],
    },
    {
      title: 'Automatización de procesos',
      items: ['Integración con calendarios', 'Conexión con CRM y ERP', 'Procesamiento de pagos'],
    },
  ],
  ctaTitle: 'Comienza con 50 créditos gratis',
  ctaDescription: 'Prueba nuestro chatbot de IA durante 14 días sin compromiso. Sin tarjeta de crédito requerida.',
};

export const PIGEON_LANDING: ServiceLandingConfig = {
  slug: 'pigeon',
  heroTitle: 'Pigeon — Notificaciones en tiempo real',
  heroDescription:
    'Microservicio de mensajería y notificaciones push para integrar alertas, eventos y comunicaciones en tus aplicaciones.',
  iconAccent: true,
  benefitsTitle: '¿Qué ofrece Pigeon?',
  benefits: [
    { title: 'Entrega multicanal', description: 'Push, email y webhooks desde una sola API unificada.' },
    { title: 'Baja latencia', description: 'Cola de mensajes optimizada para alertas críticas en tiempo real.' },
    { title: 'Fácil integración', description: 'SDK y API REST compatibles con el ecosistema ExCleServices.' },
  ],
  featuresTitle: 'Estado del servicio',
  featureColumns: [
    {
      title: 'Disponible próximamente',
      items: ['Registro en catálogo ExCleServices', 'Health check y endpoints stub', 'Documentación en preparación'],
    },
    {
      title: 'Casos de uso',
      items: ['Alertas de consumo de servicios', 'Notificaciones de seguridad', 'Eventos de negocio en tiempo real'],
    },
  ],
  ctaTitle: '¿Querés ser early adopter?',
  ctaDescription: 'Contactanos para participar en la beta de Pigeon y definir prioridades del roadmap.',
};

export const PENTESTING_LANDING: ServiceLandingConfig = {
  slug: 'pentesting',
  heroTitle: 'Pentesting como servicio',
  heroDescription:
    'Escaneos automatizados de seguridad y reportes de vulnerabilidades para tus APIs y aplicaciones desplegadas en ExCleServices.',
  benefitsTitle: '¿Qué incluye?',
  benefits: [
    { title: 'Escaneo automatizado', description: 'Análisis periódico de endpoints expuestos y configuraciones inseguras.' },
    { title: 'Reportes accionables', description: 'Hallazgos priorizados por severidad con pasos de remediación.' },
    { title: 'Integración con IAM', description: 'Validación de políticas de acceso y tokens API.' },
  ],
  featuresTitle: 'Estado del servicio',
  featureColumns: [
    {
      title: 'Disponible próximamente',
      items: ['Microservicio en desarrollo', 'Registro en gateway ExCleServices', 'MVP con health check'],
    },
    {
      title: 'Alcance planificado',
      items: ['OWASP API Top 10', 'Pruebas de rate limiting', 'Auditoría de headers de seguridad'],
    },
  ],
  ctaTitle: 'Solicitá acceso anticipado',
  ctaDescription: 'Escribinos para conocer el roadmap de pentesting y requisitos de tu organización.',
};

export const SERVICE_LANDINGS: Record<string, ServiceLandingConfig> = {
  iam: IAM_LANDING,
  email: EMAIL_LANDING,
  sms: SMS_LANDING,
  chatbot: CHATBOT_LANDING,
  pigeon: PIGEON_LANDING,
  pentesting: PENTESTING_LANDING,
};
