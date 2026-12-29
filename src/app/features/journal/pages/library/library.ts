import { Component } from '@angular/core';
import { MetricLibrary } from '../metric-library/metric-library';
import { TemplateOverview } from '../template-overview/template-overview';

@Component({
  imports: [MetricLibrary, TemplateOverview],
  selector: 'app-library',
  styleUrl: './library.css',
  templateUrl: './library.html',
})
export class Library {}
