export enum StatutRv {
  CONFIRME  = 'Confirmé',
  EN_ATTENTE = 'En attente',
  ANNULE    = 'Annulé',
  REALISE   = 'Réalisé'
}

export enum TypeRv {
  CONSULTATION = 'Consultation',
  SUIVI        = 'Suivi',
  URGENCE      = 'Urgence',
  BILAN        = 'Bilan'
}

export interface Medicament {
  nom: string;
  dosage: string;
  duree: string;
}

export interface Ordonnance {
  id: number;
  date: string;
  medecin: string;
  medicaments: Medicament[];
}

export interface InfosConsultation {
  diagnostic: string;
  observations: string;
  tensionArterielle?: string;
  poids?: string;
  temperature?: string;
  prochainRv?: string;
}

export interface RendezVous {
  id: number;
  specialite: string;
  medecin: string;
  date: string;
  heure: string;
  statut: StatutRv;
  type: TypeRv;
  ordonnance?: Ordonnance;
  infosConsultation?: InfosConsultation;
}
