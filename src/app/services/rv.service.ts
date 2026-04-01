import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { RendezVous, StatutRv, TypeRv } from '../models/rv.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class RvService {

  private http    = inject(HttpClient);
  private apiUrl  = `${environment.apiUrl}/rendezVous`;

  private rv$             = new BehaviorSubject<RendezVous[]>([]);
  private filtreStatut$   = new BehaviorSubject<string>('');
  private filtreType$     = new BehaviorSubject<string>('');

  constructor() {
    this.http.get<RendezVous[]>(this.apiUrl).pipe(
      tap(rv => this.rv$.next(rv))
    ).subscribe();
  }

  getAll(): Observable<RendezVous[]> {
    return this.http.get<RendezVous[]>(this.apiUrl).pipe(
      tap(rv => this.rv$.next(rv))
    );
  }

  getById(id: number): Observable<RendezVous> {
    return this.http.get<RendezVous>(`${this.apiUrl}/${id}`);
  }

  // Filtre avec combineLatest (statut + type)
  getFiltered(): Observable<RendezVous[]> {
    return combineLatest([this.rv$, this.filtreStatut$, this.filtreType$]).pipe(
      map(([rv, statut, type]) =>
        rv.filter(r => {
          const matchStatut = statut ? r.statut === statut : true;
          const matchType   = type   ? r.type   === type   : true;
          return matchStatut && matchType;
        })
      )
    );
  }

  setFiltreStatut(statut: string): void   { this.filtreStatut$.next(statut); }
  setFiltreType(type: string): void       { this.filtreType$.next(type); }
}
