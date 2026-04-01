import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Patient } from '../../models/patient.model';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  currentUser: Patient | null = null;
  userInitials = '';

  constructor(private router: Router, private patientService: PatientService) {}

  ngOnInit(): void {
    this.currentUser = this.patientService.getCurrentUser();
    if (this.currentUser) {
      this.userInitials = `${this.currentUser.prenom[0]}${this.currentUser.nom[0]}`;
    }
  }

  logout() {
    localStorage.removeItem('isAuthenticated');
    this.router.navigate(['/login']);
  }
}
