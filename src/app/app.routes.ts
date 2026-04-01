import { Routes } from '@angular/router';
import { PublicComponent } from './features/public/public.component';
import { PrivateComponent } from './features/private/private.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { FormDemandeComponent } from './features/demande-rv/form-demande/form-demande.component';
import { ListDemandeComponent } from './features/demande-rv/list-demande/list-demande.component';
import { PatientComponent } from './features/patient/patient.component';
import { CreatePatientComponent } from './features/patient/create-patient/create-patient.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  // Public routes
  {
    path: '',
    component: PublicComponent,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent }
    ]
  },

  // Private routes
  {
    path: 'private',
    component: PrivateComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dash', pathMatch: 'full' },
      { path: 'dash', component: DashboardComponent },
      { path: 'form-demande', component: FormDemandeComponent },
      { path: 'list-demande', component: ListDemandeComponent },
      { path: 'patient', component: PatientComponent },
      { path: 'create-patient', component: CreatePatientComponent }
    ]
  },

  { path: '**', redirectTo: '/private/dash' }
];
