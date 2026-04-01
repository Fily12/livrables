import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DemandeListRv, StatutDemande } from '../../../models/demande.model';

@Component({
  selector: 'app-modal-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal-detail.component.html',
  styleUrl: './modal-detail.component.css'
})
export class ModalDetailComponent {
  @Input() demande: DemandeListRv | null = null;
  @Output() fermer = new EventEmitter<void>();

  onFermer(): void {
    this.fermer.emit();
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
