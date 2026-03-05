import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private router: Router) {}

  onLogin() {
    if (this.username === 'Fily' && this.password === 'Fily123') {
      localStorage.setItem('isAuthenticated', 'true');
      this.router.navigate(['/private/dash']);
    } else {
      this.errorMessage = 'Identifiant ou mot de passe incorrect';
    }
  }
}
