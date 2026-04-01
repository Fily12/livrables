import { Injectable } from '@angular/core';
import { Patient } from '../models/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  private patients: Patient[] = [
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
  ];

  getCurrentUser(): Patient | null {
    const username = localStorage.getItem('username');
    return this.patients.find(p => p.username === username) || this.patients[0];
  }

  createPatient(patient: Omit<Patient, 'id'>): Patient {
    const newPatient: Patient = {
      ...patient,
      id: this.patients.length + 1
    };
    this.patients.push(newPatient);
    return newPatient;
  }

  getAllPatients(): Patient[] {
    return this.patients;
  }
}
