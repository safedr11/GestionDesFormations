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
          <div class="logo-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
              <path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
          </div>
          <div class="logo-text">
            <span class="logo-title">Excellent Training</span>
            <span class="logo-sub">Centre de formation</span>
          </div>
        </div>

        <nav class="nav-links">
          <span class="nav-section-label">Principal</span>
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
            </svg>
          </span>
            <span>Dashboard</span>
          </a>
          <a routerLink="/formations" routerLinkActive="active" *ngIf="isSimpleUser">
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
          </span>
            <span>Formations</span>
          </a>
          <a routerLink="/participants" routerLinkActive="active" *ngIf="isSimpleUser">
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </span>
            <span>Participants</span>
          </a>
          <a routerLink="/formateurs" routerLinkActive="active" *ngIf="isSimpleUser">
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="8" r="4"/>
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
              <path d="M18 14l2 2 4-4" opacity="0.6"/>
            </svg>
          </span>
            <span>Formateurs</span>
          </a>
          <a routerLink="/statistiques" routerLinkActive="active" *ngIf="isResponsable">
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="20" x2="18" y2="10"/>
              <line x1="12" y1="20" x2="12" y2="4"/>
              <line x1="6" y1="20" x2="6" y2="14"/>
              <polyline points="2 20 22 20"/>
            </svg>
          </span>
            <span>Statistiques</span>
          </a>

          <span class="nav-section-label" *ngIf="isAdmin">Administration</span>
          <a routerLink="/domaines" routerLinkActive="active" *ngIf="isAdmin">
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </span>
            <span>Domaines</span>
          </a>
          <a routerLink="/structures" routerLinkActive="active" *ngIf="isAdmin">
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
            </svg>
          </span>
            <span>Structures</span>
          </a>
          <a routerLink="/profils" routerLinkActive="active" *ngIf="isAdmin">
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/>
            </svg>
          </span>
            <span>Profils</span>
          </a>
          <a routerLink="/utilisateurs" routerLinkActive="active" *ngIf="isAdmin">
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.07 4.93a10 10 0 0 1 1.41 14.14M4.93 19.07a10 10 0 0 1 1.41-14.14M12 2v2m0 16v2m10-10h-2M4 12H2"/>
            </svg>
          </span>
            <span>Utilisateurs</span>
          </a>
          <a routerLink="/employeurs" routerLinkActive="active" *ngIf="isAdmin">
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
            </svg>
          </span>
            <span>Employeurs</span>
          </a>
        </nav>

        <div class="sidebar-footer">
          <div class="user-info">
            <div class="user-avatar">{{ userInitial }}</div>
            <div class="user-details">
              <div class="user-name">{{ userName }}</div>
              <div class="user-role">{{ userRole }}</div>
            </div>
          </div>
          <button class="btn-logout" (click)="logout()" title="Déconnexion">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>
        </div>
      </aside>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');
    * { font-family: 'Sora', sans-serif; }

    .dashboard-container { display: flex; min-height: 100vh; }

    .sidebar {
      width: 240px; position: fixed; top: 0; left: 0; height: 100vh;
      background: white;
      border-right: 1px solid #e2e8f0;
      color: #1e293b; display: flex; flex-direction: column; z-index: 100;
    }

    .logo {
      display: flex; align-items: center; gap: 0.75rem;
      padding: 1.4rem 1.25rem;
      border-bottom: 1px solid #f1f5f9;
    }

    .logo-icon-wrap {
      width: 36px; height: 36px; border-radius: 10px;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
      box-shadow: 0 4px 14px rgba(5,150,105,0.25);
    }
    .logo-icon-wrap svg { width: 18px; height: 18px; }

    .logo-title { display: block; font-size: 0.95rem; font-weight: 700; color: #1e293b; letter-spacing: -0.02em; }
    .logo-sub { display: block; font-size: 0.68rem; color: #64748b; margin-top: 1px; }

    .nav-links { flex: 1; padding: 1rem 0.75rem; display: flex; flex-direction: column; gap: 0.15rem; overflow-y: auto; }

    .nav-section-label {
      font-size: 0.6rem; font-weight: 700; letter-spacing: 0.1em;
      text-transform: uppercase; color: #94a3b8;
      padding: 0.75rem 0.75rem 0.35rem; display: block;
    }

    .nav-links a {
      display: flex; align-items: center; gap: 0.7rem;
      padding: 0.62rem 0.85rem; border-radius: 10px;
      color: #64748b; text-decoration: none;
      font-size: 0.85rem; font-weight: 500;
      transition: all 0.18s; position: relative;
    }

    .nav-links a:hover { background: #f8fafc; color: #1e293b; }
    .nav-links a.active { background: #ecfdf5; color: #10b981; font-weight: 600; }
    .nav-links a.active::before {
      content: ''; position: absolute; left: 0; top: 50%; transform: translateY(-50%);
      width: 3px; height: 60%; background: #10b981; border-radius: 0 2px 2px 0;
    }

    .nav-icon { width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .nav-icon svg { width: 15px; height: 15px; }

    .sidebar-footer {
      padding: 1rem 1rem;
      border-top: 1px solid #f1f5f9;
      display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;
    }

    .user-info { display: flex; align-items: center; gap: 0.6rem; overflow: hidden; }

    .user-avatar {
      width: 32px; height: 32px; border-radius: 50%;
      background: linear-gradient(135deg, #10b981, #059669);
      display: flex; align-items: center; justify-content: center;
      font-weight: 700; font-size: 0.85rem; flex-shrink: 0; color: white;
    }

    .user-name { font-size: 0.82rem; font-weight: 600; color: #1e293b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .user-role { font-size: 0.68rem; color: #64748b; }

    .btn-logout {
      background: #f8fafc; border: 1px solid #e2e8f0;
      color: #64748b; width: 32px; height: 32px; border-radius: 8px;
      cursor: pointer; display: flex; align-items: center; justify-content: center;
      transition: all 0.2s; flex-shrink: 0;
    }
    .btn-logout svg { width: 14px; height: 14px; }
    .btn-logout:hover { background: #fef2f2; border-color: #fee2e2; color: #ef4444; }

    .main-content { margin-left: 240px; flex: 1; background: #f8fafc; min-height: 100vh; }

  `]
})
export class LayoutComponent implements OnInit {
  isAdmin = false;
  isResponsable = false;
  isSimpleUser = false;
  userName = '';
  userRole = '';
  userInitial = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    const user = this.authService.getCurrentUser();
    this.isAdmin = this.authService.isAdmin();
    this.isResponsable = this.authService.isResponsable();
    this.isSimpleUser = this.authService.isSimpleUser();
    this.userName = user?.login || '';
    this.userRole = user?.role || '';
    this.userInitial = this.userName.charAt(0).toUpperCase();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
