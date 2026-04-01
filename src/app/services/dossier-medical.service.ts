import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DossierMedical } from '../models/dossier-medical.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DossierMedicalService {

  private http   = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/dossiersMedicaux`;

  getByPatientId(patientId: number): Observable<DossierMedical[]> {
    return this.http.get<DossierMedical[]>(`${this.apiUrl}?patientId=${patientId}`);
  }
}
