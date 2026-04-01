import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RendezVous, StatutRv, TypeRv } from '../../../models/rv.model';
import { RvService } from '../../../services/rv.service';

@Component({
  selector: 'app-detail-rv',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detail-rv.component.html',
  styleUrl: './detail-rv.component.css'
})
export class DetailRvComponent implements OnInit {

  rv: RendezVous | null = null;
  activeTab: 'infos' | 'ordonnance' | 'consultation' = 'infos';

  // Injection de dépendance via constructeur
  constructor(
    private rvService: RvService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.rvService.getById(id).subscribe(rv => this.rv = rv);
  }

  setTab(tab: 'infos' | 'ordonnance' | 'consultation'): void {
    this.activeTab = tab;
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
}
