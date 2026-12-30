import { FastPreparation } from './fast-preparation.model';
import { FastReflection } from './fast-reflection.model';
import { JournalTemplate } from '../../journal/models/journal-template.model';

export interface FastSession {
  id: number;
  userId: number;
  templateId: number;
  templateSnapshot: JournalTemplate;

  status: 'active' | 'completed';

  startedAt: string;
  plannedEndAt?: string;
  endedAt: string | null;

  preparation: FastPreparation;
  reflection?: FastReflection;

  createdAt: string;
  updatedAt: string;
}
