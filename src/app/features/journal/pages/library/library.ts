import { Component } from '@angular/core';
import { MetricLibrary } from '../metric-library/metric-library';

@Component({
  imports: [MetricLibrary],
  selector: 'app-library',
  styleUrl: './library.css',
  templateUrl: './library.html',
})
export class Library {}
