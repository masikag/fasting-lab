import { Routes } from '@angular/router';

// Layouts
import { MainLayout } from './core/layout/main-layout/main-layout';
import { AuthLayout } from './core/layout/auth-layout/auth-layout';

// Authentication
import { Login } from './features/auth/pages/login/login';
import { Registration } from './features/auth/pages/registration/registration';

// Dashboard
import { Dashboard } from './features/dashboard/dashboard';

// Fasting
import { NewFast } from './features/fasting/pages/new-fast/new-fast';
import { ActiveFast } from './features/fasting/pages/active-fast/active-fast';
import { NewEntry } from './features/fasting/pages/new-entry/new-entry';
import { EditEntry } from './features/fasting/pages/edit-entry/edit-entry';
import { EndFast } from './features/fasting/pages/end-fast/end-fast';
import { FastSummary } from './features/fasting/pages/fast-summary/fast-summary';

// Journal
import { JournalBuilder } from './features/journal/pages/journal-builder/journal-builder';
import { MetricLibrary } from './features/journal/pages/metric-library/metric-library';
import { CustomMetric } from './features/journal/pages/custom-metric/custom-metric';

// Templates
import { TemplatesOverview } from './features/templates/pages/templates-overview/templates-overview';
import { TemplateNew } from './features/templates/pages/template-new/template-new';
import { TemplateEdit } from './features/templates/pages/template-edit/template-edit';

// Other
import { History } from './features/history/history';
import { Analytics } from './features/analytics/analytics';
import { Settings } from './features/settings/settings';

export const routes: Routes = [
  // Authentication layout
  {
    path: '',
    component: AuthLayout,
    children: [
      { path: 'login', component: Login },
      { path: 'registration', component: Registration },
    ],
  },

  // Main application layout
  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'dashboard', component: Dashboard },

      // Fasting
      { path: 'fast/new', component: NewFast },
      { path: 'fast/active', component: ActiveFast },
      { path: 'fast/entry/new', component: NewEntry },
      { path: 'fast/entry/edit', component: EditEntry },
      { path: 'fast/end', component: EndFast },
      { path: 'fast/summary', component: FastSummary },

      // Journal
      { path: 'journal/builder', component: JournalBuilder },
      { path: 'journal/metrics', component: MetricLibrary },
      { path: 'journal/metrics/new', component: CustomMetric },

      // Templates
      { path: 'templates', component: TemplatesOverview },
      { path: 'templates/new', component: TemplateNew },
      { path: 'templates/edit', component: TemplateEdit },

      // Other
      { path: 'history', component: History },
      { path: 'analytics', component: Analytics },
      { path: 'settings', component: Settings },
    ],
  },

  // Redirects
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
];
