import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DocsSidebarComponent } from '../../shared/docs/docs-sidebar/docs-sidebar';

@Component({
  selector: 'app-docs',
  standalone: true,
  imports: [RouterOutlet, DocsSidebarComponent],
  templateUrl: './docs.html',
})
export class Docs {}
