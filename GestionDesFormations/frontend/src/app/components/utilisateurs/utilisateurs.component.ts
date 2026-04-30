import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

const API = 'http://localhost:8080/api';

@Component({
  selector: 'app-utilisateurs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-wrapper">
      <div class="page-header">
        <div class="header-left">
          <div class="header-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <div>
            <h1>Utilisateurs</h1>
            <p>Gestion des comptes et des droits d'accès</p>
          </div>
        </div>
        <button class="btn-primary" (click)="openNew()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Nouvel utilisateur
        </button>
      </div>

      <div class="modal-overlay" *ngIf="showForm" (click)="closeForm()">
        <div class="modal" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3>{{ editMode ? 'Modifier' : 'Nouvel' }} Utilisateur</h3>
            <button class="modal-close" (click)="closeForm()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <form (ngSubmit)="save()">
            <div class="fg">
              <label>Login <span class="req">*</span></label>
              <input type="text" [(ngModel)]="form.login" name="login" placeholder="Identifiant" required autofocus>
            </div>
            <div class="fg" *ngIf="!editMode">
              <label>Mot de passe <span class="req">*</span></label>
              <input type="password" [(ngModel)]="form.password" name="password" placeholder="••••••••" required>
            </div>
            <div class="fg">
              <label>Rôle <span class="req">*</span></label>
              <select [(ngModel)]="form.role" name="role" required>
                <option [ngValue]="null">-- Sélectionner --</option>
                <option *ngFor="let r of roles" [ngValue]="r">{{ r.nom }}</option>
              </select>
            </div>
            <div class="form-actions">
              <button type="button" class="btn-sec" (click)="closeForm()">Annuler</button>
              <button type="submit" class="btn-primary">{{ editMode ? 'Enregistrer' : 'Créer le compte' }}</button>
            </div>
          </form>
        </div>
      </div>

      <div class="card">
        <div class="search-wrap">
          <span class="search-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </span>
          <input type="text" class="search" [(ngModel)]="q" placeholder="Rechercher un utilisateur...">
        </div>
        <table>
          <thead><tr><th>ID</th><th>Login</th><th>Rôle</th><th class="text-right">Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let u of filtered()">
              <td class="id-col">#{{ u.id }}</td>
              <td class="val-col"><strong>{{ u.login }}</strong></td>
              <td><span class="badge" [class]="'b-'+u.role?.nom?.toLowerCase()">{{ u.role?.nom }}</span></td>
              <td class="acts">
                <button class="act-btn edit" (click)="edit(u)" title="Modifier">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button class="act-btn del" (click)="del(u.id)" title="Supprimer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                </button>
              </td>
            </tr>
            <tr *ngIf="!filtered().length"><td colspan="4" class="empty">Aucun utilisateur trouvé</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&display=swap');
    :host { font-family: 'Sora', sans-serif; display: block; }

    .page-wrapper { padding: 2rem; min-height: 100vh; background: #f8fafc; color: #1e293b; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.75rem; }
    .header-left { display: flex; align-items: center; gap: 1rem; }
    .header-icon {
      width: 44px; height: 44px; border-radius: 12px;
      background: linear-gradient(135deg, #10b981, #059669);
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 6px 20px rgba(16,185,129,0.2); flex-shrink: 0;
    }
    .header-icon svg { width: 22px; height: 22px; stroke: white; }
    h1 { margin: 0; font-size: 1.35rem; font-weight: 700; color: #1e293b; letter-spacing: -0.02em; }
    p { margin: 0.2rem 0 0; font-size: 0.82rem; color: #64748b; }

    .btn-primary {
      background: linear-gradient(135deg, #10b981, #059669); color: white; border: none;
      padding: 0.7rem 1.25rem; border-radius: 10px; font-weight: 600; cursor: pointer;
      display: flex; align-items: center; gap: 0.5rem; transition: all 0.2s;
      box-shadow: 0 4px 14px rgba(16,185,129,0.2); font-size: 0.85rem;
    }
    .btn-primary svg { width: 14px; height: 14px; }
    .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }

    .btn-sec { background: #f1f5f9; color: #64748b; border: 1px solid #e2e8f0; padding: 0.7rem 1.25rem; border-radius: 10px; font-weight: 600; cursor: pointer; font-size: 0.85rem; }
    .btn-sec:hover { background: #e2e8f0; }

    .card { background: white; border-radius: 16px; padding: 1.5rem; box-shadow: 0 4px 12px rgba(0,0,0,0.03); border: 1px solid #e2e8f0; }
    
    .search-wrap { position: relative; margin-bottom: 1.25rem; }
    .search-icon { position: absolute; left: 0.9rem; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: #94a3b8; display: flex; }
    .search {
      width: 100%; padding: 0.72rem 1rem 0.72rem 2.5rem; border: 1.5px solid #e2e8f0; border-radius: 10px;
      font-size: 0.88rem; outline: none; transition: all 0.2s; background: #f8fafc; color: #1e293b; box-sizing: border-box;
    }
    .search:focus { border-color: #10b981; background: white; box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1); }

    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; font-size: 0.68rem; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.07em; padding: 0.5rem 0.75rem; border-bottom: 1px solid #f1f5f9; }
    td { padding: 0.8rem 0.75rem; font-size: 0.84rem; color: #475569; border-bottom: 1px solid #f8fafc; }
    .id-col { color: #94a3b8; font-weight: 500; width: 80px; }
    .val-col strong { color: #1e293b; font-weight: 600; }
    .empty { text-align: center; color: #94a3b8; padding: 4rem!important; }
    .text-right { text-align: right; }

    .badge { padding: 0.22rem 0.65rem; border-radius: 999px; font-size: 0.72rem; font-weight: 600; }
    .b-admin { background: #ecfdf5; color: #10b981; }
    .b-responsable { background: #fffbeb; color: #d97706; }
    .b-user { background: #ecfdf5; color: #10b981; }

    .acts { display: flex; gap: 0.4rem; justify-content: flex-end; }
    .act-btn {
      width: 30px; height: 30px; border: none; cursor: pointer; border-radius: 8px;
      display: flex; align-items: center; justify-content: center; transition: all 0.18s;
    }
    .act-btn svg { width: 13px; height: 13px; }
    .act-btn.edit { background: #ecfdf5; color: #10b981; }
    .act-btn.edit:hover { background: #dcfce7; }
    .act-btn.del { background: #fff1f2; color: #ef4444; }
    .act-btn.del:hover { background: #ffe4e6; }

    .modal-overlay { position: fixed; inset: 0; background: rgba(15, 23, 42, 0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; backdrop-filter: blur(4px); }
    .modal { background: white; border-radius: 20px; padding: 2rem; width: 420px; max-width: 95vw; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.1); animation: slideUp 0.25s ease; }
    @keyframes slideUp { from { opacity:0; transform: translateY(16px); } to { opacity:1; transform: translateY(0); } }
    .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .modal-header h3 { margin: 0; font-size: 1.1rem; font-weight: 700; color: #1e293b; }
    .modal-close { width: 30px; height: 30px; border-radius: 8px; border: none; background: #f1f5f9; color: #64748b; cursor: pointer; display: flex; align-items: center; justify-content: center; }
    .modal-close:hover { background: #fee2e2; color: #ef4444; }

    .fg { margin-bottom: 1.25rem; }
    .fg label { display: block; font-size: 0.75rem; font-weight: 600; color: #64748b; margin-bottom: 0.5rem; text-transform: uppercase; }
    .req { color: #ef4444; }
    .fg input, .fg select { width: 100%; padding: 0.75rem 1rem; border: 1.5px solid #e2e8f0; border-radius: 10px; font-size: 0.9rem; outline: none; transition: all 0.2s; box-sizing: border-box; }
    .fg input:focus, .fg select:focus { border-color: #10b981; box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1); }
    .form-actions { display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.5rem; }
  `]

})
export class UtilisateursComponent implements OnInit {
  items: any[] = []; roles: any[] = [];
  showForm = false; editMode = false; form: any = {};
  q = '';
  constructor(private http: HttpClient) {}
  ngOnInit() {
    this.load();
    this.http.get<any[]>(`${API}/roles`).subscribe(d => this.roles = d);
  }
  load() { this.http.get<any[]>(`${API}/utilisateurs`).subscribe(d => this.items = d); }
  filtered() {
    return this.q ? this.items.filter(u => 
      u.login?.toLowerCase().includes(this.q.toLowerCase()) || 
      u.role?.nom?.toLowerCase().includes(this.q.toLowerCase())
    ) : this.items;
  }
  openNew() { this.editMode = false; this.form = { login:'', password:'', role: null }; this.showForm = true; }
  edit(u: any) { this.form = {...u, password:''}; this.editMode = true; this.showForm = true; }
  save() { (this.editMode ? this.http.put(`${API}/utilisateurs`, this.form) : this.http.post(`${API}/utilisateurs`, this.form)).subscribe(() => { this.load(); this.closeForm(); }); }
  del(id: number) { if (confirm('Supprimer ?')) this.http.delete(`${API}/utilisateurs/${id}`).subscribe(() => this.load()); }
  closeForm() { this.showForm = false; }
}
