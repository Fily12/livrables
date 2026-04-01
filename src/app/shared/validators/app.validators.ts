import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class AppValidators {

  static telephone(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const regex = /^(\+?\d{1,4}[\s\-]?)?(\d{2,3}[\s\-]?){3,5}\d{2}$/;
      return control.value && !regex.test(control.value)
        ? { telephone: 'Numéro de téléphone invalide' }
        : null;
    };
  }

  static nom(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const regex = /^[a-zA-ZÀ-ÿ\s\-']{2,50}$/;
      return control.value && !regex.test(control.value)
        ? { nom: 'Nom invalide (lettres uniquement, 2-50 caractères)' }
        : null;
    };
  }

  static email(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const regex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
      return control.value && !regex.test(control.value)
        ? { emailInvalid: 'Adresse email invalide' }
        : null;
    };
  }

  static motDePasse(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
      return control.value && !regex.test(control.value)
        ? { motDePasse: 'Min. 6 caractères avec majuscule, minuscule et chiffre' }
        : null;
    };
  }

  static dateNaissance(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const date = new Date(control.value);
      const today = new Date();
      const age = today.getFullYear() - date.getFullYear();
      return age < 0 || age > 120
        ? { dateNaissance: 'Date de naissance invalide' }
        : null;
    };
  }
}
