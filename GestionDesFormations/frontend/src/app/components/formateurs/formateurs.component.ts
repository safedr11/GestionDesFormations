import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

const API = 'http://localhost:8080/api';

@Component({
  selector: 'app-formateurs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="page-wrapper">
    <div class="page-header">
      <div><h1>🧑‍🏫 Formateurs</h1><p>Gestion des formateurs</p></div>
      <button class="btn-primary" (click)="openNew()">+ Nouveau formateur</button>
    </div>
    <div class="modal-overlay" *ngIf="showForm" (click)="closeForm()">
      <div class="modal" (click)="$event.stopPropagation()">
        <h3>{{ editMode ? 'Modifier' : 'Nouveau' }} Formateur</h3>
        <form (ngSubmit)="save()">
          <div class="form-row">
            <div class="fg"><label>Nom *</label><input type="text" [(ngModel)]="form.nom" name="nom" required></div>
            <div class="fg"><label>Prénom *</label><input type="text" [(ngModel)]="form.prenom" name="prenom" required></div>
          </div>
          <div class="form-row">
            <div class="fg"><label>Email *</label><input type="email" [(ngModel)]="form.email" name="email" required></div>
            <div class="fg"><label>Téléphone</label><input type="number" [(ngModel)]="form.tel" name="tel"></div>
          </div>
          <div class="form-row">
            <div class="fg">
              <label>Type *</label>
              <select [(ngModel)]="form.type" name="type">
                <option value="INTERNE">Interne</option>
                <option value="EXTERNE">Externe</option>
              </select>
            </div>
            <div class="fg">
              <label>Employeur</label>
              <select [(ngModel)]="form.employeur" name="employeur">
                <option [ngValue]="null">-- Aucun --</option>
                <option *ngFor="let e of employeurs" [ngValue]="e">{{ e.nomEmployeur }}</option>
              </select>
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn-sec" (click)="closeForm()">Annuler</button>
            <button type="submit" class="btn-primary">{{ editMode ? 'Modifier' : 'Enregistrer' }}</button>
          </div>
        </form>
      </div>
    </div>
    <div class="card">
      <input class="search" type="text" [(ngModel)]="q" placeholder="🔍 Rechercher...">
      <table>
        <thead><tr><th>Nom</th><th>Prénom</th><th>Email</th><th>Téléphone</th><th>Type</th><th>Employeur</th><th>Actions</th></tr></thead>
        <tbody>
          <tr *ngFor="let f of filtered()">
            <td><strong>{{ f.nom }}</strong></td><td>{{ f.prenom }}</td><td>{{ f.email }}</td><td>{{ f.tel }}</td>
            <td><span class="badge" [class]="f.type==='INTERNE' ? 'b-int' : 'b-ext'">{{ f.type }}</span></td>
            <td>{{ f.employeur?.nomEmployeur ?? '-' }}</td>
            <td class="acts"><button (click)="edit(f)">✏️</button><button (click)="del(f.id)">🗑️</button></td>
          </tr>
          <tr *ngIf="!filtered().length"><td colspan="7" class="empty">Aucun formateur</td></tr>
        </tbody>
      </table>
    </div>
  </div>`,
  styles: [`
    .page-wrapper{padding:2rem} .page-header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:2rem}
    .page-header h1{margin:0;font-size:1.8rem;color:#1e293b} .page-header p{margin:.25rem 0 0;color:#64748b}
    .btn-primary{background:linear-gradient(135deg,#4f46e5,#7c3aed);color:white;border:none;padding:.75rem 1.5rem;border-radius:10px;font-weight:600;cursor:pointer}
    .btn-sec{background:#f1f5f9;color:#475569;border:none;padding:.75rem 1.5rem;border-radius:10px;font-weight:600;cursor:pointer}
    .card{background:white;border-radius:16px;padding:1.5rem;box-shadow:0 2px 8px rgba(0,0,0,.06)}
    .search{width:100%;padding:.75rem 1rem;border:2px solid #e2e8f0;border-radius:10px;font-size:.95rem;outline:none;box-sizing:border-box;margin-bottom:1.25rem} .search:focus{border-color:#4f46e5}
    table{width:100%;border-collapse:collapse} th{text-align:left;font-size:.8rem;color:#94a3b8;text-transform:uppercase;padding:.75rem;border-bottom:2px solid #f1f5f9}
    td{padding:.85rem .75rem;font-size:.9rem;color:#334155;border-bottom:1px solid #f8fafc}
    .empty{text-align:center;color:#94a3b8;padding:2rem!important}
    .badge{padding:.3rem .8rem;border-radius:20px;font-size:.78rem;font-weight:600}
    .b-int{background:#d1fae5;color:#065f46} .b-ext{background:#dbeafe;color:#1e40af}
    .acts{display:flex;gap:.5rem} .acts button{background:none;border:none;cursor:pointer;font-size:1rem;padding:.25rem;border-radius:6px} .acts button:hover{background:#f1f5f9}
    .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:1000}
    .modal{background:white;border-radius:16px;padding:2rem;width:600px;max-width:95vw} .modal h3{margin:0 0 1.5rem;font-size:1.2rem;color:#1e293b}
    .form-row{display:grid;grid-template-columns:1fr 1fr;gap:1rem} .fg{margin-bottom:1rem}
    .fg label{display:block;font-size:.85rem;font-weight:600;color:#475569;margin-bottom:.4rem}
    .fg input,.fg select{width:100%;padding:.7rem .9rem;border:2px solid #e2e8f0;border-radius:8px;font-size:.9rem;outline:none;box-sizing:border-box} .fg input:focus,.fg select:focus{border-color:#4f46e5}
    .form-actions{display:flex;justify-content:flex-end;gap:.75rem;margin-top:1rem}
  `]
})
export class FormateursComponent implements OnInit {
  formateurs: any[] = []; employeurs: any[] = [];
  showForm = false; editMode = false; q = '';
  form: any = { nom:'', prenom:'', email:'', tel:'', type:'INTERNE', employeur:null };

  constructor(private http: HttpClient) {}
  ngOnInit() { this.load(); this.http.get<any[]>(`${API}/employeurs`).subscribe(d => this.employeurs = d); }
  load() { this.http.get<any[]>(`${API}/formateurs`).subscribe(d => this.formateurs = d); }
  filtered() { return this.q ? this.formateurs.filter(f => (f.nom+f.prenom).toLowerCase().includes(this.q.toLowerCase())) : this.formateurs; }
  openNew() { this.editMode = false; this.form = { nom:'', prenom:'', email:'', tel:'', type:'INTERNE', employeur:null }; this.showForm = true; }
  edit(f: any) { this.form = {...f}; this.editMode = true; this.showForm = true; }
  save() { (this.editMode ? this.http.put(`${API}/formateurs`, this.form) : this.http.post(`${API}/formateurs`, this.form)).subscribe(() => { this.load(); this.closeForm(); }); }
  del(id: number) { if (confirm('Supprimer ?')) this.http.delete(`${API}/formateurs/${id}`).subscribe(() => this.load()); }
  closeForm() { this.showForm = false; }
}
