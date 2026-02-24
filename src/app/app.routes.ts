import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { DemandeRvComponent } from './features/demande-rv/demande-rv.component';
import { FormDemandeComponent } from './features/demande-rv/form-demande/form-demande.component';
import { ListDemandeComponent } from './features/demande-rv/list-demande/list-demande.component';

export const routes: Routes = [
      { path: '', redirectTo: '/dash', pathMatch:'full' } ,
     {
        path:'dash',
        component: DashboardComponent
     },
    {
      path:'form-demande',
      component: FormDemandeComponent
    },
    {
      path:'list-demande',
      component: ListDemandeComponent
    },
];
