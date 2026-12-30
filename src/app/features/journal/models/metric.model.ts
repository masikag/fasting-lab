export type MetricType =
  'text' | 'textarea' | 'number' | 'boolean' | 'rating' | 'select' | 'datetime';

export interface Metric {
  id: number;
  userId: number | null;
  name: string;
  description?: string;
  category: string;
  dataType: MetricType;
  source: 'system' | 'custom';
  unit?: string;
  options?: string[];
  min?: number;
  max?: number;
}
