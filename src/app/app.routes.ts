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
import { EntryForm } from './features/fasting/pages/entry-form/entry-form';
import { EntriesOverview } from './features/fasting/pages/entries-overview/entries-overview';
import { EndFast } from './features/fasting/pages/end-fast/end-fast';
import { FastSummary } from './features/fasting/pages/fast-summary/fast-summary';

// Journal
import { Library } from './features/journal/pages/library/library';
import { TemplateBuilder } from './features/journal/pages/template-builder/template-builder';
import { MetricLibrary } from './features/journal/pages/metric-library/metric-library';
import { CustomMetric } from './features/journal/pages/custom-metric/custom-metric';
import { TemplateOverview } from './features/journal/pages/template-overview/template-overview';

// Other
import { History } from './features/history/history';
import { Settings } from './features/settings/pages/settings/settings';

export const routes: Routes = [
  // Default route
  { path: '', redirectTo: 'login', pathMatch: 'full' },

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
      // Dashboard
      { path: 'dashboard', component: Dashboard },

      // Fasting
      { path: 'fast/new', component: NewFast },
      { path: 'fast/active', component: ActiveFast },
      { path: 'fast/entries-overview', component: EntriesOverview },
      { path: 'fast/entry/new', component: EntryForm, data: { mode: 'new' } },
      { path: 'fast/entry/edit/:id', component: EntryForm, data: { mode: 'edit' } },
      { path: 'fast/end', component: EndFast },
      { path: 'fast/summary/:id', component: FastSummary },

      // Library and Journal
      { path: 'library', component: Library },
      { path: 'journal/metrics', component: MetricLibrary },
      { path: 'journal/metrics/new', component: CustomMetric },
      { path: 'journal/builder', component: TemplateBuilder, data: { mode: 'fast' } },

      // Templates
      { path: 'templates', component: TemplateOverview },
      { path: 'templates/new', component: TemplateBuilder, data: { mode: 'new' } },
      { path: 'templates/edit/:id', component: TemplateBuilder, data: { mode: 'edit' } },

      // Other
      { path: 'history', component: History },
      { path: 'settings', component: Settings },
    ],
  },

  // Fallback route
  { path: '**', redirectTo: 'login' },
];
