import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { DemandeListRv, StatutDemande } from '../models/demande.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DemandeService {

  // Injection de dépendance moderne
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/demandes`;

  // Cache local
  private demandes$ = new BehaviorSubject<DemandeListRv[]>([]);

  // Filtres observables
  private filtreStatut$    = new BehaviorSubject<string>('');
  private filtreSpecialite$ = new BehaviorSubject<string>('');

  constructor() {
    // Chargement initial depuis la fake API
    this.http.get<DemandeListRv[]>(this.apiUrl).pipe(
      tap(demandes => this.demandes$.next(demandes))
    ).subscribe();
  }

  // Filtre avec Observable (combineLatest sur 3 sources)
  getFiltered(): Observable<DemandeListRv[]> {
    return combineLatest([
      this.demandes$,
      this.filtreStatut$,
      this.filtreSpecialite$
    ]).pipe(
      map(([demandes, statut, specialite]) =>
        demandes.filter(d => {
          const matchStatut    = statut    ? d.statut     === statut    : true;
          const matchSpecialite = specialite ? d.specialite === specialite : true;
          return matchStatut && matchSpecialite;
        })
      )
    );
  }

  setFiltreStatut(statut: string): void {
    this.filtreStatut$.next(statut);
  }

  setFiltreSpecialite(specialite: string): void {
    this.filtreSpecialite$.next(specialite);
  }

  getAll(): Observable<DemandeListRv[]> {
    return this.http.get<DemandeListRv[]>(this.apiUrl).pipe(
      tap(demandes => this.demandes$.next(demandes))
    );
  }

  getById(id: number): Observable<DemandeListRv> {
    return this.http.get<DemandeListRv>(`${this.apiUrl}/${id}`);
  }

  create(demande: Omit<DemandeListRv, 'id'>): Observable<DemandeListRv> {
    return this.http.post<DemandeListRv>(this.apiUrl, demande).pipe(
      tap(newDemande => {
        const current = this.demandes$.getValue();
        this.demandes$.next([...current, newDemande]);
      })
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        const current = this.demandes$.getValue();
        this.demandes$.next(current.filter(d => d.id !== id));
      })
    );
  }
}
