import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormationService } from '../../services/formation.service';
import { Formation } from '../../models/formation';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formations.component.html',
  styleUrls: ['./formations.component.css']
})
export class FormationsComponent implements OnInit {
  formations: Formation[] = [];
  formationsFiltrees: Formation[] = [];
  anneeFilter = 'all';
  domaineFilter = 'all';
  pageCourante = 1;
  itemsParPage = 5;

  // Propriétés pour le modal CRUD
  showFormModal = false;
  editMode = false;
  formData: Formation = this.initFormData();

  constructor(private formationService: FormationService) {}

  initFormData(): Formation {
    return {
      id: 0,
      titre: '',
      domaine: '',
      formateur: '',
      duree: '',
      budget: 0,
      inscrits: 0,
      capaciteMax: 15,
      annee: new Date().getFullYear(),
      statut: 'Planifié'
    };
  }

  ngOnInit(): void {
    this.loadFormations();
  }

  loadFormations(): void {
    this.formationService.getFormations().subscribe({
      next: (data) => {
        this.formations = data;
        this.filtrerFormations();
      },
      error: (err: unknown) => console.error('Erreur chargement:', err)
    });
  }

  get pages(): number[] {
    return Array(this.totalPages).fill(0).map((_, i) => i + 1);
  }

  get totalPages(): number {
    return Math.ceil(this.formationsFiltrees.length / this.itemsParPage);
  }

  get formationsPaginees(): Formation[] {
    const start = (this.pageCourante - 1) * this.itemsParPage;
    return this.formationsFiltrees.slice(start, start + this.itemsParPage);
  }

  filtrerFormations(): void {
    let filtered = [...this.formations];
    if (this.anneeFilter !== 'all') {
      filtered = filtered.filter(f => f.annee.toString() === this.anneeFilter);
    }
    if (this.domaineFilter !== 'all') {
      filtered = filtered.filter(f => f.domaine === this.domaineFilter);
    }
    this.formationsFiltrees = filtered;
    this.pageCourante = 1;
  }

  getBadgeClass(domaine: string): string {
    const classes: any = {
      'Management': 'badge-blue',
      'Informatique': 'badge-warn',
      'Langues': 'badge-gray',
      'RH': 'badge-green'
    };
    return classes[domaine] || 'badge-gray';
  }

  getProgressClass(formation: Formation): string {
    const taux = (formation.inscrits / formation.capaciteMax) * 100;
    if (taux >= 100) return 'danger';
    if (taux >= 80) return 'warning';
    return 'success';
  }

  // CREATE - Ouvrir modal pour nouvelle formation
  nouvelleFormation(): void {
    this.editMode = false;
    this.formData = this.initFormData();
    this.showFormModal = true;
  }

  // UPDATE - Ouvrir modal pour modifier
  modifier(formation: Formation): void {
    this.editMode = true;
    this.formData = { ...formation };
    this.showFormModal = true;
  }

  // SAVE (Create ou Update)
  saveFormation(): void {
    if (this.editMode) {
      this.formationService.updateFormation(this.formData).subscribe({
        next: () => {
          this.loadFormations();
          this.closeModal();
        },
        error: (err: unknown) => console.error('Erreur mise à jour:', err)
      });
    } else {
      this.formationService.addFormation(this.formData).subscribe({
        next: () => {
          this.loadFormations();
          this.closeModal();
        },
        error: (err: unknown) => console.error('Erreur ajout:', err)
      });
    }
  }

  // DELETE
  supprimer(id: number): void {
    if (confirm('Supprimer cette formation ?')) {
      this.formationService.deleteFormation(id).subscribe({
        next: () => this.loadFormations(),
        error: (err: unknown) => console.error('Erreur suppression:', err)
      });
    }
  }

  inscrire(formation: Formation): void {
    console.log('Inscrire à', formation.titre);
  }

  closeModal(): void {
    this.showFormModal = false;
    this.formData = this.initFormData();
  }

  pagePrecedente(): void {
    if (this.pageCourante > 1) this.pageCourante--;
  }

  pageSuivante(): void {
    if (this.pageCourante < this.totalPages) this.pageCourante++;
  }

  changerPage(page: number): void {
    this.pageCourante = page;
  }
}
