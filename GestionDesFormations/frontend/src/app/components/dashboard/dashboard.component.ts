import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormationService } from '../../services/formation.service';
import { ParticipantService } from '../../services/participant.service';
import { Formation } from '../../models/formation';
import { Participant } from '../../models/participant';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  formations: Formation[] = [];
  participants: Participant[] = [];
  totalBudget = 0;
  budgetMoyen = 0;
  budgetUtilisation = 68;
  tauxInscription = 76;

  // Données pour le graphique Formations par domaine
  barData = [
    { label: 'Mgmt', val: 8, color: '#1E40AF' },
    { label: 'Info.', val: 6, color: '#3B82F6' },
    { label: 'Langues', val: 4, color: '#10B981' },
    { label: 'RH', val: 3, color: '#F59E0B' },
    { label: 'Finance', val: 3, color: '#8B5CF6' }
  ];
  maxVal = 8;

  // Propriétés pour le graphique Chiffre d'affaires
  dateDebut: string = '';
  dateFin: string = '';
  caData: any[] = [];
  caMax: number = 1;
  caTotal: number = 0;

  // Propriétés pour le graphique Participants par formation
  participantsParFormation: any[] = [];
  maxParticipants: number = 1;
  totalParticipantsFormations: number = 0;

  constructor(
    private formationService: FormationService,
    private participantService: ParticipantService
  ) {}

  ngOnInit(): void {
    this.formationService.getAllFormations().subscribe({
      next: (data) => {
        this.formations = data;
        this.calculateBudgets();
        this.calculerParticipantsParFormation();
      },
      error: (err) => console.error('Erreur formations:', err)
    });

    this.participantService.getParticipants().subscribe({
      next: (data) => {
        this.participants = data;
      },
      error: (err) => console.error('Erreur participants:', err)
    });
  }

  calculateBudgets(): void {
    if (this.formations.length > 0) {
      const sum = this.formations.reduce((acc, f) => acc + (f.budget || 0), 0);
      this.totalBudget = sum / 1000;
      this.budgetMoyen = Math.round(sum / this.formations.length);
    }
  }

  getBadgeClass(domaine: string): string {
    const classes: {[key: string]: string} = {
      'Management': 'badge-blue',
      'Informatique': 'badge-warn',
      'Langues': 'badge-gray',
      'RH': 'badge-green',
      'Finance': 'badge-purple'
    };
    return classes[domaine] || 'badge-gray';
  }

  getStatusClass(statut: string): string {
    const classes: {[key: string]: string} = {
      'Actif': 'badge-green',
      'Planifié': 'badge-warn',
      'Complet': 'badge-red'
    };
    return classes[statut] || 'badge-gray';
  }

  // Méthode pour le graphique Chiffre d'affaires
  calculerCA(): void {
    if (!this.dateDebut || !this.dateFin) {
      console.warn('Veuillez sélectionner une période');
      return;
    }

    // Simulation de données par mois
    const mois = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
    const start = new Date(this.dateDebut);
    const end = new Date(this.dateFin);
    const startMonth = start.getMonth();
    const endMonth = end.getMonth();
    const startYear = start.getFullYear();
    const endYear = end.getFullYear();

    this.caData = [];
    let total = 0;

    for (let year = startYear; year <= endYear; year++) {
      const monthStart = (year === startYear) ? startMonth : 0;
      const monthEnd = (year === endYear) ? endMonth : 11;

      for (let month = monthStart; month <= monthEnd; month++) {
        // Simulation de CA entre 5000 et 30000 DT
        const montant = Math.floor(Math.random() * (30000 - 5000 + 1) + 5000);
        total += montant;
        this.caData.push({
          periode: `${mois[month]} ${year}`,
          montant: montant / 1000 // Convertir en K
        });
      }
    }

    this.caTotal = total;
    this.caMax = Math.max(...this.caData.map(d => d.montant), 1);
  }

  // Méthode pour le graphique Participants par formation
  calculerParticipantsParFormation(): void {
    const couleurs = ['#1E40AF', '#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444', '#06B6D4', '#EC4899'];

    this.participantsParFormation = this.formations.map((f, index) => ({
      titre: f.titre,
      nbParticipants: f.inscrits,
      couleur: couleurs[index % couleurs.length]
    }));

    this.maxParticipants = Math.max(...this.participantsParFormation.map(p => p.nbParticipants), 1);
    this.totalParticipantsFormations = this.participantsParFormation.reduce((sum, p) => sum + p.nbParticipants, 0);
  }
}
