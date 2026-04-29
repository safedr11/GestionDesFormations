import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ParticipantService } from '../../services/participant.service';
import { Participant } from '../../models/participant';

@Component({
  selector: 'app-participants',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './participants.component.html',
  styleUrls: ['./participants.component.css']
})
export class ParticipantsComponent implements OnInit {
  participants: Participant[] = [];
  showFormModal = false;
  editMode = false;
  formData: Participant = this.initFormData();

  constructor(private participantService: ParticipantService) {}

  initFormData(): Participant {
    return {
      id: 0,
      nom: '',
      prenom: '',
      email: '',
      telephone: '',
      structure: 'Direction Générale',
      profil: 'Cadre',
      formations: [],
      initials: ''
    };
  }

  ngOnInit(): void {
    this.loadParticipants();
  }

  loadParticipants(): void {
    this.participantService.getParticipants().subscribe({
      next: (data) => {
        this.participants = data;
      },
      error: (err: unknown) => console.error('Erreur chargement:', err)
    });
  }

  getStructureClass(structure: string): string {
    const classes: any = {
      'Direction Générale': 'badge-blue',
      'RH': 'badge-warn',
      'Finance': 'badge-gray',
      'Informatique': 'badge-blue'
    };
    return classes[structure] || 'badge-gray';
  }

  // CREATE
  ajouterParticipant(): void {
    this.editMode = false;
    this.formData = this.initFormData();
    this.showFormModal = true;
  }

  // UPDATE
  modifier(participant: Participant): void {
    this.editMode = true;
    this.formData = { ...participant };
    this.showFormModal = true;
  }

  // SAVE (Create ou Update)
  enregistrerParticipant(): void {
    if (this.editMode) {
      this.participantService.updateParticipant(this.formData).subscribe({
        next: () => {
          this.loadParticipants();
          this.closeModal();
        },
        error: (err: unknown) => console.error('Erreur mise à jour:', err)
      });
    } else {
      this.participantService.addParticipant(this.formData).subscribe({
        next: () => {
          this.loadParticipants();
          this.closeModal();
        },
        error: (err: unknown) => console.error('Erreur ajout:', err)
      });
    }
  }

  // DELETE
  supprimer(id: number): void {
    if (confirm('Supprimer ce participant ?')) {
      this.participantService.deleteParticipant(id).subscribe({
        next: () => this.loadParticipants(),
        error: (err: unknown) => console.error('Erreur suppression:', err)
      });
    }
  }

  closeModal(): void {
    this.showFormModal = false;
    this.formData = this.initFormData();
  }
}
