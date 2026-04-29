import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  formationsCount = 12;  // Valeur statique temporaire
  participantsCount = 87; // Valeur statique temporaire
  userName = 'Ahmed Ben Ali';
  userRole = 'Responsable RH';
  userInitials = 'AB';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Rien à charger pour l'instant
    console.log('Sidebar chargé');
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
