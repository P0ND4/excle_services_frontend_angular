import { Component } from '@angular/core';
import { ConsumptionDashboardComponent } from '../../shared/monitoring/consumption-dashboard/consumption-dashboard';
import { ServicePerfSectionComponent } from '../../shared/monitoring/service-perf-section/service-perf-section';
import { MicroservicePanelComponent } from '../../shared/monitoring/microservice-panel/microservice-panel';

@Component({
  selector: 'app-monitoring',
  standalone: true,
  imports: [ConsumptionDashboardComponent, ServicePerfSectionComponent, MicroservicePanelComponent],
  templateUrl: './monitoring.html',
  styleUrl: './monitoring.css',
})
export class Monitoring {}
