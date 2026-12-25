import { Component } from '@angular/core';
import { CustomMetric } from '../custom-metric/custom-metric';

@Component({
  selector: 'app-template-builder',
  imports: [CustomMetric],
  templateUrl: './template-builder.html',
  styleUrls: ['./template-builder.css', './template-builder-selected.css', './template-builder-fields.css'],
})
export class TemplateBuilder {}
