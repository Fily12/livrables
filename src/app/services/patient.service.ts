import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map, switchMap, tap } from 'rxjs/operators';
import { Patient } from '../models/patient.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PatientService {

  // Injection de dépendance moderne (Angular 14+)
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/patients`;

  // Filtre observable
  private filtreNom$ = new BehaviorSubject<string>('');

  // Cache local
  private patients$ = new BehaviorSubject<Patient[]>([]);

  constructor() {
    // Chargement initial depuis la fake API
    this.http.get<Patient[]>(this.apiUrl).pipe(
      tap(patients => this.patients$.next(patients))
    ).subscribe();
  }

  // Filtre avec Observable (combineLatest)
  getFiltered(): Observable<Patient[]> {
    return combineLatest([this.patients$, this.filtreNom$]).pipe(
      map(([patients, filtre]) =>
        filtre
          ? patients.filter(p =>
              p.nom.toLowerCase().includes(filtre.toLowerCase()) ||
              p.prenom.toLowerCase().includes(filtre.toLowerCase())
            )
          : patients
      )
    );
  }

  setFiltreNom(nom: string): void {
    this.filtreNom$.next(nom);
  }

  getAll(): Observable<Patient[]> {
    return this.http.get<Patient[]>(this.apiUrl).pipe(
      tap(patients => this.patients$.next(patients))
    );
  }

  getCurrentUser(): Observable<Patient | undefined> {
    return this.patients$.pipe(
      map(patients => patients[0])
    );
  }

  create(patient: Omit<Patient, 'id'>): Observable<Patient> {
    return this.http.post<Patient>(this.apiUrl, patient).pipe(
      tap(newPatient => {
        const current = this.patients$.getValue();
        this.patients$.next([...current, newPatient]);
      })
    );
  }
}
