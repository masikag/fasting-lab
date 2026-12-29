import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CustomMetric } from '../custom-metric/custom-metric';

@Component({
  imports: [CustomMetric, RouterLink],
  selector: 'app-metric-library',
  styleUrl: './metric-library.css',
  templateUrl: './metric-library.html',
})
export class MetricLibrary {}
