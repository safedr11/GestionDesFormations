import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

const API = 'http://localhost:8080/api';

function makeCrudComponent(apiPath: string, title: string, icon: string, fieldLabel: string, fieldKey: string) {
  @Component({
    selector: 'app-generic',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="page-wrapper">
      <div class="page-header">
        <div><h1>${icon} ${title}</h1></div>
        <button class="btn-primary" (click)="openNew()">+ Nouveau</button>
      </div>
      <div class="modal-overlay" *ngIf="showForm" (click)="closeForm()">
        <div class="modal" (click)="$event.stopPropagation()">
          <h3>{{ editMode ? 'Modifier' : 'Nouveau' }}</h3>
          <form (ngSubmit)="save()">
            <div class="fg"><label>${fieldLabel} *</label><input type="text" [(ngModel)]="form.${fieldKey}" name="field" required></div>
            <div class="form-actions">
              <button type="button" class="btn-sec" (click)="closeForm()">Annuler</button>
              <button type="submit" class="btn-primary">Enregistrer</button>
            </div>
          </form>
        </div>
      </div>
      <div class="card">
        <table>
          <thead><tr><th>#</th><th>${fieldLabel}</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let item of items">
              <td>{{ item.id }}</td>
              <td>{{ item.${fieldKey} }}</td>
              <td class="acts"><button (click)="edit(item)">✏️</button><button (click)="del(item.id)">🗑️</button></td>
            </tr>
            <tr *ngIf="!items.length"><td colspan="3" class="empty">Aucun élément</td></tr>
          </tbody>
        </table>
      </div>
    </div>`,
    styles: [`
      .page-wrapper{padding:2rem} .page-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:2rem}
      .page-header h1{margin:0;font-size:1.8rem;color:#1e293b}
      .btn-primary{background:linear-gradient(135deg,#4f46e5,#7c3aed);color:white;border:none;padding:.75rem 1.5rem;border-radius:10px;font-weight:600;cursor:pointer}
      .btn-sec{background:#f1f5f9;color:#475569;border:none;padding:.75rem 1.5rem;border-radius:10px;font-weight:600;cursor:pointer}
      .card{background:white;border-radius:16px;padding:1.5rem;box-shadow:0 2px 8px rgba(0,0,0,.06)}
      table{width:100%;border-collapse:collapse} th{text-align:left;font-size:.8rem;color:#94a3b8;text-transform:uppercase;padding:.75rem;border-bottom:2px solid #f1f5f9}
      td{padding:.85rem .75rem;font-size:.9rem;color:#334155;border-bottom:1px solid #f8fafc}
      .empty{text-align:center;color:#94a3b8;padding:2rem!important}
      .acts{display:flex;gap:.5rem} .acts button{background:none;border:none;cursor:pointer;font-size:1rem;padding:.25rem;border-radius:6px} .acts button:hover{background:#f1f5f9}
      .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:1000}
      .modal{background:white;border-radius:16px;padding:2rem;width:400px;max-width:95vw} .modal h3{margin:0 0 1.5rem;font-size:1.2rem;color:#1e293b}
      .fg{margin-bottom:1rem} .fg label{display:block;font-size:.85rem;font-weight:600;color:#475569;margin-bottom:.4rem}
      .fg input{width:100%;padding:.7rem .9rem;border:2px solid #e2e8f0;border-radius:8px;font-size:.9rem;outline:none;box-sizing:border-box} .fg input:focus{border-color:#4f46e5}
      .form-actions{display:flex;justify-content:flex-end;gap:.75rem;margin-top:1rem}
    `]
  })
  class GenericCrudComponent implements OnInit {
    items: any[] = [];
    showForm = false; editMode = false;
    form: any = {};
    constructor(private http: HttpClient) {}
    ngOnInit() { this.load(); }
    load() { this.http.get<any[]>(`${API}/${apiPath}`).subscribe(d => this.items = d); }
    openNew() { this.editMode = false; this.form = {}; this.showForm = true; }
    edit(item: any) { this.form = {...item}; this.editMode = true; this.showForm = true; }
    save() { (this.editMode ? this.http.put(`${API}/${apiPath}`, this.form) : this.http.post(`${API}/${apiPath}`, this.form)).subscribe(() => { this.load(); this.closeForm(); }); }
    del(id: number) { if (confirm('Supprimer ?')) this.http.delete(`${API}/${apiPath}/${id}`).subscribe(() => this.load()); }
    closeForm() { this.showForm = false; }
  }
  return GenericCrudComponent;
}

export const DomainesComponent = makeCrudComponent('domaines', 'Domaines', '🏷️', 'Libellé', 'libelle');
export const StructuresComponent = makeCrudComponent('structures', 'Structures', '🏢', 'Libellé', 'libelle');
export const ProfilsComponent = makeCrudComponent('profils', 'Profils', '🎖️', 'Libellé', 'libelle');
