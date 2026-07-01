import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminSidebarComponent } from '../shared/layout/admin-sidebar/admin-sidebar';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterOutlet, AdminSidebarComponent],
  templateUrl: './admin.html',
})
export class Admin {}
