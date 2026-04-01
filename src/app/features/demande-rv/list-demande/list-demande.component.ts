import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DemandeListRv, StatutDemande } from '../../../models/demande.model';

@Component({
  selector: 'app-list-demande',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
})
export class ListDemandeComponent {

  // Données
  allDemandes: DemandeListRv[] = [
    { id: 1, specialite: 'Cardiologue', dateDemande: new Date('2024-01-25'), heure: '14:30', statut: StatutDemande.EN_ATTENTE },
    { id: 2, specialite: 'Dermatologue', dateDemande: new Date('2024-01-20'), heure: '10:00', statut: StatutDemande.ACCEPTE },
    { id: 3, specialite: 'Médecin Généraliste', dateDemande: new Date('2024-01-18'), heure: '16:00', statut: StatutDemande.REFUSE },
    { id: 4, specialite: 'Cardiologue', dateDemande: new Date('2024-02-01'), heure: '09:00', statut: StatutDemande.EN_ATTENTE },
    { id: 5, specialite: 'Dermatologue', dateDemande: new Date('2024-02-05'), heure: '11:30', statut: StatutDemande.ACCEPTE },
    { id: 6, specialite: 'Médecin Généraliste', dateDemande: new Date('2024-02-10'), heure: '15:00', statut: StatutDemande.EN_ATTENTE },
    { id: 7, specialite: 'Cardiologue', dateDemande: new Date('2024-02-15'), heure: '08:30', statut: StatutDemande.REFUSE },
  ];

  // Filtres
  filtreStatut: string = '';
  filtreSpecialite: string = '';

  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 3;

  // Détail sélectionné
  selectedDemande: DemandeListRv | null = null;

  // Filtrage + pagination
  get demandesFiltrees(): DemandeListRv[] {
    return this.allDemandes.filter(d => {
      const matchStatut = this.filtreStatut ? d.statut === this.filtreStatut : true;
      const matchSpecialite = this.filtreSpecialite ? d.specialite.toLowerCase().includes(this.filtreSpecialite.toLowerCase()) : true;
      return matchStatut && matchSpecialite;
    });
  }

  get demandesPaginees(): DemandeListRv[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.demandesFiltrees.slice(start, start + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.demandesFiltrees.length / this.itemsPerPage);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  // Actions
  onFiltreChange(): void {
    this.currentPage = 1;
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  voirDemande(demande: DemandeListRv): void {
    this.selectedDemande = demande;
  }

  fermerDetail(): void {
    this.selectedDemande = null;
  }

  trackByDemande(index: number, demande: DemandeListRv): number {
    return demande.id;
  }

  getStatutClass(statut: StatutDemande): string {
    switch (statut) {
      case StatutDemande.EN_ATTENTE: return 'bg-warning';
      case StatutDemande.ACCEPTE: return 'bg-success';
      case StatutDemande.REFUSE: return 'bg-danger';
      default: return '';
    }
  }
}
