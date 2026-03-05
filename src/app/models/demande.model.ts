export interface DemandeListRv {
  id: number;
  specialite: string;
  dateDemande: Date;
  heure: string;
  statut: StatutDemande;
}

export enum StatutDemande {
  EN_ATTENTE = 'En attente',
  ACCEPTE = 'Accepté',
  REFUSE = 'Refusé'
}
