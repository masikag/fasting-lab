export interface TemplateField {}
import { Metric } from './metric.model';

export interface TemplateField {
  id: number;
  metric: Metric;
  order: number;
  required: boolean;
}

// omogoča ista metrika v različnih predloga z drugačno konfiguracijo
