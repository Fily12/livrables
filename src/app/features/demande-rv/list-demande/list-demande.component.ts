import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { DemandeListRv, StatutDemande } from '../../../models/demande.model';
import { DemandeService } from '../../../services/demande.service';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { ModalDetailComponent } from '../../../shared/components/modal-detail/modal-detail.component';

@Component({
  selector: 'app-list-demande',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule, PaginationComponent, ModalDetailComponent],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
})
export class ListDemandeComponent implements OnInit, OnDestroy {

  allDemandes: DemandeListRv[] = [];
  filtreStatut: string = '';
  filtreSpecialite: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 3;
  selectedDemande: DemandeListRv | null = null;

  private sub!: Subscription;

  constructor(private demandeService: DemandeService) {}

  ngOnInit(): void {
    // Observable subscription
    this.sub = this.demandeService.getAll().subscribe(data => {
      this.allDemandes = data;
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  get demandesFiltrees(): DemandeListRv[] {
    return this.allDemandes.filter(d => {
      const matchStatut = this.filtreStatut ? d.statut === this.filtreStatut : true;
      const matchSpecialite = this.filtreSpecialite ? d.specialite === this.filtreSpecialite : true;
      return matchStatut && matchSpecialite;
    });
  }

  get demandesPaginees(): DemandeListRv[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.demandesFiltrees.slice(start, start + this.itemsPerPage);
  }

  // Communication parent → enfant via EventEmitter (pageChange)
  onPageChange(page: number): void {
    this.currentPage = page;
  }

  onFiltreChange(): void {
    this.currentPage = 1;
  }

  // Communication parent → enfant (Input demande)
  voirDemande(demande: DemandeListRv): void {
    this.selectedDemande = demande;
  }

  // Communication enfant → parent via EventEmitter (fermer)
  fermerModal(): void {
    this.selectedDemande = null;
  }

  getStatutClass(statut: StatutDemande): string {
    switch (statut) {
      case StatutDemande.EN_ATTENTE: return 'bg-warning';
      case StatutDemande.ACCEPTE: return 'bg-success';
      case StatutDemande.REFUSE: return 'bg-danger';
      default: return '';
    }
  }

  trackByDemande(index: number, demande: DemandeListRv): number {
    return demande.id;
  }
}
