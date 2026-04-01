import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Patient } from '../../models/patient.model';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './patient.component.html',
  styleUrl: './patient.component.css'
})
export class PatientComponent implements OnInit {
  currentUser: Patient | null = null;

  constructor(private patientService: PatientService) {}

  ngOnInit(): void {
    this.patientService.getCurrentUser().subscribe(user => {
      this.currentUser = user || null;
    });
  }
}
