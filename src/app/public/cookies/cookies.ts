import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardComponent } from '../../shared/ui/card/card';

@Component({
  selector: 'app-cookies',
  standalone: true,
  imports: [RouterLink, CardComponent],
  templateUrl: './cookies.html',
})
export class Cookies {}
