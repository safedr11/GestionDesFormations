import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { FormationService } from '../../services/formation.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="page-header">
        <div class="header-left">
          <h1>Dashboard</h1>
          <p>Bienvenue, <strong>{{ userName }}</strong> — Vue d'ensemble</p>
        </div>
        <div class="user-chip">
          <div class="user-avatar">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
          </div>
          <span>{{ userName }}</span>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon-box blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></div>
          <div class="stat-number">{{ stats?.totalFormations ?? 0 }}</div>
          <div class="stat-label">Formations</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon-box purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div>
          <div class="stat-number">{{ stats?.totalInscriptions ?? 0 }}</div>
          <div class="stat-label">Participants inscrits</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon-box green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg></div>
          <div class="stat-number">{{ countByEtat('EN_COURS') }}</div>
          <div class="stat-label">En cours</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon-box orange"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></div>
          <div class="stat-number">{{ countByEtat('PLANIFIEE') }}</div>
          <div class="stat-label">Planifiées</div>
        </div>
      </div>

      <div class="content-grid">
        <div class="card main-card">
          <div class="card-header">
            <div class="card-header-left">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              <h3>Formations Actives</h3>
            </div>
            <a routerLink="/formations" class="btn-link">Voir tout</a>
          </div>
          <table>
            <thead><tr><th>Formation</th><th>Budget</th><th>Participants</th><th>Statut</th></tr></thead>
            <tbody>
              <tr *ngFor="let f of filteredFormations.slice(0,5)">
                <td><div class="td-title">{{ f.titre }}</div><div class="td-sub">{{ f.domaine?.libelle }}</div></td>
                <td><strong>{{ f.budget | number:'1.0-0' }}</strong> <small>TND</small></td>
                <td>
                  <span class="badge badge-participants">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:12px;height:12px;margin-right:4px;vertical-align:middle;"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    {{ getParticipantCount(f.id) }}
                  </span>
                </td>
                <td><span class="badge" [class]="'badge-' + f.statut?.toLowerCase()">{{ f.statut }}</span></td>
              </tr>
              <tr *ngIf="filteredFormations.length === 0">
                <td colspan="4" class="empty">Aucune formation avec plus de 4 participants.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="side-cards">
          <div class="card">
            <div class="card-header">
              <div class="card-header-left">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83M22 12A10 10 0 0 0 12 2v10z"/></svg>
                <h3>Statuts des formations</h3>
              </div>
            </div>
            <div class="pie-wrap">
              <div class="pie-chart" [style.background]="getPieGradient()"></div>
              <div class="pie-legend">
                <div class="leg-item"><span class="dot d-plan"></span> Planifiée</div>
                <div class="leg-item"><span class="dot d-cour"></span> En cours</div>
                <div class="leg-item"><span class="dot d-term"></span> Terminée</div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div class="card-header-left">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>
                <h3>Top Domaines</h3>
              </div>
            </div>
            <div class="domain-list">
              <div class="domain-item" *ngFor="let d of domaineEntries.slice(0,4)">
                <div class="domain-info"><span>{{ d.key }}</span> <strong>{{ d.value }}</strong></div>
                <div class="domain-bar-wrapper"><div class="domain-bar" [style.width.%]="getPercent(d.value)"></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-wrapper { padding: 2rem; min-height: 100vh; background: #f8fafc; color: #1e293b; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    .header-left h1 { font-size: 1.5rem; font-weight: 700; color: #1e293b; margin: 0; }
    .header-left p { font-size: 0.85rem; color: #64748b; margin: 0.25rem 0 0; }
    .header-left p strong { color: #10b981; font-weight: 600; }

    .user-chip { display: flex; align-items: center; gap: 0.6rem; background: white; border: 1px solid #e2e8f0; border-radius: 999px; padding: 0.4rem 0.85rem 0.4rem 0.5rem; box-shadow: 0 2px 4px rgba(0,0,0,0.02); }
    .user-avatar { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, #10b981, #059669); display: flex; align-items: center; justify-content: center;      box-shadow: 0 4px 14px rgba(16,185,129,0.25); }
    .user-avatar svg { width: 16px; height: 16px; }
    .user-chip span { font-size: 0.85rem; color: #475569; font-weight: 600; }

    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-bottom: 2rem; }
    .stat-card { background: white; border-radius: 20px; padding: 1.5rem; border: 1px solid #e2e8f0; display: flex; flex-direction: column; gap: 0.75rem; box-shadow: 0 4px 12px rgba(0,0,0,0.03); transition: transform 0.2s; }
    .stat-card:hover { transform: translateY(-3px); }
    .stat-icon-box { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; }
    .stat-icon-box svg { width: 22px; height: 22px; }
    .stat-icon-box.blue { background: #ecfdf5; color: #10b981; }
    .stat-icon-box.purple { background: #f0fdf4; color: #059669; }
    .stat-icon-box.green { background: #ecfdf5; color: #10b981; }
    .stat-icon-box.orange { background: #fff7ed; color: #d97706; }
    .stat-number { font-size: 2rem; font-weight: 700; color: #1e293b; line-height: 1; letter-spacing: -0.02em; }
    .stat-label { font-size: 0.8rem; color: #94a3b8; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }

    .content-grid { display: grid; grid-template-columns: 1.6fr 1fr; gap: 1.5rem; }
    .card { background: white; border-radius: 20px; padding: 1.5rem; border: 1px solid #e2e8f0; box-shadow: 0 4px 12px rgba(0,0,0,0.03); }
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .card-header-left { display: flex; align-items: center; gap: 0.75rem; }
    .card-header-left svg { width: 18px; height: 18px; color: #10b981; }
    .card-header-left h3 { font-size: 1rem; font-weight: 700; color: #1e293b; margin: 0; }

    .btn-link { font-size: 0.8rem; color: #10b981; text-decoration: none; font-weight: 600; display: flex; align-items: center; gap: 0.4rem; padding: 0.5rem 0.8rem; border-radius: 8px; background: #ecfdf5; transition: all 0.2s; }
    .btn-link:hover { background: #d1fae5; }
    .btn-link svg { width: 14px; height: 14px; }

    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; font-size: 0.7rem; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.08em; padding: 0.75rem; border-bottom: 1px solid #f1f5f9; }
    td { padding: 1rem 0.75rem; font-size: 0.88rem; color: #475569; border-bottom: 1px solid #f8fafc; }
    td strong { color: #1e293b; font-weight: 600; }

    .badge { padding: 0.25rem 0.75rem; border-radius: 999px; font-size: 0.72rem; font-weight: 600; }
    .badge-planifiee { background: #fffbeb; color: #d97706; }
    .badge-en_cours { background: #f0fdf4; color: #059669; }
    .badge-terminee { background: #ecfdf5; color: #10b981; }
    .badge-annulee { background: #fff1f2; color: #ef4444; }

    .pie-wrap { display: flex; align-items: center; justify-content: center; gap: 1.5rem; padding: 1rem 0; }
    .pie-chart { width: 100px; height: 100px; border-radius: 50%; border: 3px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
    .pie-legend { display: flex; flex-direction: column; gap: 0.5rem; }
    .leg-item { display: flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; color: #64748b; font-weight: 500; }
    .dot { width: 8px; height: 8px; border-radius: 50%; }
    .d-plan { background: #d97706; } .d-cour { background: #059669; } .d-term { background: #10b981; }

    .domain-list { display: flex; flex-direction: column; gap: 1rem; }
    .domain-item { display: flex; flex-direction: column; gap: 0.4rem; }
    .domain-info { display: flex; justify-content: space-between; font-size: 0.78rem; color: #64748b; }
    .domain-info strong { color: #10b981; }
    .domain-bar-wrapper { height: 6px; background: #f1f5f9; border-radius: 3px; overflow: hidden; }
    .domain-bar { height: 100%; background: linear-gradient(90deg, #10b981, #059669); border-radius: 3px; transition: width 0.8s ease; }

    .td-title { font-weight: 600; color: #1e293b; font-size: 0.88rem; }
    .td-sub { font-size: 0.7rem; color: #94a3b8; margin-top: 2px; }
    .badge-participants { background: #f1f5f9; color: #475569; display: inline-flex; align-items: center; }
  `]
})
export class DashboardComponent implements OnInit {
  stats: any = null;
  formations: any[] = [];
  inscriptions: any[] = [];
  domaineStats: any = {};
  domaineEntries: { key: string; value: number }[] = [];
  etatStats: any = {};
  userName = '';

  constructor(
      private formationService: FormationService,
      private http: HttpClient,
      private authService: AuthService
  ) {}

  ngOnInit() {
    this.userName = this.authService.getCurrentUser()?.login || '';
    this.http.get<any>('http://localhost:8080/api/statistiques/global').subscribe({ next: d => this.stats = d, error: () => {} });
    this.http.get<any>('http://localhost:8080/api/statistiques/domaine').subscribe({
      next: d => {
        this.domaineStats = d;
        this.domaineEntries = d ? Object.entries(d).map(([key, value]) => ({ key, value: value as number })) : [];
      },
      error: () => {}
    });
    this.http.get<any>('http://localhost:8080/api/statistiques/etat').subscribe({ next: d => this.etatStats = d, error: () => {} });
    this.formationService.getAll().subscribe({ next: d => this.formations = d, error: () => {} });
    this.http.get<any[]>('http://localhost:8080/api/inscriptions').subscribe({ next: d => this.inscriptions = d, error: () => {} });
  }

  getParticipantCount(formationId: number): number {
    return this.inscriptions.filter(i => i.formation?.id === formationId).length;
  }

  get filteredFormations(): any[] {
    return this.formations.filter(f => this.getParticipantCount(f.id) >= 4);
  }

  countByEtat(etat: string): number { return this.etatStats[etat] ?? 0; }

  getPieGradient(): string {
    const total = Object.values(this.etatStats).reduce((a:any, b:any) => a + b, 0) as number;
    if (!total) return '#f1f5f9';
    let current = 0;
    const colors: any = { 'PLANIFIEE': '#d97706', 'EN_COURS': '#059669', 'TERMINEE': '#10b981', 'ANNULEE': '#ef4444' };
    const segments = Object.entries(this.etatStats).map(([key, val]) => {
      const p = ((val as number) / total) * 100;
      const start = current; current += p;
      return `${colors[key] || '#ccc'} ${start}% ${current}%`;
    });
    return `conic-gradient(${segments.join(', ')})`;
  }

  getPercent(val: number): number {
    const vals = Object.values(this.domaineStats) as number[];
    const max = vals.length ? Math.max(...vals) : 1;
    return max ? (val / max) * 100 : 0;
  }
}
