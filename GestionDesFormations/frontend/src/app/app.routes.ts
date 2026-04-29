import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { FormationsComponent } from './components/formations/formations.component';
import { ParticipantsComponent } from './components/participants/participants.component';
import { FormateursComponent } from './components/formateurs/formateurs.component';
import { DomainesComponent } from './components/domaines/domaines.component';
import { StructuresComponent } from './components/structures/structures.component';
import { ProfilsComponent } from './components/profils/profils.component';
import { UtilisateursComponent } from './components/utilisateurs/utilisateurs.component';
import { StatistiquesComponent } from './components/statistiques/statistiques.component';
import { LoginComponent } from './components/login/login.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'formations', component: FormationsComponent, canActivate: [AuthGuard] },
  { path: 'participants', component: ParticipantsComponent, canActivate: [AuthGuard] },
  { path: 'formateurs', component: FormateursComponent, canActivate: [AuthGuard] },
  { path: 'domaines', component: DomainesComponent, canActivate: [AuthGuard] },
  { path: 'structures', component: StructuresComponent, canActivate: [AuthGuard] },
  { path: 'profils', component: ProfilsComponent, canActivate: [AuthGuard] },
  { path: 'utilisateurs', component: UtilisateursComponent, canActivate: [AuthGuard] },
  { path: 'statistiques', component: StatistiquesComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
