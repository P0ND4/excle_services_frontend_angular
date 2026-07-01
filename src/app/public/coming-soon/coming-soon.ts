import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../../shared/ui/button/button';

@Component({
  selector: 'app-coming-soon',
  standalone: true,
  imports: [RouterLink, ButtonComponent],
  templateUrl: './coming-soon.html',
})
export class ComingSoon {}
