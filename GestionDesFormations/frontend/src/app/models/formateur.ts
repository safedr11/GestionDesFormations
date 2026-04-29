export interface Formateur {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  type: 'INTERNE' | 'EXTERNE';
  employeur?: string;
  formations: number[];
}
