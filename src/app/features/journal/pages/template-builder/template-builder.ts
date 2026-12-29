import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CustomMetric } from '../custom-metric/custom-metric';

@Component({
  selector: 'app-template-builder',
  imports: [CustomMetric, RouterLink],
  templateUrl: './template-builder.html',
  styleUrls: ['./template-builder.css', './template-builder-selected.css', './template-builder-fields.css'],
})
export class TemplateBuilder {}
