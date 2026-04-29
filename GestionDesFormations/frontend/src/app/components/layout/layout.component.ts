import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule],
  template: `
    <div class="dashboard-container">
      <aside class="sidebar">
        <div class="logo">
          <span class="logo-icon">🎓</span>
          <h2>ExcTraining</h2>
        </div>
        <nav class="nav-links">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">
            <i>🏠</i><span>Dashboard</span>
          </a>
          <a routerLink="/formations" routerLinkActive="active">
            <i>📚</i><span>Formations</span>
          </a>
          <a routerLink="/participants" routerLinkActive="active">
            <i>👥</i><span>Participants</span>
          </a>
          <a routerLink="/formateurs" routerLinkActive="active">
            <i>🧑‍🏫</i><span>Formateurs</span>
          </a>
          <a routerLink="/statistiques" routerLinkActive="active" *ngIf="isResponsable">
            <i>📊</i><span>Statistiques</span>
          </a>
          <div class="nav-divider" *ngIf="isAdmin"></div>
          <a routerLink="/domaines" routerLinkActive="active" *ngIf="isAdmin">
            <i>🏷️</i><span>Domaines</span>
          </a>
          <a routerLink="/structures" routerLinkActive="active" *ngIf="isAdmin">
            <i>🏢</i><span>Structures</span>
          </a>
          <a routerLink="/profils" routerLinkActive="active" *ngIf="isAdmin">
            <i>🎖️</i><span>Profils</span>
          </a>
          <a routerLink="/utilisateurs" routerLinkActive="active" *ngIf="isAdmin">
            <i>⚙️</i><span>Utilisateurs</span>
          </a>
        </nav>
        <div class="sidebar-footer">
          <div class="user-info">
            <div class="user-avatar">{{ userInitial }}</div>
            <div>
              <div class="user-name">{{ userName }}</div>
              <div class="user-role">{{ userRole }}</div>
            </div>
          </div>
          <button class="btn-logout" (click)="logout()" title="Déconnexion">⏻</button>
        </div>
      </aside>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .dashboard-container { display: flex; min-height: 100vh; }
    .sidebar { width: 230px; position: fixed; top: 0; left: 0; height: 100vh; background: linear-gradient(180deg, #1e1b4b 0%, #312e81 100%); color: white; display: flex; flex-direction: column; z-index: 100; }
    .logo { display: flex; align-items: center; gap: 0.75rem; padding: 1.5rem 1.25rem; border-bottom: 1px solid rgba(255,255,255,0.1); }
    .logo-icon { font-size: 1.8rem; }
    .logo h2 { margin: 0; font-size: 1.1rem; font-weight: 700; color: #a5b4fc; }
    .nav-links { flex: 1; padding: 1rem 0.75rem; display: flex; flex-direction: column; gap: 0.25rem; overflow-y: auto; }
    .nav-links a { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; border-radius: 10px; color: rgba(255,255,255,0.7); text-decoration: none; font-size: 0.9rem; font-weight: 500; transition: all 0.2s; }
    .nav-links a:hover { background: rgba(255,255,255,0.1); color: white; }
    .nav-links a.active { background: rgba(165,180,252,0.2); color: #a5b4fc; font-weight: 600; }
    .nav-links i { font-style: normal; font-size: 1.1rem; width: 20px; text-align: center; }
    .nav-divider { height: 1px; background: rgba(255,255,255,0.1); margin: 0.5rem 0; }
    .sidebar-footer { padding: 1rem; border-top: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
    .user-info { display: flex; align-items: center; gap: 0.6rem; overflow: hidden; }
    .user-avatar { width: 34px; height: 34px; border-radius: 50%; background: #4f46e5; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.9rem; flex-shrink: 0; }
    .user-name { font-size: 0.85rem; font-weight: 600; color: white; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .user-role { font-size: 0.72rem; color: #a5b4fc; }
    .btn-logout { background: rgba(255,255,255,0.1); border: none; color: white; width: 32px; height: 32px; border-radius: 8px; cursor: pointer; font-size: 1rem; transition: background 0.2s; flex-shrink: 0; }
    .btn-logout:hover { background: rgba(239,68,68,0.4); }
    .main-content { margin-left: 230px; flex: 1; background: #f1f5f9; min-height: 100vh; }
  `]
})
export class LayoutComponent implements OnInit {
  isAdmin = false;
  isResponsable = false;
  userName = 'Utilisateur';
  userRole = 'Invité';
  userInitial = 'U';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.loadUserInfo();
  }

  loadUserInfo() {
    // Récupérer les informations depuis localStorage ou authService
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        this.userName = user.login || user.username || user.name || 'Utilisateur';
        this.userRole = user.role || 'Utilisateur';
        this.userInitial = this.userName.charAt(0).toUpperCase();
      } catch(e) {
        console.error('Erreur parsing user', e);
      }
    }

    // Vérifier les rôles
    this.isAdmin = this.authService.isAdmin();
    this.isResponsable = this.authService.isResponsable();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
