import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PatientService } from '../../../services/patient.service';

@Component({
  selector: 'app-create-patient',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './create-patient.component.html',
  styleUrl: './create-patient.component.css'
})
export class CreatePatientComponent {
  patientForm: FormGroup;
  successMessage = '';

  constructor(private fb: FormBuilder, private patientService: PatientService, private router: Router) {
    this.patientForm = this.fb.group({
      nom:           ['', [Validators.required, Validators.minLength(2)]],
      prenom:        ['', [Validators.required, Validators.minLength(2)]],
      email:         ['', [Validators.required, Validators.email]],
      telephone:     ['', Validators.required],
      dateNaissance: ['', Validators.required],
      adresse:       ['', Validators.required],
      username:      ['', Validators.required],
      password:      ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  isInvalid(field: string): boolean {
    const control = this.patientForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

  onSubmit(): void {
    if (this.patientForm.valid) {
      const { password, ...patientData } = this.patientForm.value;
      this.patientService.createPatient(patientData);
      this.successMessage = 'Patient créé avec succès !';
      setTimeout(() => this.router.navigate(['/private/dash']), 2000);
    } else {
      this.patientForm.markAllAsTouched();
    }
  }

  resetForm(): void {
    this.patientForm.reset();
    this.successMessage = '';
  }
}
