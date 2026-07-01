import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY } from '../../../../lib/constants/company';

@Component({
  selector: 'app-cta-section',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cta-section.html',
})
export class CtaSectionComponent {
  protected readonly company = COMPANY;
  protected readonly bullets = [
    'Respaldado por ExCle en Venezuela',
    '$50 de crédito para empezar',
    'Sede en Caracas, Venezuela',
  ];
}
