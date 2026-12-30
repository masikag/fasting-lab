import { TemplateField } from './template-field.model';

export interface JournalTemplate {
  id: number;
  userId: number;
  name: string;
  description?: string;
  fields: TemplateField[];
  createdAt: string;
  updatedAt: string;
}

// Števila metrik ni treba shranjevati, saj ga pridobiš z fields.length
