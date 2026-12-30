import { MetricValue } from './metric-value.model';

export interface JournalEntry {
  id: number;
  fastSessionId: number;
  recordedAt: string;
  values: MetricValue[];
  createdAt: string;
  updatedAt: string;
}

// Vsaka seja lahko vsebuje več dnevniških vnosov, vsak vnos pa več vrednosti metrik.
