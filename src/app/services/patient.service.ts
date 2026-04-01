import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Patient } from '../models/patient.model';

@Injectable({ providedIn: 'root' })
export class PatientService {

  private patients$ = new BehaviorSubject<Patient[]>([
    {
      id: 1,
      nom: 'Diallo',
      prenom: 'Fily',
      email: 'fily@medicare.com',
      telephone: '+221 77 000 00 00',
      dateNaissance: '1995-05-15',
      adresse: 'Dakar, Sénégal',
      username: 'Fily'
    }
  ]);

  getAll(): Observable<Patient[]> {
    return this.patients$.asObservable();
  }

  getCurrentUser(): Observable<Patient | undefined> {
    return this.patients$.pipe(
      map(patients => patients[0])
    );
  }

  create(patient: Omit<Patient, 'id'>): void {
    const current = this.patients$.getValue();
    const newPatient: Patient = { ...patient, id: current.length + 1 };
    this.patients$.next([...current, newPatient]);
  }
}
