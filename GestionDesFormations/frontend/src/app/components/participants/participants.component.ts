import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

const API = 'http://localhost:8080/api';

@Component({
  selector: 'app-participants',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-wrapper">
      <div class="page-header">
        <div class="header-left">
          <div class="header-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <div>
            <h1>Participants</h1>
            <p>Gestion des participants aux formations</p>
          </div>
        </div>
        <button class="btn-primary" (click)="openNew()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Nouveau participant
        </button>
      </div>

      <div class="modal-overlay" *ngIf="showForm" (click)="closeForm()">
        <div class="modal" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3>{{ editMode ? 'Modifier' : 'Nouveau' }} Participant</h3>
            <button class="modal-close" (click)="closeForm()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <form (ngSubmit)="save()">
            <div class="form-row">
              <div class="fg"><label>Nom <span class="req">*</span></label><input type="text" [(ngModel)]="form.nom" name="nom" placeholder="Nom" required></div>
              <div class="fg"><label>Prénom <span class="req">*</span></label><input type="text" [(ngModel)]="form.prenom" name="prenom" placeholder="Prénom" required></div>
            </div>
            <div class="form-row">
              <div class="fg"><label>Email <span class="req">*</span></label><input type="email" [(ngModel)]="form.email" name="email" placeholder="email@exemple.com" required></div>
              <div class="fg"><label>Téléphone</label><input type="number" [(ngModel)]="form.tel" name="tel" placeholder="+216 XX XXX XXX"></div>
            </div>
            <div class="form-row">
              <div class="fg">
                <label>Structure</label>
                <select [(ngModel)]="form.structure" name="structure">
                  <option [ngValue]="null">-- Aucune --</option>
                  <option *ngFor="let s of structures" [ngValue]="s">{{ s.libelle }}</option>
                </select>
              </div>
              <div class="fg">
                <label>Profil</label>
                <select [(ngModel)]="form.profil" name="profil">
                  <option [ngValue]="null">-- Aucun --</option>
                  <option *ngFor="let p of profils" [ngValue]="p">{{ p.libelle }}</option>
                </select>
              </div>
            </div>
            <div class="form-row" *ngIf="!editMode">
              <div class="fg full-width">
                <label>Assigner à une formation (Optionnel)</label>
                <select [(ngModel)]="form.formation" name="formation">
                  <option [ngValue]="null">-- Aucune formation --</option>
                  <option *ngFor="let f of formations" [ngValue]="f">
                    {{ f.titre }} ({{ f.dateDebut | date:'dd/MM/yy' }})
                  </option>
                </select>
                <span class="field-hint">Permet d'inscrire le participant directement à une formation à sa création.</span>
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
        <div class="search-wrap">
          <span class="search-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </span>
          <input class="search" type="text" [(ngModel)]="q" placeholder="Rechercher par nom, prénom ou email...">
        </div>
        <table>
          <thead>
            <tr><th>Nom</th><th>Prénom</th><th>Email</th><th>Téléphone</th><th>Structure</th><th>Profil</th><th class="text-right">Actions</th></tr>
          </thead>
          <tbody>
            <tr *ngFor="let p of filtered()">
              <td class="val-col"><strong>{{ p.nom }}</strong></td>
              <td>{{ p.prenom }}</td>
              <td>{{ p.email }}</td>
              <td>{{ p.tel || '—' }}</td>
              <td>
                <span class="tag-struct" *ngIf="p.structure?.libelle">{{ p.structure.libelle }}</span>
                <span class="none-tag" *ngIf="!p.structure?.libelle">—</span>
              </td>
              <td>
                <span class="tag-profil" *ngIf="p.profil?.libelle">{{ p.profil.libelle }}</span>
                <span class="none-tag" *ngIf="!p.profil?.libelle">—</span>
              </td>
              <td class="acts">
                <button class="act-btn edit" (click)="edit(p)" title="Modifier">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button class="act-btn del" (click)="del(p.id)" title="Supprimer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                </button>
              </td>
            </tr>
            <tr *ngIf="!filtered().length">
              <td colspan="7" class="empty">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                Aucun participant trouvé
              </td>
            </tr>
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
    .val-col strong { color: #1e293b; font-weight: 600; }
    .text-right { text-align: right; }
    
    tr:hover td { background: #f8fafc; }

    .tag-struct { background: #ecfdf5; color: #10b981; padding: 0.2rem 0.6rem; border-radius: 6px; font-size: 0.75rem; font-weight: 600; }
    .tag-profil { background: #fffbeb; color: #d97706; padding: 0.2rem 0.6rem; border-radius: 6px; font-size: 0.75rem; font-weight: 600; }
    .none-tag { color: #cbd5e1; }
    
    .empty { text-align: center; color: #94a3b8; padding: 4rem!important; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; }
    .empty svg { width: 32px; height: 32px; opacity: 0.4; }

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
    .modal { background: white; border-radius: 20px; padding: 2rem; width: 580px; max-width: 95vw; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.1); animation: slideUp 0.25s ease; }
    @keyframes slideUp { from { opacity:0; transform: translateY(16px); } to { opacity:1; transform: translateY(0); } }
    .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .modal-header h3 { margin: 0; font-size: 1.1rem; font-weight: 700; color: #1e293b; }
    .modal-close { width: 30px; height: 30px; border-radius: 8px; border: none; background: #f1f5f9; color: #64748b; cursor: pointer; display: flex; align-items: center; justify-content: center; }
    .modal-close:hover { background: #fee2e2; color: #ef4444; }

    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .fg { margin-bottom: 1.25rem; }
    .fg label { display: block; font-size: 0.75rem; font-weight: 600; color: #64748b; margin-bottom: 0.5rem; text-transform: uppercase; }
    .req { color: #ef4444; }
    .fg input, .fg select { width: 100%; padding: 0.75rem 1rem; border: 1.5px solid #e2e8f0; border-radius: 10px; font-size: 0.9rem; outline: none; transition: all 0.2s; box-sizing: border-box; }
    .fg input:focus, .fg select:focus { border-color: #10b981; box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1); }
    .fg.full-width { grid-column: span 2; }
    .field-hint { display: block; font-size: 0.7rem; color: #94a3b8; margin-top: 0.4rem; font-style: italic; }
    .form-actions { display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.5rem; }
  `]
})
export class ParticipantsComponent implements OnInit {
  participants: any[] = [];
  structures: any[] = [];
  profils: any[] = [];
  formations: any[] = [];
  showForm = false; editMode = false; q = '';
  form: any = { nom:'', prenom:'', email:'', tel:'', structure:null, profil:null, formation:null };

  constructor(private http: HttpClient) {}
  ngOnInit() {
    this.load();
    this.http.get<any[]>(`${API}/structures`).subscribe(d => this.structures = d);
    this.http.get<any[]>(`${API}/profils`).subscribe(d => this.profils = d);
    this.http.get<any[]>(`${API}/formations`).subscribe(d => this.formations = d);
  }
  load() { this.http.get<any[]>(`${API}/participants`).subscribe(d => this.participants = d); }
  filtered() { return this.q ? this.participants.filter(p => (p.nom+p.prenom+p.email).toLowerCase().includes(this.q.toLowerCase())) : this.participants; }
  openNew() { this.editMode = false; this.form = { nom:'', prenom:'', email:'', tel:'', structure:null, profil:null, formation:null }; this.showForm = true; }
  edit(p: any) { this.form = {...p, formation: null}; this.editMode = true; this.showForm = true; }
  save() { 
    if (this.editMode) {
      this.http.put(`${API}/participants`, this.form).subscribe(() => { this.load(); this.closeForm(); });
    } else {
      const selectedFormation = this.form.formation;
      const participantToSave = { ...this.form };
      delete participantToSave.formation;

      this.http.post<any>(`${API}/participants`, participantToSave).subscribe(savedParticipant => {
        if (selectedFormation) {
          const inscription = {
            formation: { id: selectedFormation.id },
            participant: { id: savedParticipant.id },
            dateInscription: new Date().toISOString()
          };
          this.http.post(`${API}/inscriptions`, inscription).subscribe(() => {
            this.load();
            this.closeForm();
          });
        } else {
          this.load();
          this.closeForm();
        }
      });
    }
  }
  del(id: number) { if (confirm('Supprimer ce participant ?')) this.http.delete(`${API}/participants/${id}`).subscribe(() => this.load()); }
  closeForm() { this.showForm = false; }
}
