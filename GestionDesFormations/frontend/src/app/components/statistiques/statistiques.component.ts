import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

const API = 'http://localhost:8080/api/statistiques';

@Component({
  selector: 'app-statistiques',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="page-wrapper">
    <div class="page-header">
      <div><h1>📊 Statistiques</h1><p>Analyse des activités de formation</p></div>
    </div>
    <div class="stats-grid top">
      <div class="stat-card"><div class="s-icon">📚</div><div class="s-val">{{ global?.totalFormations ?? 0 }}</div><div class="s-lbl">Total Formations</div></div>
      <div class="stat-card"><div class="s-icon">📝</div><div class="s-val">{{ global?.totalInscriptions ?? 0 }}</div><div class="s-lbl">Total Inscriptions</div></div>
      <div class="stat-card"><div class="s-icon">💰</div><div class="s-val">{{ totalBudget | number:'1.0-0' }} TND</div><div class="s-lbl">Budget Total</div></div>
      <div class="stat-card"><div class="s-icon">🏫</div><div class="s-val">{{ domaineCount }}</div><div class="s-lbl">Domaines actifs</div></div>
    </div>
    <div class="charts-grid">
      <div class="card">
        <h3>📂 Formations par domaine</h3>
        <div class="bar-list">
          <div class="bar-item" *ngFor="let e of domaineEntries">
            <span class="bar-label">{{ e.key }}</span>
            <div class="bar-track"><div class="bar-fill" [style.width.%]="pct(e.value, domaineMax)" style="background:linear-gradient(90deg,#4f46e5,#7c3aed)"></div></div>
            <span class="bar-val">{{ e.value }}</span>
          </div>
        </div>
      </div>
      <div class="card">
        <h3>🏢 Formations par structure</h3>
        <div class="bar-list">
          <div class="bar-item" *ngFor="let e of structureEntries">
            <span class="bar-label">{{ e.key }}</span>
            <div class="bar-track"><div class="bar-fill" [style.width.%]="pct(e.value, structureMax)" style="background:linear-gradient(90deg,#059669,#10b981)"></div></div>
            <span class="bar-val">{{ e.value }}</span>
          </div>
        </div>
      </div>
      <div class="card">
        <h3>🚦 Formations par statut</h3>
        <div class="donut-grid">
          <div class="donut-item" *ngFor="let e of etatEntries">
            <div class="donut-circle" [class]="'dc-'+e.key.toLowerCase()">{{ e.value }}</div>
            <div class="donut-label">{{ e.key }}</div>
          </div>
        </div>
      </div>
      <div class="card">
        <h3>💰 Budget par domaine</h3>
        <div class="bar-list">
          <div class="bar-item" *ngFor="let e of budgetEntries">
            <span class="bar-label">{{ e.key }}</span>
            <div class="bar-track"><div class="bar-fill" [style.width.%]="pct(e.value, budgetMax)" style="background:linear-gradient(90deg,#d97706,#f59e0b)"></div></div>
            <span class="bar-val">{{ e.value | number:'1.0-0' }}</span>
          </div>
        </div>
      </div>
      <div class="card">
        <h3>📅 Formations par année</h3>
        <div class="bar-list">
          <div class="bar-item" *ngFor="let e of annuellesEntries">
            <span class="bar-label">{{ e.key }}</span>
            <div class="bar-track"><div class="bar-fill" [style.width.%]="pct(e.value, annuellesMax)" style="background:linear-gradient(90deg,#7c3aed,#a855f7)"></div></div>
            <span class="bar-val">{{ e.value }}</span>
          </div>
        </div>
      </div>
      <div class="card">
        <h3>👨‍🏫 Formateurs internes / externes</h3>
        <div class="donut-grid">
          <div class="donut-item" *ngFor="let e of formateurTypeEntries">
            <div class="donut-circle" [class]="e.key==='INTERNE' ? 'dc-int' : 'dc-ext'">{{ e.value }}</div>
            <div class="donut-label">{{ e.key }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>`,
  styles: [`
    .page-wrapper{padding:2rem} .page-header{margin-bottom:2rem} .page-header h1{margin:0;font-size:1.8rem;color:#1e293b} .page-header p{margin:.25rem 0 0;color:#64748b}
    .stats-grid.top{display:grid;grid-template-columns:repeat(4,1fr);gap:1.25rem;margin-bottom:2rem}
    .stat-card{background:white;border-radius:16px;padding:1.5rem;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.06)}
    .s-icon{font-size:2rem;margin-bottom:.5rem} .s-val{font-size:1.8rem;font-weight:700;color:#4f46e5} .s-lbl{font-size:.85rem;color:#64748b;margin-top:.25rem}
    .charts-grid{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem}
    .card{background:white;border-radius:16px;padding:1.5rem;box-shadow:0 2px 8px rgba(0,0,0,.06)}
    .card h3{margin:0 0 1.25rem;font-size:1rem;color:#1e293b}
    .bar-list{display:flex;flex-direction:column;gap:.75rem}
    .bar-item{display:flex;align-items:center;gap:.75rem}
    .bar-label{width:120px;font-size:.82rem;color:#475569;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex-shrink:0}
    .bar-track{flex:1;height:10px;background:#f1f5f9;border-radius:5px;overflow:hidden}
    .bar-fill{height:100%;border-radius:5px;transition:width .5s}
    .bar-val{font-size:.82rem;font-weight:700;color:#4f46e5;width:40px;text-align:right;flex-shrink:0}
    .donut-grid{display:flex;gap:1.5rem;flex-wrap:wrap;justify-content:center;padding:1rem 0}
    .donut-item{text-align:center}
    .donut-circle{width:70px;height:70px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.4rem;font-weight:700;color:white;margin:0 auto .5rem}
    .donut-label{font-size:.78rem;color:#64748b;font-weight:600}
    .dc-planifiee{background:#d97706} .dc-en_cours{background:#4f46e5} .dc-terminee{background:#059669} .dc-annulee{background:#dc2626}
    .dc-int{background:#059669} .dc-ext{background:#4f46e5}
  `]
})
export class StatistiquesComponent implements OnInit {
  global: any = null;
  domaineEntries: any[] = []; domaineMax = 1;
  structureEntries: any[] = []; structureMax = 1;
  etatEntries: any[] = [];
  budgetEntries: any[] = []; budgetMax = 1;
  annuellesEntries: any[] = []; annuellesMax = 1;
  formateurTypeEntries: any[] = [];
  totalBudget = 0; domaineCount = 0;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any>(`${API}/global`).subscribe(d => this.global = d);
    this.http.get<any>(`${API}/domaine`).subscribe(d => { this.domaineEntries = this.toEntries(d); this.domaineMax = this.maxVal(d); this.domaineCount = this.domaineEntries.length; });
    this.http.get<any>(`${API}/structure`).subscribe(d => { this.structureEntries = this.toEntries(d); this.structureMax = this.maxVal(d); });
    this.http.get<any>(`${API}/etat`).subscribe(d => { this.etatEntries = this.toEntries(d); });
    this.http.get<any>(`${API}/budget-domaine`).subscribe(d => { this.budgetEntries = this.toEntries(d); this.budgetMax = this.maxVal(d); this.totalBudget = Object.values(d).reduce((a:any, b:any) => a + b, 0) as number; });
    this.http.get<any>(`${API}/annuelles`).subscribe(d => { this.annuellesEntries = this.toEntries(d); this.annuellesMax = this.maxVal(d); });
    this.http.get<any>(`${API}/formateurs-type`).subscribe(d => this.formateurTypeEntries = this.toEntries(d));
  }

  toEntries(obj: any): any[] { return obj ? Object.entries(obj).map(([key, value]) => ({ key, value })) : []; }
  maxVal(obj: any): number { const vals = obj ? Object.values(obj) as number[] : []; return vals.length ? Math.max(...vals) : 1; }
  pct(val: number, max: number): number { return max ? (val / max) * 100 : 0; }
}
