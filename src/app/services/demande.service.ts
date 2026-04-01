import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { DemandeListRv, StatutDemande } from '../models/demande.model';

@Injectable({ providedIn: 'root' })
export class DemandeService {

  private demandes$ = new BehaviorSubject<DemandeListRv[]>([
    { id: 1, specialite: 'Cardiologue',         dateDemande: new Date('2024-01-25'), heure: '14:30', statut: StatutDemande.EN_ATTENTE },
    { id: 2, specialite: 'Dermatologue',         dateDemande: new Date('2024-01-20'), heure: '10:00', statut: StatutDemande.ACCEPTE },
    { id: 3, specialite: 'Médecin Généraliste',  dateDemande: new Date('2024-01-18'), heure: '16:00', statut: StatutDemande.REFUSE },
    { id: 4, specialite: 'Cardiologue',          dateDemande: new Date('2024-02-01'), heure: '09:00', statut: StatutDemande.EN_ATTENTE },
    { id: 5, specialite: 'Dermatologue',         dateDemande: new Date('2024-02-05'), heure: '11:30', statut: StatutDemande.ACCEPTE },
    { id: 6, specialite: 'Médecin Généraliste',  dateDemande: new Date('2024-02-10'), heure: '15:00', statut: StatutDemande.EN_ATTENTE },
    { id: 7, specialite: 'Cardiologue',          dateDemande: new Date('2024-02-15'), heure: '08:30', statut: StatutDemande.REFUSE },
  ]);

  getAll(): Observable<DemandeListRv[]> {
    return this.demandes$.asObservable();
  }

  create(demande: Omit<DemandeListRv, 'id'>): void {
    const current = this.demandes$.getValue();
    this.demandes$.next([...current, { ...demande, id: current.length + 1 }]);
  }
}
