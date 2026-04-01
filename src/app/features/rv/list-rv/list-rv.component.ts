import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { RendezVous, StatutRv, TypeRv } from '../../../models/rv.model';
import { RvService } from '../../../services/rv.service';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';

@Component({
  selector: 'app-list-rv',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, PaginationComponent],
  templateUrl: './list-rv.component.html',
  styleUrl: './list-rv.component.css'
})
export class ListRvComponent implements OnInit, OnDestroy {

  allFiltered: RendezVous[] = [];
  currentPage   = 1;
  itemsPerPage  = 4;
  filtreStatut  = '';
  filtreType    = '';

  private sub!: Subscription;

  // Injection de dépendance via constructeur
  constructor(private rvService: RvService, private router: Router) {}

  ngOnInit(): void {
    this.rvService.getAll().subscribe();
    this.sub = this.rvService.getFiltered().subscribe(data => {
      this.allFiltered = data;
      this.currentPage = 1;
    });
  }

  ngOnDestroy(): void { this.sub.unsubscribe(); }

  get rvPagines(): RendezVous[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.allFiltered.slice(start, start + this.itemsPerPage);
  }

  onFiltreStatut(): void  { this.rvService.setFiltreStatut(this.filtreStatut); }
  onFiltreType(): void    { this.rvService.setFiltreType(this.filtreType); }
  onPageChange(p: number): void { this.currentPage = p; }

  voirDetail(id: number): void {
    this.router.navigate(['/private/rv', id]);
  }

  getStatutClass(statut: StatutRv): string {
    switch (statut) {
      case StatutRv.CONFIRME:   return 'badge-confirme';
      case StatutRv.EN_ATTENTE: return 'badge-attente';
      case StatutRv.ANNULE:     return 'badge-annule';
      case StatutRv.REALISE:    return 'badge-realise';
      default: return '';
    }
  }

  getTypeClass(type: TypeRv): string {
    switch (type) {
      case TypeRv.CONSULTATION: return 'type-consultation';
      case TypeRv.SUIVI:        return 'type-suivi';
      case TypeRv.URGENCE:      return 'type-urgence';
      case TypeRv.BILAN:        return 'type-bilan';
      default: return '';
    }
  }

  trackByRv(index: number, rv: RendezVous): number { return rv.id; }
}
