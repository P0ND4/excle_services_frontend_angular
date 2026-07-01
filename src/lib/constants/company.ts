export const COMPANY = {
  parentName: 'ExCle',
  productName: 'ExCleServices',
  tagline: 'Impulsamos tu evolución',
  website: 'https://ex-cle.com/',
  contactUrl: 'https://ex-cle.com/contacto/',
  keyMessages: [
    'Entendemos a tu cliente',
    'Comprendemos tus necesidades',
    'Generamos una mejor versión de tu negocio',
  ],
} as const;

export const LEGAL = {
  country: 'República Bolivariana de Venezuela',
  jurisdiction: 'tribunales competentes de la República Bolivariana de Venezuela',
  dataProtectionLaw:
    'Ley Orgánica de Protección de Datos de Carácter Personal y normativa venezolana aplicable',
  dataProtectionAuthority:
    'autoridad competente en materia de protección de datos personales en Venezuela',
  taxIdLabel: 'RIF',
  taxIdPlaceholder: 'Ej: J-12345678-9',
} as const;

export const PRODUCT_EMAILS = {
  hola: 'hola@excleservices.com',
  soporte: 'soporte@excleservices.com',
  ventas: 'ventas@excleservices.com',
  talento: 'talento@excleservices.com',
  prensa: 'prensa@excleservices.com',
  privacidad: 'privacidad@excleservices.com',
  seguridad: 'seguridad@excleservices.com',
  dpo: 'dpo@excleservices.com',
} as const;

export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/exclesa/',
  linkedin: 'https://www.linkedin.com/company/ex-cle/',
  twitter: 'https://twitter.com/exclesa',
} as const;

export interface Office {
  country: string;
  address: string;
  phone: string;
}

export const OFFICES: readonly Office[] = [
  {
    country: 'Venezuela',
    address:
      '2da Transversal entre 2da y 3er Avenida de Santa Eduvigis, Municipio Sucre, Estado Miranda, Caracas',
    phone: '+58 212 283 8984',
  },
] as const;

export interface BusinessLine {
  title: string;
  description: string;
}

export const BUSINESS_LINES: readonly BusinessLine[] = [
  {
    title: 'Biometría',
    description:
      'Diseñamos soluciones biométricas que garantizan intercambios confiables basados en el enrolamiento y la verificación de identidades.',
  },
  {
    title: 'Servicios financieros digitales',
    description:
      'Desarrollamos pagos electrónicos con tecnología biométrica anulando el uso de plástico e identificaciones tradicionales.',
  },
  {
    title: 'Automatización electoral',
    description:
      'Contribuimos con la automatización electoral, enfocándonos en la ejecución exitosa y eficiente de procesos de votación 100% digitales.',
  },
  {
    title: 'Gestión y digitalización de documentos',
    description:
      'Maximizamos el valor de la información mediante la digitalización documental, facilitando la búsqueda, acceso y procesamiento de datos.',
  },
] as const;

export interface Industry {
  title: string;
  description: string;
}

export const INDUSTRIES: readonly Industry[] = [
  {
    title: 'Banca y servicios financieros',
    description: 'Ayudamos a los bancos a reinventar su negocio.',
  },
  {
    title: 'Sistemas electorales',
    description: 'Automatización y confiabilidad en procesos de votación digitales.',
  },
  {
    title: 'Salud',
    description: 'La innovación digital mejora el servicio de atención médica.',
  },
  {
    title: 'Sector público y gobierno',
    description: 'Contribuimos con la transformación de las organizaciones estatales.',
  },
  {
    title: 'Transporte y logística',
    description: 'Volvemos más confiables los procesos en toda la cadena de transporte.',
  },
] as const;

export const CORPORATE_SERVICES = [
  'Capacitación y consultoría',
  'Control de identidades web',
  'Digitalización y gestión documental',
] as const;

export const CYCLOPS_SOLUTIONS = [
  'CYCLOPS AFIS',
  'CYCLOPS ACCESS',
  'CYCLOPS CIVIL',
  'CYCLOPS SALUD',
  'CYCLOPS IDENTITY',
  'CYCLOPS PENITENCIARIO',
  'CYCLOPS BANK',
  'CYCLOPS BIOPOS',
] as const;

export const CONTACT_TOPICS = [
  { value: 'soporte-tecnico', label: 'Soporte técnico ExCleServices' },
  { value: 'ventas', label: 'Ventas y cotizaciones ExCleServices' },
  { value: 'facturacion', label: 'Facturación ExCleServices' },
  { value: 'alianzas', label: 'Alianzas comerciales' },
  { value: 'biopago', label: 'Biopago' },
  { value: 'banca-fintech', label: 'Banca y fintech' },
  { value: 'sistemas-electorales', label: 'Sistemas electorales' },
  { value: 'salud', label: 'Salud' },
  { value: 'sector-publico', label: 'Sector público y gobierno' },
  { value: 'transporte-logistica', label: 'Transporte y logística' },
] as const;

export const COPYRIGHT_LINE = (year: number) =>
  `© ${year} ${COMPANY.parentName}. ${COMPANY.productName} es una plataforma de ${COMPANY.parentName}.`;
