import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  COMPANY,
  COPYRIGHT_LINE,
  OFFICES,
  PRODUCT_EMAILS,
  SOCIAL_LINKS,
} from '../../../../lib/constants/company';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
})
export class FooterComponent {
  protected readonly company = COMPANY;
  protected readonly offices = OFFICES;
  protected readonly emails = PRODUCT_EMAILS;
  protected readonly social = SOCIAL_LINKS;
  protected readonly year = new Date().getFullYear();
  protected readonly copyright = COPYRIGHT_LINE(this.year);
}
