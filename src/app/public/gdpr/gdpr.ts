import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardComponent } from '../../shared/ui/card/card';
import {
  COMPANY,
  COPYRIGHT_LINE,
  LEGAL,
  OFFICES,
  PRODUCT_EMAILS,
} from '../../../lib/constants/company';

@Component({
  selector: 'app-gdpr',
  standalone: true,
  imports: [RouterLink, CardComponent],
  templateUrl: './gdpr.html',
})
export class Gdpr {
  protected readonly company = COMPANY;
  protected readonly legal = LEGAL;
  protected readonly offices = OFFICES;
  protected readonly emails = PRODUCT_EMAILS;
  protected readonly copyright = COPYRIGHT_LINE(new Date().getFullYear());
}
