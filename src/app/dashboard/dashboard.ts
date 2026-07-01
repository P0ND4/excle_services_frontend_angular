import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardSidebarComponent } from '../shared/layout/dashboard-sidebar/dashboard-sidebar';
import { AuthStateService } from '../../lib/services/auth-state.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterOutlet, DashboardSidebarComponent],
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit, OnDestroy {
  private readonly authState = inject(AuthStateService);
  private readonly onVisibilityChange = (): void => {
    if (document.visibilityState === 'visible') {
      void this.authState.refreshUser();
    }
  };

  ngOnInit(): void {
    void this.authState.refreshUser();
    document.addEventListener('visibilitychange', this.onVisibilityChange);
  }

  ngOnDestroy(): void {
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
  }
}
