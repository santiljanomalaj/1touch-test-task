import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { PersonDetailComponent } from './components/person-detail/person-detail.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'person/:id', component: PersonDetailComponent },
  { path: '**', redirectTo: '' }
];
