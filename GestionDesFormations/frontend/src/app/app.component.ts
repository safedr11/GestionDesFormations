import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';
import { SidebarComponent } from './components/layout/sidebar/sidebar.component';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Gestion Formation';
  isUserConnected = false;  // ← Utilisez isUserConnected, pas isLoggedIn

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Vérifier la connexion au démarrage
    this.isUserConnected = this.authService.isLoggedIn();

    // S'abonner aux changements
    this.authService.isLoggedInObservable().subscribe(status => {
      this.isUserConnected = status;
    });
  }
}
