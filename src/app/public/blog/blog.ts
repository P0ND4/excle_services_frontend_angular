import { Component } from '@angular/core';
import { CardComponent } from '../../shared/ui/card/card';
import { COMPANY, COPYRIGHT_LINE } from '../../../lib/constants/company';

interface Post {
  id: number;
  date: string;
  title: string;
  summary: string;
  author: string;
}

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './blog.html',
})
export class Blog {
  protected readonly company = COMPANY;
  protected readonly copyright = COPYRIGHT_LINE(new Date().getFullYear());

  posts: Post[] = [
    {
      id: 1,
      date: 'Junio 2026',
      title: 'Biometría e identidad digital: lecciones desde la banca y el sector público',
      summary:
        'Cómo ExCle aplica enrolamiento y verificación biométrica en industrias que exigen máxima confiabilidad y cumplimiento normativo.',
      author: `Equipo ${COMPANY.parentName}`,
    },
    {
      id: 2,
      date: 'Mayo 2026',
      title: `Por qué lanzamos ${COMPANY.productName} como plataforma de APIs`,
      summary:
        'La experiencia de ExCle en identidad y mensajería crítica evolucionó hacia una plataforma abierta para desarrolladores: IAM, email, SMS y chatbot con pago por consumo.',
      author: 'Equipo de Producto',
    },
    {
      id: 3,
      date: 'Abril 2026',
      title: 'Automatización electoral y procesos 100% digitales',
      summary:
        'Reflexiones sobre confiabilidad, trazabilidad y eficiencia en sistemas electorales, uno de los pilares de negocio de ExCle en la región.',
      author: 'Equipo de Soluciones',
    },
  ];
}
