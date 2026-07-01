import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { MonitoringHubService } from '../../../../lib/services/monitoring-hub.service';
import { MetricCardComponent } from '../metric-card/metric-card';
import { GatewayHealthBarComponent } from '../gateway-health-bar/gateway-health-bar';
import { RealtimeIndicatorComponent } from '../realtime-indicator/realtime-indicator';
import { ConsumptionFeedComponent } from '../consumption-feed/consumption-feed';
import { ActiveUsersListComponent } from '../active-users-list/active-users-list';
import { AllUsersPanelComponent } from '../all-users-panel/all-users-panel';
import { RpsChartComponent } from '../../charts/rps-chart/rps-chart';
import { TopConsumersChartComponent } from '../../charts/top-consumers-chart/top-consumers-chart';

@Component({
  selector: 'app-consumption-dashboard',
  standalone: true,
  imports: [
    MetricCardComponent,
    GatewayHealthBarComponent,
    RealtimeIndicatorComponent,
    ConsumptionFeedComponent,
    ActiveUsersListComponent,
    AllUsersPanelComponent,
    RpsChartComponent,
    TopConsumersChartComponent,
  ],
  templateUrl: './consumption-dashboard.html',
})
export class ConsumptionDashboardComponent implements OnInit, OnDestroy {
  readonly hub = inject(MonitoringHubService);
  readonly showAllUsers = signal(false);

  async ngOnInit(): Promise<void> {
    await this.hub.start();
  }

  async ngOnDestroy(): Promise<void> {
    await this.hub.stop();
  }
}
