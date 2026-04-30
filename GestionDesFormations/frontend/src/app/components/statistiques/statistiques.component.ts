import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

const API = 'http://localhost:8080/api/statistiques';

@Component({
  selector: 'app-statistiques',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="page-wrapper">
    <div class="page-header">
      <div class="header-left">
        <div class="header-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><polyline points="2 20 22 20"/>
          </svg>
        </div>
        <div>
          <h1>Analyse Statistique</h1>
          <p>Indicateurs clés et performance globale du centre</p>
        </div>
      </div>
    </div>

    <!-- KPIs -->
    <div class="stats-grid top">
      <div class="stat-card">
        <div class="stat-main">
          <div class="s-info"><div class="s-lbl">Formations</div><div class="s-val">{{ formations.length }}</div></div>
          <div class="s-icon blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></div>
        </div>
        <div class="stat-footer">Toutes années confondues</div>
      </div>
      <div class="stat-card">
        <div class="stat-main">
          <div class="s-info"><div class="s-lbl">Participants inscrits</div><div class="s-val">{{ inscriptions.length }}</div></div>
          <div class="s-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div>
        </div>
        <div class="stat-footer">Inscrits participants</div>
      </div>
      <div class="stat-card">
        <div class="stat-main">
          <div class="s-info"><div class="s-lbl">Budget Total</div><div class="s-val">{{ totalBudget | number:'1.0-0' }} <span class="unit">TND</span></div></div>
          <div class="s-icon orange"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div>
        </div>
        <div class="stat-footer">Budget des formations</div>
      </div>
      <div class="stat-card">
        <div class="stat-main">
          <div class="s-info"><div class="s-lbl">Domaines</div><div class="s-val">{{ domaineCount }}</div></div>
          <div class="s-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg></div>
        </div>
        <div class="stat-footer">Expertises variées</div>
      </div>
    </div>

    <div class="charts-grid">
      <!-- Histogramme Vertical (Annuelles) - AMÉLIORÉ -->
      <div class="card full-width">
        <div class="card-header">
          <h3>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            Évolution du nombre de formations par année
          </h3>
        </div>
        <div class="chart-area">
          <div class="y-axis">
            <span *ngFor="let val of yAxisValues">{{ val }}</span>
          </div>
          <div class="histogram-wrapper">
            <div class="grid-lines">
              <div class="grid-line" *ngFor="let i of [1,2,3,4,5]"></div>
            </div>
            <div class="histo-bars-container">
              <div class="histo-bar-wrapper" *ngFor="let e of annuellesEntries">
                <div class="histo-bar" [style.height.%]="pct(e.value, annuellesMax)">
                  <span class="histo-tooltip">{{ e.value }} formations</span>
                </div>
                <span class="histo-label">{{ e.key }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Budget Bar Chart (AVEC FILTRE LOCAL) -->
      <div class="card">
        <div class="card-header">
          <div class="card-header-row">
            <h3>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/></svg>
              Budget par Domaine
            </h3>
            <div class="card-filter">
              <label>Année</label>
              <select [(ngModel)]="selectedBudgetYear">
                <option value="all">Toutes</option>
                <option *ngFor="let y of years" [value]="y">{{ y }}</option>
              </select>
            </div>
          </div>
        </div>
        <div class="bar-list">
          <div class="bar-item" *ngFor="let e of budgetEntries.slice(0,6)">
            <div class="bar-label-group">
              <span class="bar-label">{{ e.key }}</span>
              <span class="bar-val">{{ e.value | number:'1.0-0' }} TND</span>
            </div>
            <div class="bar-track"><div class="bar-fill orange" [style.width.%]="pct(e.value, budgetMax)"></div></div>
          </div>
          <div *ngIf="!budgetEntries.length" class="empty-chart">Aucune donnée pour cette année.</div>
        </div>
      </div>

      <!-- NEW: Temps moyen par formation (Histogramme des durées) -->
      <div class="card">
        <div class="card-header">
          <div class="card-header-row">
            <h3>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              Durée des formations
            </h3>
            <span class="badge-avg">Moy: {{ dureeMoyenne | number:'1.0-0' }}h</span>
          </div>
        </div>
        <div class="bar-list">
          <div class="bar-item" *ngFor="let e of dureeEntries">
            <div class="bar-label-group">
              <span class="bar-label">{{ e.key }}</span>
              <span class="bar-val">{{ e.value }} form.</span>
            </div>
            <div class="bar-track"><div class="bar-fill purple" [style.width.%]="pct(e.value, dureeMax)"></div></div>
          </div>
        </div>
      </div>

      <!-- NEW: Popularité des formations (Barres) -->
      <div class="card full-width">
        <div class="card-header">
          <h3>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            Top Formations
          </h3>
        </div>
        <div class="bar-list">
          <div class="bar-item" *ngFor="let e of topFormationsEntries">
            <div class="bar-label-group">
              <span class="bar-label">{{ e.key }}</span>
              <span class="bar-val">{{ e.value }} inscrits</span>
            </div>
            <div class="bar-track"><div class="bar-fill blue" [style.width.%]="pct(e.value, topFormationsMax)"></div></div>
          </div>
          <div *ngIf="!topFormationsEntries.length" class="empty-chart">Aucune inscription.</div>
        </div>
      </div>



      <!-- Camembert (AVEC FILTRE LOCAL) -->
      <div class="card">
        <div class="card-header">
          <div class="card-header-row">
            <h3>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83M22 12A10 10 0 0 0 12 2v10z"/></svg>
              Répartition par Statut
            </h3>
            <div class="card-filter">
              <label>Année</label>
              <select [(ngModel)]="selectedEtatYear">
                <option value="all">Toutes</option>
                <option *ngFor="let y of years" [value]="y">{{ y }}</option>
              </select>
            </div>
          </div>
        </div>
        <div class="pie-container">
          <div class="pie-chart" [style.background]="getPieGradient()"></div>
          <div class="pie-legend">
            <div class="legend-item" *ngFor="let e of etatEntries">
              <span class="dot" [class]="'dot-'+e.key.toLowerCase()"></span>
              <span class="lbl">{{ e.key }} — {{ e.value }}</span>
            </div>
            <div *ngIf="!etatEntries.length" class="empty-chart">Aucune formation.</div>
          </div>
        </div>
      </div>

      <!-- Barres Horizontales (Domaines global) -->
      <div class="card">
        <div class="card-header">
          <h3>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>
            Top Domaines (Global)
          </h3>
        </div>
        <div class="bar-list">
          <div class="bar-item" *ngFor="let e of domaineEntries.slice(0,5)">
            <div class="bar-label-group">
              <span class="bar-label">{{ e.key }}</span>
              <span class="bar-val">{{ e.value }}</span>
            </div>
            <div class="bar-track"><div class="bar-fill blue" [style.width.%]="pct(e.value, domaineMax)"></div></div>
          </div>
        </div>
      </div>

      <!-- Histogramme par Structure -->
      <div class="card">
        <div class="card-header">
          <h3>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
            Volume par Structure
          </h3>
        </div>
        <div class="bar-list">
          <div class="bar-item" *ngFor="let e of structureEntries.slice(0,5)">
            <div class="bar-label-group">
              <span class="bar-label">{{ e.key }}</span>
              <span class="bar-val">{{ e.value }}</span>
            </div>
            <div class="bar-track"><div class="bar-fill green" [style.width.%]="pct(e.value, structureMax)"></div></div>
          </div>
        </div>
      </div>

    </div>
  </div>`,
  styles: [`
    .page-wrapper { padding: 2rem; min-height: 100vh; background: #f8fafc; color: #1e293b; font-family: 'Sora', sans-serif; }
    .page-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 2rem; }
    .header-left { display: flex; align-items: center; gap: 1rem; }
    .header-icon { width: 44px; height: 44px; border-radius: 12px; background: linear-gradient(135deg, #10b981, #059669); display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 20px rgba(16,185,129,0.2); }
    .header-icon svg { width: 22px; height: 22px; stroke: white; }
    h1 { margin: 0; font-size: 1.35rem; font-weight: 700; color: #1e293b; letter-spacing: -0.02em; }
    p { margin: 0.2rem 0 0; font-size: 0.82rem; color: #64748b; }

    .filter-group { display: flex; align-items: center; gap: 0.75rem; background: white; padding: 0.5rem 1rem; border-radius: 12px; border: 1px solid #e2e8f0; }
    .filter-group label { font-size: 0.75rem; font-weight: 600; color: #64748b; }
    .filter-group select { border: none; font-size: 0.85rem; font-weight: 600; color: #1e293b; outline: none; background: transparent; cursor: pointer; }

    .stats-grid.top { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; margin-bottom: 2rem; }
    .stat-card { background: white; border-radius: 20px; padding: 1.5rem; border: 1px solid #e2e8f0; box-shadow: 0 4px 12px rgba(0,0,0,0.03); }
    .stat-main { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; }
    .s-lbl { font-size: 0.72rem; font-weight: 600; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.25rem; }
    .s-val { font-size: 1.5rem; font-weight: 700; color: #1e293b; }
    .unit { font-size: 0.8rem; color: #94a3b8; font-weight: 500; }
    .s-icon { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; }
    .s-icon.blue { background: #ecfdf5; color: #10b981; }
    .s-icon.green { background: #ecfdf5; color: #10b981; }
    .s-icon.orange { background: #fff7ed; color: #d97706; }
    .s-icon.purple { background: #f0fdf4; color: #059669; }
    .stat-footer { font-size: 0.7rem; color: #94a3b8; border-top: 1px solid #f1f5f9; padding-top: 0.75rem; }
    .trend { font-weight: 700; margin-right: 0.25rem; }
    .trend.up { color: #10b981; }
    .trend.neutral { color: #64748b; }

    .charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    .card { background: white; border-radius: 20px; padding: 1.5rem; border: 1px solid #e2e8f0; box-shadow: 0 4px 12px rgba(0,0,0,0.03); }
    .card.full-width { grid-column: span 2; }
    .card-header h3 { margin: 0; font-size: 0.95rem; font-weight: 700; color: #1e293b; display: flex; align-items: center; gap: 0.5rem; }
    .card-header { margin-bottom: 1.5rem; }
    .card-header h3 svg { width: 18px; height: 18px; color: #10b981; }
    .empty-chart { font-size: 0.8rem; color: #94a3b8; padding: 1rem 0; font-style: italic; text-align: center; }

    /* Histogramme (Axe et Grille) */
    .chart-area { display: flex; height: 260px; padding: 1rem 1rem 0 0; background: #f8fafc; border-radius: 16px; margin-top: 0.5rem; }
    .y-axis { display: flex; flex-direction: column; justify-content: space-between; align-items: flex-end; width: 40px; padding-right: 10px; color: #94a3b8; font-size: 0.65rem; font-weight: 600; padding-bottom: 24px; border-right: 1px solid #e2e8f0; }
    .histogram-wrapper { flex: 1; position: relative; display: flex; align-items: flex-end; padding-bottom: 24px; padding-left: 1rem; }
    .grid-lines { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: space-between; padding-bottom: 24px; pointer-events: none; }
    .grid-line { width: 100%; height: 1px; background: #e2e8f0; opacity: 0.5; }
    .histo-bars-container { width: 100%; height: 100%; display: flex; align-items: flex-end; justify-content: space-around; z-index: 1; }
    
    .histo-bar-wrapper { display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: flex-end; flex: 1; max-width: 60px; position: relative; }
    .histo-bar { width: 32px; background: linear-gradient(180deg, #10b981, #059669); border-radius: 6px 6px 0 0; position: relative; transition: height 0.6s cubic-bezier(0.4, 0, 0.2, 1); cursor: pointer; min-height: 2px; }
    .histo-bar:hover { filter: brightness(1.1); box-shadow: 0 -4px 12px rgba(79, 70, 229, 0.2); }
    .histo-tooltip { position: absolute; top: -35px; left: 50%; transform: translateX(-50%); background: #1e293b; color: white; padding: 0.35rem 0.6rem; border-radius: 6px; font-size: 0.7rem; font-weight: 600; white-space: nowrap; opacity: 0; transition: opacity 0.2s, transform 0.2s; pointer-events: none; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
    .histo-bar:hover .histo-tooltip { opacity: 1; transform: translateX(-50%) translateY(-2px); }
    .histo-label { font-size: 0.75rem; font-weight: 600; color: #64748b; position: absolute; bottom: -24px; }

    /* Pie Chart styles */
    .pie-container { display: flex; align-items: center; justify-content: center; gap: 2rem; padding: 1rem 0; }
    .pie-chart { width: 140px; height: 140px; border-radius: 50%; box-shadow: 0 8px 24px rgba(0,0,0,0.1); border: 4px solid white; transition: all 0.3s ease; }
    .pie-legend { display: flex; flex-direction: column; gap: 0.6rem; }
    .legend-item { display: flex; align-items: center; gap: 0.6rem; font-size: 0.8rem; color: #475569; font-weight: 500; }
    .dot { width: 10px; height: 10px; border-radius: 50%; }
    .dot-planifiee { background: #d97706; } .dot-en_cours { background: #059669; } .dot-terminee { background: #10b981; } .dot-annulee { background: #ef4444; }

    /* Bar Horizontal styles */
    .bar-list { display: flex; flex-direction: column; gap: 1.25rem; }
    .bar-item { display: flex; flex-direction: column; gap: 0.5rem; }
    .bar-label-group { display: flex; justify-content: space-between; align-items: center; }
    .bar-label { font-size: 0.78rem; font-weight: 500; color: #64748b; }
    .bar-val { font-size: 0.8rem; font-weight: 700; color: #1e293b; }
    .bar-track { height: 8px; background: #f1f5f9; border-radius: 4px; overflow: hidden; }
    .bar-fill { height: 100%; border-radius: 4px; transition: width 0.8s ease; }
    .bar-fill.blue { background: linear-gradient(90deg, #10b981, #059669); }
    .bar-fill.green { background: linear-gradient(90deg, #10b981, #059669); }
    .bar-fill.orange { background: linear-gradient(90deg, #d97706, #f59e0b); }
    .bar-fill.purple { background: linear-gradient(90deg, #8b5cf6, #d946ef); }
    
    .card-filter { display: flex; align-items: center; gap: 0.5rem; background: #f8fafc; padding: 0.3rem 0.75rem; border-radius: 8px; border: 1px solid #e2e8f0; }
    .card-filter label { font-size: 0.7rem; color: #64748b; font-weight: 600; text-transform: uppercase; }
    .card-filter select { border: none; background: transparent; font-size: 0.75rem; font-weight: 600; color: #10b981; outline: none; cursor: pointer; }
    .card-header-row { display: flex; justify-content: space-between; align-items: center; width: 100%; }
    .badge-avg { background: #ecfdf5; color: #10b981; padding: 0.25rem 0.6rem; border-radius: 12px; font-size: 0.7rem; font-weight: 700; }
  `]
})
export class StatistiquesComponent implements OnInit {
  global: any = null;
  formations: any[] = [];
  inscriptions: any[] = [];
  
  years: number[] = [];
  selectedBudgetYear: string = 'all';
  selectedEtatYear: string = 'all';
  dureeMoyenne = 0;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any>('http://localhost:8080/api/statistiques/global').subscribe(d => this.global = d);
    this.http.get<any[]>('http://localhost:8080/api/inscriptions').subscribe(d => this.inscriptions = d);
    
    this.http.get<any[]>('http://localhost:8080/api/formations').subscribe(d => {
      this.formations = d;
      const ySet = new Set<number>();
      d.forEach(f => { if(f.annee) ySet.add(f.annee); });
      this.years = Array.from(ySet).sort((a,b) => b - a);
      if(this.years.length === 0) this.years = [new Date().getFullYear()];
    });
  }

  // --- Histogramme ---
  get annuellesEntries() {
    const counts: any = {};
    this.formations.forEach(f => {
      if (f.annee) counts[f.annee] = (counts[f.annee] || 0) + 1;
    });
    return this.toEntries(counts).sort((a,b) => parseInt(a.key) - parseInt(b.key));
  }
  get annuellesMax() { return this.maxVal(this.annuellesEntries); }
  get yAxisValues() {
    const max = this.annuellesMax;
    return [max, Math.round(max * 0.75), Math.round(max * 0.5), Math.round(max * 0.25), 0];
  }

  // --- Domaines & Structures (Global) ---
  get domaineEntries() {
    const counts: any = {};
    this.formations.forEach(f => {
      if (f.domaine?.libelle) counts[f.domaine.libelle] = (counts[f.domaine.libelle] || 0) + 1;
    });
    return this.toEntries(counts).sort((a,b) => b.value - a.value);
  }
  get domaineMax() { return this.maxVal(this.domaineEntries); }
  get domaineCount() { return this.domaineEntries.length; }

  get structureEntries() {
    const counts: any = {};
    this.inscriptions.forEach(i => {
      if (i.participant?.structure?.libelle) {
        counts[i.participant.structure.libelle] = (counts[i.participant.structure.libelle] || 0) + 1;
      }
    });
    return this.toEntries(counts).sort((a,b) => b.value - a.value);
  }
  get structureMax() { return this.maxVal(this.structureEntries); }

  // --- NOUVEAU: Popularité (Inscriptions par formation) ---
  get topFormationsEntries() {
    const counts: any = {};
    this.inscriptions.forEach(i => {
      const titre = i.formation?.titre || 'Inconnu';
      counts[titre] = (counts[titre] || 0) + 1;
    });
    return this.toEntries(counts).sort((a,b) => b.value - a.value).slice(0,5);
  }
  get topFormationsMax() { return this.maxVal(this.topFormationsEntries); }

  // --- NOUVEAU: Durée des formations ---
  get dureeEntries() {
    const buckets: any = { '< 20h': 0, '20-50h': 0, '50-100h': 0, '> 100h': 0 };
    let total = 0, count = 0;
    this.formations.forEach(f => {
      const d = f.duree || 0;
      total += d; count++;
      if (d < 20) buckets['< 20h']++;
      else if (d <= 50) buckets['20-50h']++;
      else if (d <= 100) buckets['50-100h']++;
      else buckets['> 100h']++;
    });
    this.dureeMoyenne = count ? (total / count) : 0;
    return Object.entries(buckets).map(([k,v]) => ({ key: k, value: v as number }));
  }
  get dureeMax() { return this.maxVal(this.dureeEntries); }



  // --- Budget Dynamique ---
  get budgetEntries() {
    const sums: any = {};
    const filtered = this.selectedBudgetYear === 'all' ? this.formations : this.formations.filter(f => f.annee.toString() === this.selectedBudgetYear);
    filtered.forEach(f => {
      if (f.domaine?.libelle && f.budget) {
        sums[f.domaine.libelle] = (sums[f.domaine.libelle] || 0) + f.budget;
      }
    });
    return this.toEntries(sums).sort((a,b) => b.value - a.value);
  }
  get budgetMax() { return this.maxVal(this.budgetEntries); }
  get totalBudget() { return this.budgetEntries.reduce((a,b) => a + b.value, 0); }

  // --- Etat Dynamique ---
  get etatEntries() {
    const counts: any = {};
    const filtered = this.selectedEtatYear === 'all' ? this.formations : this.formations.filter(f => f.annee.toString() === this.selectedEtatYear);
    filtered.forEach(f => {
      if (f.statut) counts[f.statut] = (counts[f.statut] || 0) + 1;
    });
    return this.toEntries(counts);
  }

  getPieGradient(): string {
    const entries = this.etatEntries;
    if (!entries.length) return '#f1f5f9';
    const total = entries.reduce((a, b) => a + b.value, 0);
    if (!total) return '#f1f5f9';
    
    let current = 0;
    const colors: any = { 'PLANIFIEE': '#d97706', 'EN_COURS': '#059669', 'TERMINEE': '#10b981', 'ANNULEE': '#ef4444' };
    
    const segments = entries.map(e => {
      const p = (e.value / total) * 100;
      const start = current;
      current += p;
      return `${colors[e.key] || '#ccc'} ${start}% ${current}%`;
    });
    
    return `conic-gradient(${segments.join(', ')})`;
  }

  toEntries(obj: any): any[] { return obj ? Object.entries(obj).map(([key, value]) => ({ key, value: value as number })) : []; }
  maxVal(entries: any[]): number { return entries.length ? Math.max(...entries.map(e => e.value)) : 1; }
  pct(val: number, max: number): number { return max ? (val / max) * 100 : 0; }
}
