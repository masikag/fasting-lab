import { Component } from '@angular/core';
import { CustomMetric } from '../custom-metric/custom-metric';

@Component({
  imports: [CustomMetric],
  selector: 'app-metric-library',
  styleUrl: './metric-library.css',
  templateUrl: './metric-library.html',
})
export class MetricLibrary {}
