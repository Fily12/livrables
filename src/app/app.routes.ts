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
import { ListRvComponent } from './features/rv/list-rv/list-rv.component';
import { DetailRvComponent } from './features/rv/detail-rv/detail-rv.component';
import { DossierMedicalComponent } from './features/dossier-medical/dossier-medical.component';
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
      { path: '',              redirectTo: 'dash', pathMatch: 'full' },
      { path: 'dash',          component: DashboardComponent },
      { path: 'form-demande',  component: FormDemandeComponent },
      { path: 'list-demande',  component: ListDemandeComponent },
      { path: 'patient',       component: PatientComponent },
      { path: 'create-patient',component: CreatePatientComponent },
      { path: 'mes-rv',        component: ListRvComponent },
      { path: 'rv/:id',        component: DetailRvComponent },
      { path: 'dossier-medical', component: DossierMedicalComponent }
    ]
  },

  { path: '**', redirectTo: '/private/dash' }
];
