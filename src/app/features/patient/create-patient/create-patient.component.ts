import { Component, OnDestroy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { PatientService } from '../../../services/patient.service';
import { AppValidators } from '../../../shared/validators/app.validators';

@Component({
  selector: 'app-create-patient',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './create-patient.component.html',
  styleUrl: './create-patient.component.css'
})
export class CreatePatientComponent implements OnDestroy {
  patientForm: FormGroup;
  successMessage = '';
  errorMessage = '';
  private sub!: Subscription;

  // Injection de dépendance via constructeur
  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private router: Router
  ) {
    this.patientForm = this.fb.group({
      nom:           ['', [Validators.required, AppValidators.nom()]],
      prenom:        ['', [Validators.required, AppValidators.nom()]],
      email:         ['', [Validators.required, AppValidators.email()]],
      telephone:     ['', [Validators.required, AppValidators.telephone()]],
      dateNaissance: ['', [Validators.required, AppValidators.dateNaissance()]],
      adresse:       ['', Validators.required],
      username:      ['', [Validators.required, Validators.minLength(3)]],
      password:      ['', [Validators.required, AppValidators.motDePasse()]]
    });
  }

  ngOnDestroy(): void {
    if (this.sub) this.sub.unsubscribe();
  }

  isInvalid(field: string): boolean {
    const control = this.patientForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

  getError(field: string): string {
    const errors = this.patientForm.get(field)?.errors;
    if (!errors) return '';
    if (errors['required'])      return 'Ce champ est requis';
    if (errors['nom'])           return errors['nom'];
    if (errors['emailInvalid'])  return errors['emailInvalid'];
    if (errors['telephone'])     return errors['telephone'];
    if (errors['motDePasse'])    return errors['motDePasse'];
    if (errors['dateNaissance']) return errors['dateNaissance'];
    if (errors['minlength'])     return `Minimum ${errors['minlength'].requiredLength} caractères`;
    return 'Valeur invalide';
  }

  onSubmit(): void {
    if (this.patientForm.valid) {
      const { password, ...patientData } = this.patientForm.value;
      // Appel HTTP via observable
      this.sub = this.patientService.create(patientData).subscribe({
        next: () => {
          this.successMessage = 'Patient créé avec succès !';
          setTimeout(() => this.router.navigate(['/private/dash']), 2000);
        },
        error: () => {
          this.errorMessage = 'Erreur lors de la création du patient.';
        }
      });
    } else {
      this.patientForm.markAllAsTouched();
    }
  }

  resetForm(): void {
    this.patientForm.reset();
    this.successMessage = '';
    this.errorMessage = '';
  }
}
