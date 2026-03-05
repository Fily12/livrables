import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DemandeListRv, StatutDemande } from '../../../models/demande.model';

@Component({
  selector: 'app-list-demande',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
})
export class ListDemandeComponent {
  demandes: DemandeListRv[] = [
    {
      id: 1,
      specialite: 'Cardiologue',
      dateDemande: new Date('2024-01-25'),
      heure: '14:30',
      statut: StatutDemande.EN_ATTENTE
    },
    {
      id: 2,
      specialite: 'Dermatologue',
      dateDemande: new Date('2024-01-20'),
      heure: '10:00',
      statut: StatutDemande.ACCEPTE
    },
    {
      id: 3,
      specialite: 'Médecin Généraliste',
      dateDemande: new Date('2024-01-18'),
      heure: '16:00',
      statut: StatutDemande.REFUSE
    }
  ];

  trackByDemande(index: number, demande: DemandeListRv): number {
    return demande.id;
  }

  getStatutClass(statut: StatutDemande): string {
    switch(statut) {
      case StatutDemande.EN_ATTENTE: return 'bg-warning';
      case StatutDemande.ACCEPTE: return 'bg-success';
      case StatutDemande.REFUSE: return 'bg-danger';
      default: return '';
    }
  }
}
