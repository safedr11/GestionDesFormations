import { Routes } from '@angular/router';
import { authGuard, adminGuard, responsableGuard, simpleUserGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./components/layout/layout.component').then(m => m.LayoutComponent),
    children: [
      { path: '', loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'formations',    loadComponent: () => import('./components/formations/formations.component').then(m => m.FormationsComponent), canActivate: [simpleUserGuard] },
      { path: 'participants',  loadComponent: () => import('./components/participants/participants.component').then(m => m.ParticipantsComponent), canActivate: [simpleUserGuard] },
      { path: 'formateurs',   loadComponent: () => import('./components/formateurs/formateurs.component').then(m => m.FormateursComponent), canActivate: [simpleUserGuard] },
      { path: 'statistiques', loadComponent: () => import('./components/statistiques/statistiques.component').then(m => m.StatistiquesComponent), canActivate: [responsableGuard] },
      { path: 'domaines',     loadComponent: () => import('./components/domaines/domaines.component').then(m => m.DomainesComponent), canActivate: [adminGuard] },
      { path: 'structures',   loadComponent: () => import('./components/structures/structures.component').then(m => m.StructuresComponent), canActivate: [adminGuard] },
      { path: 'profils',      loadComponent: () => import('./components/profils/profils.component').then(m => m.ProfilsComponent), canActivate: [adminGuard] },
      { path: 'utilisateurs', loadComponent: () => import('./components/utilisateurs/utilisateurs.component').then(m => m.UtilisateursComponent), canActivate: [adminGuard] },
      { path: 'employeurs',   loadComponent: () => import('./components/employeurs/employeurs.component').then(m => m.EmployeursComponent), canActivate: [adminGuard] },
    ]
  },
  { path: '**', redirectTo: '' }
];
