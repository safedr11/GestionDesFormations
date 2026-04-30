import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

const API = 'http://localhost:8080/api';

@Component({
  selector: 'app-formations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-wrapper">
      <div class="page-header">
        <div class="header-left">
          <div class="header-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
          </div>
          <div>
            <h1>Formations</h1>
            <p>Gestion des formations du centre</p>
          </div>
        </div>
        <button class="btn-primary" (click)="openNew()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Nouvelle formation
        </button>
      </div>

      <!-- MODAL FORM -->
      <div class="modal-overlay" *ngIf="showForm" (click)="closeForm()">
        <div class="modal" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3>{{ editMode ? 'Modifier' : 'Nouvelle' }} Formation</h3>
            <button class="modal-close" (click)="closeForm()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <form (ngSubmit)="save()">
            <div class="form-row">
              <div class="fg">
                <label>Titre de la formation <span class="req">*</span></label>
                <input type="text" [(ngModel)]="form.titre" name="titre" placeholder="ex: Java Spring Boot" required>
              </div>
            </div>
            <div class="form-row">
            <div class="fg">
              <label>Domaine</label>
              <select [(ngModel)]="form.domaine" name="domaine">
                <option [ngValue]="null">-- Choisir --</option>
                <option *ngFor="let d of domaines" [ngValue]="d">{{ d.libelle }}</option>
              </select>
            </div>
            <div class="fg">
              <label>Formateur</label>
              <select [(ngModel)]="form.formateur" name="formateur">
                <option [ngValue]="null">-- Choisir --</option>
                <option *ngFor="let f of formateurs" [ngValue]="f">{{ f.nom }} {{ f.prenom }}</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="fg">
              <label>Date Début <span class="req">*</span></label>
              <input type="date" [(ngModel)]="form.dateDebut" name="dateDebut" required>
            </div>
            <div class="fg">
              <label>Date Fin <span class="req">*</span></label>
              <input type="date" [(ngModel)]="form.dateFin" name="dateFin" required>
            </div>
          </div>

          <div class="form-row">
            <div class="fg">
              <label>Nombre de places <span class="req">*</span></label>
              <input type="number" [(ngModel)]="form.nbPlaces" name="nbPlaces" placeholder="ex: 20" required>
            </div>
            <div class="fg">
              <label>Budget (TND)</label>
              <input type="number" [(ngModel)]="form.budget" name="budget">
            </div>
          </div>

          <div class="form-row">
            <div class="fg">
              <label>Statut</label>
              <select [(ngModel)]="form.statut" name="statut">
                <option value="PLANIFIEE">PLANIFIEE</option>
                <option value="EN_COURS">EN_COURS</option>
                <option value="TERMINEE">TERMINEE</option>
                <option value="ANNULEE">ANNULEE</option>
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
        <div class="search-wrap">
        <span class="search-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </span>
          <input class="search" type="text" [(ngModel)]="q" placeholder="Rechercher par titre ou domaine...">
        </div>
        <table>
          <thead>
          <tr>
            <th>Titre</th><th>Période</th><th>Domaine</th><th>Formateur</th><th>Statut</th><th>Places</th><th>Actions</th><th>Détails</th>
          </tr>
          </thead>
          <tbody>
          <ng-container *ngFor="let f of filtered()">
          <tr>
            <td><strong>{{ f.titre }}</strong></td>
            <td>
              <div class="period-cell">
                <span class="p-date">{{ f.dateDebut | date:'dd/MM' }}</span>
                <span class="p-sep">→</span>
                <span class="p-date">{{ f.dateFin | date:'dd/MM/yy' }}</span>
              </div>
            </td>
            <td>
              <span class="domain-tag" *ngIf="f.domaine?.libelle">{{ f.domaine.libelle }}</span>
              <span class="none-tag" *ngIf="!f.domaine?.libelle">—</span>
            </td>
            <td>
              <div class="formateur-cell" *ngIf="f.formateur">
                <div class="f-mini-avatar">{{ f.formateur.nom.charAt(0) }}{{ f.formateur.prenom.charAt(0) }}</div>
                <span>{{ f.formateur.nom }} {{ f.formateur.prenom }}</span>
              </div>
              <span class="none-tag" *ngIf="!f.formateur">Aucun</span>
            </td>
            <td><span class="badge" [class]="'b-'+f.statut?.toLowerCase()">{{ f.statut }}</span></td>
            <td>
              <div class="places-badge" [class.full]="f.inscriptionsCount >= f.nbPlaces">
                <span class="cur">{{ f.inscriptionsCount || 0 }}</span>
                <span class="sep">/</span>
                <span class="max">{{ f.nbPlaces }}</span>
              </div>
            </td>
            <td class="acts">
              <button class="act-btn edit" (click)="edit(f)" title="Modifier">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              <button class="act-btn del" (click)="del(f.id)" title="Supprimer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
              </button>
            </td>
            <td>
              <div class="inscrits-cell">
                <button class="btn-quick-add" (click)="$event.stopPropagation(); openAssignModal(f)" 
                        [disabled]="f.inscriptionsCount >= f.nbPlaces"
                        [title]="f.inscriptionsCount >= f.nbPlaces ? 'Formation complète' : 'Inscrire un participant'">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </button>
                <button class="btn-view-participants" (click)="toggleExpand(f)" [class.active]="expandedId === f.id">
                  <svg *ngIf="expandedId !== f.id" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 13l5 5 5-5M7 6l5 5 5-5"/></svg>
                  <svg *ngIf="expandedId === f.id" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 11l5-5 5 5M7 18l5-5 5 5"/></svg>
                  <span>{{ expandedId === f.id ? 'Masquer' : 'Voir' }}</span>
                </button>
              </div>
            </td>
          </tr>

          <tr *ngIf="expandedId === f.id" class="expand-row">
            <td colspan="8">
              <div class="expand-content" [class.open]="expandedId === f.id">
                <div class="details-grid">
                  <div class="details-section info-panel">
                    <div class="section-title">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                      <span>Informations</span>
                    </div>
                    <div class="info-card">
                      <div class="info-item">
                        <span class="info-label">Budget</span>
                        <span class="info-val">{{ f.budget | number:'1.0-0' }} TND</span>
                      </div>
                      <div class="info-item">
                        <span class="info-label">Année</span>
                        <span class="info-val">{{ f.annee }}</span>
                      </div>
                      <div class="info-item">
                        <span class="info-label">Domaine</span>
                        <span class="info-val">{{ f.domaine?.libelle || '—' }}</span>
                      </div>
                    </div>

                    <div class="section-title mt">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      <span>Formateur assigné</span>
                    </div>
                    <div class="assigned-formateur" *ngIf="f.formateur">
                      <div class="f-avatar">{{ f.formateur.nom.charAt(0) }}{{ f.formateur.prenom.charAt(0) }}</div>
                      <div class="f-info">
                        <div class="f-name">{{ f.formateur.nom }} {{ f.formateur.prenom }}</div>
                        <div class="f-email">{{ f.formateur.email }}</div>
                        <div class="f-type-tag" [class.interne]="f.formateur.type === 'INTERNE'">{{ f.formateur.type }}</div>
                      </div>
                    </div>
                    <div class="no-formateur" *ngIf="!f.formateur">
                      <p>Aucun formateur assigné.</p>
                      <button class="btn-assign-f" (click)="edit(f)">Assigner</button>
                    </div>
                  </div>

                  <div class="details-section participants-section">
                    <div class="participants-header">
                      <div class="ph-left">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                        <span>Participants inscrits : {{ participants.length }}</span>
                      </div>
                      <button class="btn-add-p" (click)="openAssignModal(f)">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                        Ajouter un participant
                      </button>
                    </div>
                    <div *ngIf="loadingParticipants" class="expand-loading">Chargement des participants...</div>
                    <div *ngIf="!loadingParticipants && participants.length === 0" class="expand-empty">Aucun participant n'est encore inscrit à cette formation.</div>
                    <div class="participants-grid" *ngIf="!loadingParticipants && participants.length > 0">
                      <div class="participant-card" *ngFor="let p of participants">
                        <div class="p-avatar">{{ p.participant?.nom?.charAt(0) }}{{ p.participant?.prenom?.charAt(0) }}</div>
                        <div class="p-info">
                          <div class="p-name">{{ p.participant?.nom }} {{ p.participant?.prenom }}</div>
                          <div class="p-struct">{{ p.participant?.structure?.libelle || 'Pas de structure' }}</div>
                        </div>
                        <button class="btn-del-p" (click)="delInscription(p.id)" title="Désinscrire">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </td>
          </tr>
          </ng-container>
          <tr *ngIf="!filtered().length">
            <td colspan="8" class="empty">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              Aucune formation trouvée
            </td>
          </tr>
          </tbody>
        </table>
      </div>

      <!-- Modal Attribution Participant -->
      <div class="modal-overlay" *ngIf="showAssignModal" (click)="showAssignModal = false">
        <div class="modal assign-modal" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3>Inscrire un participant</h3>
            <button class="modal-close" (click)="showAssignModal = false">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <p class="assign-desc">Sélectionnez un participant à ajouter à la formation <strong>{{ currentFormation?.titre }}</strong></p>
          
          <div class="full-warning" *ngIf="currentFormation?.inscriptionsCount >= currentFormation?.nbPlaces">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01"/></svg>
            <span>Attention: Cette formation a atteint sa capacité maximale ({{ currentFormation?.nbPlaces }} places).</span>
          </div>

          <div class="fg">
            <label>Choisir le participant</label>
            <select [(ngModel)]="selectedParticipantId" name="part" [disabled]="loadingParticipants || currentFormation?.inscriptionsCount >= currentFormation?.nbPlaces">
              <option [ngValue]="null">{{ loadingParticipants ? 'Chargement...' : '-- Sélectionner --' }}</option>
              <option *ngFor="let p of getAvailableParticipants()" [ngValue]="p.id">
                {{ p.nom }} {{ p.prenom }} ({{ p.email }})
              </option>
            </select>
          </div>
          
          <div class="form-actions">
            <button type="button" class="btn-sec" (click)="showAssignModal = false">Annuler</button>
            <button type="button" class="btn-primary" [disabled]="!selectedParticipantId || currentFormation?.inscriptionsCount >= currentFormation?.nbPlaces" (click)="assignParticipant()">
              Inscrire maintenant
            </button>
          </div>
        </div>
      </div>
    </div>`,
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
      font-size: 0.85rem; display: flex; align-items: center; gap: 0.5rem;
      font-family: 'Sora', sans-serif; transition: all 0.2s;
      box-shadow: 0 4px 14px rgba(16,185,129,0.2);
    }
    .btn-primary svg { width: 14px; height: 14px; }
    .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }

    .btn-sec {
      background: #f1f5f9; color: #64748b; border: 1px solid #e2e8f0;
      padding: 0.7rem 1.25rem; border-radius: 10px; font-weight: 600; cursor: pointer;
      font-family: 'Sora', sans-serif; font-size: 0.85rem; transition: background 0.2s;
    }
    .btn-sec:hover { background: #e2e8f0; }

    .card {
      background: white; border-radius: 16px; padding: 1.5rem;
      border: 1px solid #e2e8f0; box-shadow: 0 4px 12px rgba(0,0,0,0.03);
    }

    .search-wrap {
      position: relative; margin-bottom: 1.25rem;
    }
    .search-icon {
      position: absolute; left: 0.9rem; top: 50%; transform: translateY(-50%);
      color: #94a3b8; display: flex;
    }
    .search-icon svg { width: 16px; height: 16px; }
    .search {
      width: 100%; padding: 0.72rem 1rem 0.72rem 2.5rem;
      background: #f8fafc; border: 1.5px solid #e2e8f0;
      border-radius: 10px; font-size: 0.88rem; outline: none;
      box-sizing: border-box; color: #1e293b; font-family: 'Sora', sans-serif;
      transition: all 0.2s;
    }
    .search::placeholder { color: #94a3b8; }
    .search:focus { border-color: #10b981; background: white; box-shadow: 0 0 0 3px rgba(99,102,241,0.1); }

    table { width: 100%; border-collapse: collapse; }
    th {
      text-align: left; font-size: 0.68rem; color: #94a3b8;
      text-transform: uppercase; letter-spacing: 0.07em;
      padding: 0.5rem 0.75rem; border-bottom: 1px solid #f1f5f9;
    }
    td {
      padding: 0.8rem 0.75rem; font-size: 0.84rem; color: #475569;
      border-bottom: 1px solid #f8fafc;
    }
    td strong { color: #1e293b; font-weight: 600; }
    tr:hover td { background: #f8fafc; }

    .domain-tag {
      background: #ecfdf5; color: #10b981;
      padding: 0.2rem 0.6rem; border-radius: 6px; font-size: 0.75rem; font-weight: 600;
    }
    .none-tag { color: #cbd5e1; }

    .badge { padding: 0.22rem 0.65rem; border-radius: 999px; font-size: 0.72rem; font-weight: 600; }
    .b-planifiee { background: #fffbeb; color: #d97706; }
    .b-en_cours  { background: #f0fdf4; color: #059669; }
    .b-terminee  { background: #ecfdf5; color: #10b981; }
    .b-annulee   { background: #fef2f2; color: #dc2626; }

    .empty {
      text-align: center; color: #94a3b8; padding: 3rem !important;
      font-size: 0.85rem; display: flex; flex-direction: column;
      align-items: center; gap: 0.5rem;
    }
    .empty svg { width: 32px; height: 32px; opacity: 0.4; }

    .acts { display: flex; gap: 0.4rem; }
    .act-btn {
      width: 30px; height: 30px; border: none; cursor: pointer; border-radius: 8px;
      display: flex; align-items: center; justify-content: center; transition: all 0.18s;
    }
    .act-btn svg { width: 13px; height: 13px; }
    .act-btn.edit { background: #ecfdf5; color: #10b981; }
    .act-btn.edit:hover { background: #dcfce7; }
    .btn-view-participants {
      background: #ecfdf5; color: #10b981; border: 1.5px solid #dcfce7;
      padding: 0.4rem 0.75rem; border-radius: 8px; font-size: 0.75rem; font-weight: 700;
      display: flex; align-items: center; gap: 0.4rem; cursor: pointer; transition: all 0.2s;
      font-family: 'Sora', sans-serif;
    }
    .btn-view-participants svg { width: 14px; height: 14px; }
    .btn-view-participants:hover { background: #dcfce7; transform: translateY(-1px); }
    .btn-view-participants.active { background: #10b981; color: white; border-color: #10b981; }

    .inscrits-cell { display: flex; align-items: center; gap: 0.5rem; }
    .btn-quick-add {
      width: 28px; height: 28px; border-radius: 8px; border: 1.5px solid #d1fae5;
      background: white; color: #10b981; cursor: pointer; display: flex;
      align-items: center; justify-content: center; transition: all 0.2s;
    }
    .btn-quick-add svg { width: 14px; height: 14px; }
    .btn-quick-add:hover { background: #10b981; color: white; border-color: #10b981; }

    .formateur-cell { display: flex; align-items: center; gap: 0.5rem; }
    .f-mini-avatar { width: 24px; height: 24px; border-radius: 6px; background: #f1f5f9; color: #64748b; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: 700; }

    /* Accordion styles */
    .places-badge {
      display: inline-flex; align-items: center; gap: 2px;
      padding: 0.25rem 0.5rem; border-radius: 6px; background: #f1f5f9;
      font-size: 0.75rem; font-weight: 700; color: #475569;
    }
    .places-badge.full { background: #fee2e2; color: #ef4444; }
    .places-badge .sep { opacity: 0.4; margin: 0 1px; }
    .places-badge .cur { color: #10b981; }
    .places-badge.full .cur { color: #ef4444; }

    .period-cell { display: flex; flex-direction: column; gap: 2px; }
    .p-date { font-size: 0.8rem; font-weight: 600; color: #1e293b; white-space: nowrap; }
    .p-sep { font-size: 0.7rem; color: #94a3b8; font-weight: 400; line-height: 1; margin-left: 2px; }

    .expand-row td { padding: 0; background: #fdfdfd; border-bottom: 1px solid #e2e8f0; }
    .expand-content { max-height: 0; overflow: hidden; transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1); padding: 0 1.5rem; }
    .expand-content.open { max-height: 800px; padding: 1.5rem; }
    
    .details-grid { display: grid; grid-template-columns: 300px 1fr; gap: 2rem; }
    .details-section { display: flex; flex-direction: column; }
    .section-title { display: flex; align-items: center; gap: 0.6rem; color: #64748b; font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.75rem; }
    .section-title.mt { margin-top: 1.5rem; }
    .section-title svg { width: 14px; height: 14px; }

    .info-card { background: #f8fafc; padding: 1rem; border-radius: 12px; border: 1px solid #eef2f6; display: flex; flex-direction: column; gap: 0.75rem; }
    .info-item { display: flex; justify-content: space-between; align-items: center; }
    .info-label { font-size: 0.75rem; color: #64748b; }
    .info-val { font-size: 0.82rem; font-weight: 700; color: #1e293b; }

    .assigned-formateur { display: flex; align-items: center; gap: 1rem; background: white; padding: 1rem; border-radius: 12px; border: 1px solid #eef2f6; box-shadow: 0 2px 4px rgba(0,0,0,0.02); }
    .f-avatar { width: 44px; height: 44px; border-radius: 10px; background: #ecfdf5; color: #10b981; display: flex; align-items: center; justify-content: center; font-size: 0.9rem; font-weight: 700; flex-shrink: 0; }
    .f-name { font-size: 0.88rem; font-weight: 700; color: #1e293b; }
    .f-email { font-size: 0.7rem; color: #64748b; margin: 1px 0 4px; }
    .f-type-tag { display: inline-block; padding: 2px 6px; border-radius: 4px; font-size: 0.6rem; font-weight: 700; background: #f1f5f9; color: #64748b; text-transform: uppercase; }
    .f-type-tag.interne { background: #dcfce7; color: #15803d; }
    
    .no-formateur { padding: 1.25rem; border: 1.5px dashed #e2e8f0; border-radius: 12px; text-align: center; background: #fafafa; }
    .no-formateur p { font-size: 0.75rem; color: #94a3b8; margin: 0 0 0.75rem; }
    .btn-assign-f { background: white; border: 1px solid #e2e8f0; padding: 0.4rem 0.8rem; border-radius: 6px; font-size: 0.7rem; font-weight: 600; cursor: pointer; color: #475569; transition: all 0.2s; }
    .btn-assign-f:hover { background: #f8fafc; border-color: #cbd5e1; }

    .participants-header { display: flex; align-items: center; justify-content: space-between; gap: 0.6rem; margin-bottom: 1rem; }
    .ph-left { display: flex; align-items: center; gap: 0.6rem; color: #10b981; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; }
    .ph-left svg { width: 14px; height: 14px; }

    .btn-add-p {
      background: white; border: 1px solid #d1fae5; color: #10b981;
      padding: 0.35rem 0.7rem; border-radius: 8px; font-size: 0.72rem;
      font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 0.4rem;
      transition: all 0.2s;
    }
    .btn-add-p svg { width: 12px; height: 12px; }
    .btn-add-p:hover { background: #10b981; color: white; border-color: #10b981; }
    
    .participants-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 0.75rem; }
    .participant-card { display: flex; align-items: center; gap: 0.75rem; background: white; padding: 0.6rem 0.85rem; border-radius: 12px; border: 1px solid #eef2f6; box-shadow: 0 2px 4px rgba(0,0,0,0.01); }
    .p-avatar { width: 32px; height: 32px; border-radius: 8px; background: #ecfdf5; color: #10b981; display: flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: 700; flex-shrink: 0; }
    .p-name { font-size: 0.8rem; font-weight: 600; color: #1e293b; }
    .p-struct { font-size: 0.68rem; color: #94a3b8; margin-top: 1px; }
    
    .btn-del-p {
      width: 24px; height: 24px; border-radius: 6px; border: none; background: transparent;
      color: #cbd5e1; cursor: pointer; display: flex; align-items: center; justify-content: center;
      margin-left: auto; transition: all 0.2s;
    }
    .btn-del-p svg { width: 12px; height: 12px; }
    .btn-del-p:hover { background: #fee2e2; color: #ef4444; }
    
    .expand-loading, .expand-empty { padding: 2rem; text-align: center; color: #94a3b8; font-size: 0.82rem; font-style: italic; }

    .modal-overlay {
      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.5);
      display: flex; align-items: center; justify-content: center; z-index: 1000;
      backdrop-filter: blur(4px);
    }
    .modal {
      background: white; border-radius: 20px; padding: 2rem;
      width: 580px; max-width: 95vw;
      border: 1px solid #e2e8f0;
      box-shadow: 0 25px 50px -12px rgba(0,0,0,0.1);
      animation: slideUp 0.25s ease;
    }
    @keyframes slideUp { from { opacity:0; transform: translateY(16px); } to { opacity:1; transform: translateY(0); } }

    .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .modal-header h3 { margin: 0; font-size: 1.1rem; font-weight: 700; color: #1e293b; }
    .modal-close {
      width: 30px; height: 30px; border-radius: 8px; border: none;
      background: #f1f5f9; color: #64748b; cursor: pointer;
      display: flex; align-items: center; justify-content: center; transition: all 0.18s;
    }
    .modal-close svg { width: 14px; height: 14px; }
    .modal-close:hover { background: #fee2e2; color: #ef4444; }

    .assign-modal { width: 480px!important; }
    .assign-desc { font-size: 0.85rem; color: #64748b; margin-bottom: 1.5rem; line-height: 1.5; }
    .assign-desc strong { color: #1e293b; }

    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .fg { margin-bottom: 1rem; }
    .fg label { display: block; font-size: 0.78rem; font-weight: 600; color: #64748b; margin-bottom: 0.4rem; text-transform: uppercase; letter-spacing: 0.05em; }
    .req { color: #ef4444; }
    .fg input, .fg select {
      width: 100%; padding: 0.7rem 0.9rem;
      background: white; border: 1.5px solid #e2e8f0;
      border-radius: 10px; font-size: 0.88rem; outline: none; box-sizing: border-box;
      color: #1e293b; font-family: 'Sora', sans-serif; transition: all 0.2s;
    }
    .fg input:focus, .fg select:focus { border-color: #10b981; box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1); }
    .fg select option { background: white; }
    .form-actions { display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1rem; }

    .full-warning {
      background: #fff1f2; color: #e11d48; padding: 0.85rem; border-radius: 10px;
      display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.5rem;
      font-size: 0.82rem; border: 1px solid #fda4af;
    }
    .full-warning svg { width: 18px; height: 18px; flex-shrink: 0; }

    .btn-quick-add:disabled { opacity: 0.5; cursor: not-allowed; background: #f1f5f9; color: #94a3b8; }
  `]
})
export class FormationsComponent implements OnInit {
  formations: any[] = [];
  domaines: any[] = [];
  formateurs: any[] = [];
  allParticipants: any[] = [];
  showForm = false; editMode = false; q = '';
  showAssignModal = false; selectedParticipantId: number | null = null; currentFormation: any = null;
  expandedId: number | null = null; loadingParticipants = false;
  participants: any[] = [];
  form: any = { titre:'', annee: new Date().getFullYear(), duree:1, budget:0, statut:'PLANIFIEE', domaine:null, formateur:null, dateDebut:'', dateFin:'', nbPlaces:20 };

  constructor(private http: HttpClient) {}
  ngOnInit() { 
    this.load(); 
    this.http.get<any[]>(`${API}/domaines`).subscribe(d => this.domaines = d);
    this.http.get<any[]>(`${API}/formateurs`).subscribe(d => this.formateurs = d);
    this.http.get<any[]>(`${API}/participants`).subscribe(d => this.allParticipants = d);
  }
  load() { this.http.get<any[]>(`${API}/formations`).subscribe(d => this.formations = d); }
  filtered() { return this.q ? this.formations.filter(f => (f.titre+(f.domaine?.libelle||'')).toLowerCase().includes(this.q.toLowerCase())) : this.formations; }
  openNew() { this.editMode = false; this.form = { titre:'', annee: new Date().getFullYear(), duree:1, budget:0, statut:'PLANIFIEE', domaine:null, formateur:null, dateDebut:'', dateFin:'', nbPlaces:20 }; this.showForm = true; }
  edit(f: any) { 
    this.form = {...f}; 
    // Convertir les dates pour l'input date
    if (this.form.dateDebut) this.form.dateDebut = new Date(this.form.dateDebut).toISOString().split('T')[0];
    if (this.form.dateFin) this.form.dateFin = new Date(this.form.dateFin).toISOString().split('T')[0];
    this.editMode = true; 
    this.showForm = true; 
  }
  save() { 
    if (this.form.dateDebut) {
      this.form.annee = new Date(this.form.dateDebut).getFullYear();
    }
    const req = this.editMode ? this.http.put(`${API}/formations`, this.form) : this.http.post(`${API}/formations`, this.form);
    req.subscribe({
      next: () => { this.load(); this.closeForm(); },
      error: (err) => {
        let msg = "Une erreur est survenue.";
        if (typeof err.error === 'string') msg = err.error;
        else if (err.error?.message) msg = err.error.message;
        else if (err.error) msg = JSON.stringify(err.error, null, 2);
        else msg = err.message;
        alert("Erreur de validation : \n" + msg);
      }
    });
  }
  del(id: number) { if (confirm('Supprimer cette formation ?')) this.http.delete(`${API}/formations/${id}`).subscribe(() => this.load()); }
  closeForm() { this.showForm = false; }

  toggleExpand(f: any) {
    if (this.expandedId === f.id) {
      this.expandedId = null;
      this.participants = [];
    } else {
      this.expandedId = f.id;
      this.loadingParticipants = true;
      this.http.get<any[]>(`${API}/inscriptions`).subscribe(data => {
        this.participants = data.filter(i => i.formation?.id === f.id);
        this.loadingParticipants = false;
      });
    }
  }

  getAvailableParticipants() {
    if (!this.allParticipants) return [];
    // Filtrer ceux qui ne sont pas déjà dans this.participants
    const enrolledIds = this.participants.map(i => i.participant?.id);
    return this.allParticipants.filter(p => !enrolledIds.includes(p.id));
  }

  openAssignModal(f: any) {
    this.currentFormation = f;
    this.selectedParticipantId = null;
    this.loadingParticipants = true;
    this.http.get<any[]>(`${API}/inscriptions`).subscribe(data => {
      this.participants = data.filter(i => i.formation?.id === f.id);
      this.loadingParticipants = false;
      this.showAssignModal = true;
    });
  }

  assignParticipant() {
    if (!this.selectedParticipantId || !this.currentFormation) return;
    const inscription = {
      formation: { id: this.currentFormation.id },
      participant: { id: this.selectedParticipantId },
      dateInscription: new Date().toISOString()
    };
    this.http.post(`${API}/inscriptions`, inscription).subscribe({
      next: () => {
        this.showAssignModal = false;
        this.expandedId = null; 
        this.toggleExpand(this.currentFormation);
      },
      error: (err) => {
        alert("Erreur : " + (err.error?.message || "Impossible d'inscrire le participant."));
      }
    });
  }

  delInscription(id: number) {
    if (confirm('Désinscrire ce participant ?')) {
      this.http.delete(`${API}/inscriptions/${id}`).subscribe(() => {
        // Recharger les participants de la formation actuelle
        const f = this.formations.find(x => x.id === this.expandedId);
        this.expandedId = null; 
        if(f) this.toggleExpand(f);
      });
    }
  }
}
