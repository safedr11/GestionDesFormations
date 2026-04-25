import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormationService } from '../../services/formation.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="page-wrapper">
    <div class="page-header">
      <div>
        <h1>Tableau de bord</h1>
        <p>Bienvenue, <strong>{{ userName }}</strong> — Vue d'ensemble du centre de formation</p>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card blue">
        <div class="stat-icon">📚</div>
        <div class="stat-info">
          <div class="stat-number">{{ stats?.totalFormations ?? '...' }}</div>
          <div class="stat-label">Total Formations</div>
        </div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon">📝</div>
        <div class="stat-info">
          <div class="stat-number">{{ stats?.totalInscriptions ?? '...' }}</div>
          <div class="stat-label">Inscriptions</div>
        </div>
      </div>
      <div class="stat-card green">
        <div class="stat-icon">✅</div>
        <div class="stat-info">
          <div class="stat-number">{{ countByEtat('EN_COURS') }}</div>
          <div class="stat-label">En cours</div>
        </div>
      </div>
      <div class="stat-card orange">
        <div class="stat-icon">📅</div>
        <div class="stat-info">
          <div class="stat-number">{{ countByEtat('PLANIFIEE') }}</div>
          <div class="stat-label">Planifiées</div>
        </div>
      </div>
    </div>

    <div class="content-grid">
      <div class="card">
        <div class="card-header">
          <h3>🗂️ Formations récentes</h3>
          <a routerLink="/formations" class="btn-link">Voir tout →</a>
        </div>
        <table>
          <thead><tr><th>Titre</th><th>Domaine</th><th>Budget</th><th>Statut</th></tr></thead>
          <tbody>
            <tr *ngFor="let f of formations.slice(0,5)">
              <td><strong>{{ f.titre }}</strong></td>
              <td>{{ f.domaine?.libelle ?? '-' }}</td>
              <td>{{ f.budget | number:'1.0-0' }} TND</td>
              <td><span class="badge" [class]="'badge-' + (f.statut?.toLowerCase())">{{ f.statut }}</span></td>
            </tr>
            <tr *ngIf="formations.length === 0"><td colspan="4" class="empty">Aucune formation trouvée</td></tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <div class="card-header"><h3>📊 Formations par domaine</h3></div>
        <div class="domain-list">
          <div class="domain-item" *ngFor="let d of domaineEntries">
            <span class="domain-name">{{ d.key }}</span>
            <div class="domain-bar-wrapper">
              <div class="domain-bar" [style.width.%]="getPercent(d.value)"></div>
            </div>
            <span class="domain-count">{{ d.value }}</span>
          </div>
          <div *ngIf="domaineEntries.length === 0" class="empty">Aucune donnée</div>
        </div>
      </div>
    </div>
  </div>
  `,
  styles: [`
    .page-wrapper { padding: 2rem; }
    .page-header { margin-bottom: 2rem; }
    .page-header h1 { margin: 0; font-size: 1.8rem; color: #1e293b; }
    .page-header p { margin: 0.25rem 0 0; color: #64748b; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; margin-bottom: 2rem; }
    .stat-card { background: white; border-radius: 16px; padding: 1.5rem; display: flex; align-items: center; gap: 1rem; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    .stat-icon { font-size: 2rem; }
    .stat-number { font-size: 2rem; font-weight: 700; line-height: 1; }
    .stat-label { font-size: 0.85rem; color: #64748b; margin-top: 0.25rem; }
    .stat-card.blue .stat-number { color: #4f46e5; }
    .stat-card.purple .stat-number { color: #7c3aed; }
    .stat-card.green .stat-number { color: #059669; }
    .stat-card.orange .stat-number { color: #d97706; }
    .content-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 1.5rem; }
    .card { background: white; border-radius: 16px; padding: 1.5rem; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
    .card-header h3 { margin: 0; font-size: 1rem; color: #1e293b; }
    .btn-link { font-size: 0.85rem; color: #4f46e5; text-decoration: none; font-weight: 500; }
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; font-size: 0.8rem; color: #94a3b8; text-transform: uppercase; padding: 0.5rem 0.75rem; border-bottom: 2px solid #f1f5f9; }
    td { padding: 0.75rem; font-size: 0.9rem; color: #334155; border-bottom: 1px solid #f8fafc; }
    .empty { text-align: center; color: #94a3b8; padding: 2rem !important; }
    .badge { padding: 0.25rem 0.7rem; border-radius: 20px; font-size: 0.78rem; font-weight: 600; }
    .badge-planifiee { background: #fef3c7; color: #92400e; }
    .badge-en_cours { background: #dbeafe; color: #1e40af; }
    .badge-terminee { background: #d1fae5; color: #065f46; }
    .badge-annulee { background: #fee2e2; color: #991b1b; }
    .domain-list { display: flex; flex-direction: column; gap: 0.75rem; }
    .domain-item { display: flex; align-items: center; gap: 0.75rem; }
    .domain-name { width: 110px; font-size: 0.85rem; color: #334155; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .domain-bar-wrapper { flex: 1; height: 8px; background: #f1f5f9; border-radius: 4px; overflow: hidden; }
    .domain-bar { height: 100%; background: linear-gradient(90deg, #4f46e5, #7c3aed); border-radius: 4px; transition: width 0.5s; }
    .domain-count { font-size: 0.85rem; font-weight: 700; color: #4f46e5; width: 20px; text-align: right; }
  `]
})
export class DashboardComponent implements OnInit {
  stats: any = null;
  formations: any[] = [];
  domaineStats: any = {};
  domaineEntries: {key: string; value: number}[] = [];
  etatStats: any = {};
  userName = '';

  constructor(private formationService: FormationService, private http: HttpClient, private authService: AuthService) {}

  ngOnInit() {
    this.userName = this.authService.getCurrentUser()?.login || '';
    this.http.get<any>('http://localhost:8080/api/statistiques/global').subscribe({ next: d => this.stats = d, error: () => {} });
    this.http.get<any>('http://localhost:8080/api/statistiques/domaine').subscribe({ next: d => { this.domaineStats = d; this.domaineEntries = d ? Object.entries(d).map(([key, value]) => ({ key, value: value as number })) : []; }, error: () => {} });
    this.http.get<any>('http://localhost:8080/api/statistiques/etat').subscribe({ next: d => this.etatStats = d, error: () => {} });
    this.formationService.getAll().subscribe({ next: d => this.formations = d, error: () => {} });
  }

  countByEtat(etat: string): number {
    return this.etatStats[etat] ?? 0;
  }

  getPercent(val: number): number {
    const vals = Object.values(this.domaineStats) as number[];
    const max = vals.length ? Math.max(...vals) : 1;
    return max ? (val / max) * 100 : 0;
  }

  objectKeys(obj: any): string[] { return obj ? Object.keys(obj) : []; }
}
