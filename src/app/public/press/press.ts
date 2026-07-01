import { Component } from '@angular/core';
import { CardComponent } from '../../shared/ui/card/card';
import { COMPANY, COPYRIGHT_LINE, PRODUCT_EMAILS } from '../../../lib/constants/company';

interface Release {
  id: number;
  date: string;
  title: string;
  summary: string;
}

@Component({
  selector: 'app-press',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './press.html',
})
export class Press {
  protected readonly company = COMPANY;
  protected readonly emails = PRODUCT_EMAILS;
  protected readonly copyright = COPYRIGHT_LINE(new Date().getFullYear());

  releases: Release[] = [
    {
      id: 1,
      date: '2026',
      title: `${COMPANY.parentName} impulsa la evolución digital en América Latina`,
      summary:
        'ExCle consolida su presencia en biometría, servicios financieros digitales, automatización electoral y gestión documental, con soluciones para banca, salud, gobierno y transporte.',
    },
    {
      id: 2,
      date: '2026',
      title: `Lanzamiento de ${COMPANY.productName}`,
      summary:
        'ExCle presenta ExCleServices, su plataforma pública de APIs para IAM, correo, SMS y chatbot, orientada a desarrolladores y empresas que buscan integración escalable.',
    },
    {
      id: 3,
      date: '2026',
      title: 'Suite CYCLOPS: identidad y biometría para sectores críticos',
      summary:
        'La familia de soluciones CYCLOPS (AFIS, ACCESS, CIVIL, SALUD, IDENTITY, PENITENCIARIO, BANK y BIOPOS) continúa expandiéndose en la región.',
    },
  ];
}
