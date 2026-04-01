import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DossierMedical } from '../../models/dossier-medical.model';
import { RendezVous, StatutRv } from '../../models/rv.model';
import { DossierMedicalService } from '../../services/dossier-medical.service';
import { RvService } from '../../services/rv.service';

@Component({
  selector: 'app-dossier-medical',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dossier-medical.component.html',
  styleUrl: './dossier-medical.component.css'
})
export class DossierMedicalComponent implements OnInit {

  dossier: DossierMedical | null = null;
  rendezVous: RendezVous[] = [];
  activeTab: 'resume' | 'historique' = 'resume';

  // Injection de dépendance via constructeur
  constructor(
    private dossierService: DossierMedicalService,
    private rvService: RvService
  ) {}

  ngOnInit(): void {
    this.dossierService.getByPatientId(1).subscribe(dossiers => {
      this.dossier = dossiers[0] || null;
    });
    this.rvService.getAll().subscribe(rv => {
      this.rendezVous = rv;
    });
  }

  get rvRealises(): RendezVous[] {
    return this.rendezVous.filter(r => r.statut === StatutRv.REALISE);
  }

  setTab(tab: 'resume' | 'historique'): void {
    this.activeTab = tab;
  }

  voirDetailRv(id: number): void {}

  getStatutClass(statut: StatutRv): string {
    switch (statut) {
      case StatutRv.CONFIRME:   return 'badge-confirme';
      case StatutRv.EN_ATTENTE: return 'badge-attente';
      case StatutRv.ANNULE:     return 'badge-annule';
      case StatutRv.REALISE:    return 'badge-realise';
      default: return '';
    }
  }

  trackByRv(index: number, rv: RendezVous): number { return rv.id; }
}
