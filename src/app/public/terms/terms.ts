import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardComponent } from '../../shared/ui/card/card';

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [RouterLink, CardComponent],
  templateUrl: './terms.html',
})
export class Terms {}
