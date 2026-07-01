import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardComponent } from '../../shared/ui/card/card';
import {
  BUSINESS_LINES,
  COMPANY,
  COPYRIGHT_LINE,
  CORPORATE_SERVICES,
  CYCLOPS_SOLUTIONS,
  INDUSTRIES,
  OFFICES,
  PRODUCT_EMAILS,
} from '../../../lib/constants/company';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CardComponent, RouterLink],
  templateUrl: './about.html',
})
export class About {
  protected readonly company = COMPANY;
  protected readonly businessLines = BUSINESS_LINES;
  protected readonly corporateServices = CORPORATE_SERVICES;
  protected readonly industries = INDUSTRIES;
  protected readonly cyclopsSolutions = CYCLOPS_SOLUTIONS;
  protected readonly offices = OFFICES;
  protected readonly emails = PRODUCT_EMAILS;
  protected readonly copyright = COPYRIGHT_LINE(new Date().getFullYear());
}
