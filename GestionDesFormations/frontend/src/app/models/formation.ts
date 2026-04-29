export interface Formation {
  id: number;
  titre: string;
  domaine: string;
  formateur: string;
  duree: string;
  budget: number;
  inscrits: number;
  capaciteMax: number;
  annee: number;
  statut: string;
  description?: string;
}

export class FormationDTO {
}
