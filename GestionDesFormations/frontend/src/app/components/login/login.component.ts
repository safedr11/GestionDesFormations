import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-page">
      <div class="login-card">
        <div class="login-logo">
          <div class="logo-icon">🎓</div>
          <h1>Excellent Training</h1>
          <p>Centre de formation Green Building</p>
        </div>
        <form (ngSubmit)="onLogin()" class="login-form">
          <div class="form-group">
            <label>Identifiant</label>
            <div class="input-wrapper">
              <span class="input-icon">👤</span>
              <input type="text" [(ngModel)]="login" name="login" placeholder="admin ou user" required>
            </div>
          </div>
          <div class="form-group">
            <label>Mot de passe</label>
            <div class="input-wrapper">
              <span class="input-icon">🔒</span>
              <input type="password" [(ngModel)]="password" name="password" placeholder="n'importe quoi" required>
            </div>
          </div>
          <div class="error-msg" *ngIf="error">{{ error }}</div>
          <button type="submit" class="btn-login" [disabled]="loading">
            <span *ngIf="!loading">Se connecter</span>
            <span *ngIf="loading">Connexion...</span>
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
    }
    .login-card {
      background: white;
      border-radius: 20px;
      padding: 2.5rem;
      width: 100%;
      max-width: 400px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    .login-logo { text-align: center; margin-bottom: 2rem; }
    .logo-icon { font-size: 3rem; margin-bottom: 0.5rem; }
    .login-logo h1 { font-size: 1.5rem; color: #4f46e5; margin: 0; }
    .login-logo p { color: #8390A2; margin: 0.25rem 0 0; font-size: 0.9rem; }
    .form-group { margin-bottom: 1.25rem; }
    .form-group label { display: block; font-weight: 600; color: #1e293b; margin-bottom: 0.5rem; font-size: 0.9rem; }
    .input-wrapper { display: flex; align-items: center; border: 2px solid #e2e8f0; border-radius: 10px; overflow: hidden; transition: border-color 0.2s; }
    .input-wrapper:focus-within { border-color: #4f46e5; }
    .input-icon { padding: 0.75rem 1rem; background: #f8fafc; font-size: 1rem; }
    .input-wrapper input { flex: 1; border: none; outline: none; padding: 0.75rem; font-size: 0.95rem; }
    .error-msg { background: #fef2f2; color: #dc2626; padding: 0.75rem; border-radius: 8px; margin-bottom: 1rem; font-size: 0.85rem; }
    .btn-login { width: 100%; padding: 0.9rem; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; border: none; border-radius: 10px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: opacity 0.2s; }
    .btn-login:hover { opacity: 0.9; }
    .btn-login:disabled { opacity: 0.6; cursor: not-allowed; }
  `]
})
export class LoginComponent {
  login = '';
  password = '';
  error = '';
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    this.error = '';
    this.loading = true;

    setTimeout(() => {
      const success = this.authService.login(this.login, this.password);
      this.loading = false;

      if (success) {
        // Forcer la redirection
        window.location.href = '/dashboard';  // ← Solution temporaire
        // ou
        // this.router.navigate(['/dashboard']).then(() => {
        //   window.location.reload();
        // });
      } else {
        this.error = 'Identifiant ou mot de passe incorrect.';
      }
    }, 500);
  }
}
