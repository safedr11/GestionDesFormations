// src/app/models/dashboard-stats.ts

export interface KpiStats {
  totalFormations: number;
  budgetTotal: number;
  totalParticipants: number;
  totalFormateurs: number;
}

export interface DomaineChart {
  domaine: string;
  count: number;
  budget: number;
}

export interface FormateurChart {
  type: 'INTERNE' | 'EXTERNE';
  count: number;
}

export interface ParticipantsParFormation {
  formationId: number;
  titre: string;
  nombreParticipants: number;
}

export interface ChiffreAffairesPoint {
  date: string;       // 'YYYY-MM-DD'
  montant: number;
}

export interface CaParPeriodeRequest {
  dateDebut: string;  // 'YYYY-MM-DD'
  dateFin: string;
}

export interface DashboardStats {
  kpi: KpiStats;
  formationsParDomaine: DomaineChart[];
  formateursParType: FormateurChart[];
  participantsParFormation: ParticipantsParFormation[];
}
