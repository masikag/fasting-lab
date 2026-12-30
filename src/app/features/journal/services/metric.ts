import { Injectable } from '@angular/core';
import { Metric } from '../models/metric.model';
@Injectable({
  providedIn: 'root',
})

// getMetrics()
// getMetricById()
// getMetric()
// updateMetric()
// deleteMetric()
export class MetricService {
  private metrics: Metric[] = [];

  getMetrics(): Metric[] {
    return this.metrics;
  }

  getMetricById(id: number): Metric | undefined {
    return this.metrics.find((metric) => metric.id === id);
  }

  addMetric(metric: Metric): void {
    this.metrics.push(metric);
  }

  updateMetric(m: Metric): void {
    const met = this.metrics.find((metric) => metric.id === m.id); // find vrne referenco na objekt, zato se neposredno spremeni tudi objekt v this.metrics
    // aka ni potrebno vnašati in brisati

    if (met !== undefined) {
      met.name = m.name;
      met.description = m.description;
      met.unit = m.unit;
    }
  }

  deleteMetric(id: number): void {
    this.metrics = this.metrics.filter((m) => m.id !== id);
  }
}

// TODO: poslovna pravila, validacija, trajna hramba podatkov
