import { Routes } from '@angular/router';
import { PatientListComponent } from './components/patient-list/patient-list.component';
import { PieComponent } from './components/pie/pie.component';

export const routes: Routes = [
    { path: '', redirectTo: 'patients', pathMatch: 'full' },
    { path: 'patients', component: PatientListComponent },
    { path: 'pie', component: PieComponent },
    { path: '**', redirectTo: 'patients' },

];
