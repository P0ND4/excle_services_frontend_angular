import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardComponent } from '../../shared/ui/card/card';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [RouterLink, CardComponent],
  templateUrl: './privacy.html',
})
export class Privacy {}
