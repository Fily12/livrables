import { RendezVous } from './rv.model';

export interface DossierMedical {
  id: number;
  patientId: number;
  groupeSanguin: string;
  allergies: string[];
  antecedents: string[];
  rendezVous: RendezVous[];
}
