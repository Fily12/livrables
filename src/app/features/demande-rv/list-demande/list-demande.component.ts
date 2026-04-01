import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, Subscription } from 'rxjs';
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

  // Filtre observable (pipe depuis le service)
  demandesFiltrees$!: Observable<DemandeListRv[]>;

  // Pagination locale
  allFiltered: DemandeListRv[] = [];
  currentPage = 1;
  itemsPerPage = 3;
  selectedDemande: DemandeListRv | null = null;

  // Valeurs des filtres (two-way binding)
  filtreStatut = '';
  filtreSpecialite = '';

  private sub!: Subscription;

  // Injection de dépendance via constructeur
  constructor(private demandeService: DemandeService) {}

  ngOnInit(): void {
    // Chargement initial
    this.demandeService.getAll().subscribe();

    // Filtre observable : le service gère le combineLatest
    this.demandesFiltrees$ = this.demandeService.getFiltered();

    // Subscription pour la pagination
    this.sub = this.demandesFiltrees$.subscribe(data => {
      this.allFiltered = data;
      this.currentPage = 1;
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  get demandesPaginees(): DemandeListRv[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.allFiltered.slice(start, start + this.itemsPerPage);
  }

  // Filtre : délègue au service (Observable mis à jour automatiquement)
  onFiltreStatutChange(): void {
    this.demandeService.setFiltreStatut(this.filtreStatut);
  }

  onFiltreSpecialiteChange(): void {
    this.demandeService.setFiltreSpecialite(this.filtreSpecialite);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
  }

  voirDemande(demande: DemandeListRv): void {
    this.selectedDemande = demande;
  }

  fermerModal(): void {
    this.selectedDemande = null;
  }

  getStatutClass(statut: StatutDemande): string {
    switch (statut) {
      case StatutDemande.EN_ATTENTE: return 'bg-warning';
      case StatutDemande.ACCEPTE:    return 'bg-success';
      case StatutDemande.REFUSE:     return 'bg-danger';
      default: return '';
    }
  }

  trackByDemande(index: number, demande: DemandeListRv): number {
    return demande.id;
  }
}
