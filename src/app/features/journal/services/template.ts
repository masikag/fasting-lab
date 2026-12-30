import { Injectable } from '@angular/core';
import { JournalTemplate } from '../models/journal-template.model';

@Injectable({
  providedIn: 'root',
})

// getTemplates()
// getTemplateById()
// addTemplate()
// updateTemplate()
// deleteTemplate()
export class Template {
  private templates: JournalTemplate[] = [];

  getTemplates(): JournalTemplate[] {
    return this.templates;
  }

  getTemplateById(id: number): JournalTemplate | undefined {
    return this.templates.find((template) => template.id === id);
  }

  addTemplate(template: JournalTemplate): void {
    this.templates.push(template);
  }

  updateTemplate(id: number): void {
    const temp: JournalTemplate = this.templates.find((t) => t.id === id);
  }
}
