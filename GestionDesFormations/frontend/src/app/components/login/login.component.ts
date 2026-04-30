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
      <div class="bg-glow"></div>
      <div class="bg-glow2"></div>

      <div class="login-card">
        <div class="login-header">
          <div class="logo-ring">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
              <path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
          </div>
          <h1>Excellent Training</h1>
          <p>Centre de formation Green Building</p>
        </div>

        <div class="divider"></div>

        <form (ngSubmit)="onLogin()" class="login-form">
          <div class="form-group">
            <label>Identifiant</label>
            <div class="input-wrapper">
            <span class="input-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="8" r="4"/>
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
              </svg>
            </span>
              <input type="text" [(ngModel)]="login" name="login" placeholder="Votre identifiant" required>
            </div>
          </div>

          <div class="form-group">
            <label>Mot de passe</label>
            <div class="input-wrapper">
            <span class="input-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </span>
              <input type="password" [(ngModel)]="password" name="password" placeholder="Votre mot de passe" required>
            </div>
          </div>

          <div class="error-msg" *ngIf="error">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {{ error }}
          </div>

          <button type="submit" class="btn-login" [disabled]="loading">
            <svg *ngIf="!loading" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
              <polyline points="10 17 15 12 10 7"/>
              <line x1="15" y1="12" x2="3" y2="12"/>
            </svg>
            <span *ngIf="!loading">Se connecter</span>
            <span *ngIf="loading">Connexion en cours...</span>
          </button>
        </form>

        <div class="footer-note">Accès réservé aux membres autorisés</div>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');

    :host { font-family: 'Sora', sans-serif; }

    .login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #0f172a;
      position: relative;
      overflow: hidden;
    }

    .bg-glow {
      position: absolute;
      width: 600px; height: 600px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%);
      top: -100px; left: -100px;
      pointer-events: none;
    }

    .bg-glow2 {
      position: absolute;
      width: 400px; height: 400px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(124,58,237,0.13) 0%, transparent 70%);
      bottom: -80px; right: -80px;
      pointer-events: none;
    }

    .login-card {
      background: #1e293b;
      border-radius: 24px;
      padding: 2.75rem 2.5rem 2.25rem;
      width: 100%;
      max-width: 420px;
      box-shadow: 0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.07);
      position: relative;
      z-index: 1;
      animation: fadeUp 0.5s ease;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    .login-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 2rem;
    }

    .logo-ring {
      width: 64px; height: 64px;
      border-radius: 18px;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.1rem;
      box-shadow: 0 8px 24px rgba(99,102,241,0.35);
    }

    .logo-ring svg { width: 30px; height: 30px; }

    .login-header h1 {
      font-size: 1.35rem;
      font-weight: 700;
      color: #f1f5f9;
      letter-spacing: -0.02em;
      margin: 0;
    }

    .login-header p {
      color: #64748b;
      font-size: 0.82rem;
      margin: 0.3rem 0 0;
    }

    .divider {
      height: 1px;
      background: rgba(255,255,255,0.06);
      margin-bottom: 1.75rem;
    }

    .form-group { margin-bottom: 1.25rem; }

    .form-group label {
      display: block;
      font-size: 0.75rem;
      font-weight: 600;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      margin-bottom: 0.5rem;
    }

    .input-wrapper {
      display: flex;
      align-items: center;
      background: #0f172a;
      border: 1.5px solid rgba(255,255,255,0.08);
      border-radius: 12px;
      overflow: hidden;
      transition: border-color 0.2s, box-shadow 0.2s;
    }

    .input-wrapper:focus-within {
      border-color: #6366f1;
      box-shadow: 0 0 0 3px rgba(99,102,241,0.18);
    }

    .input-icon {
      padding: 0 0.9rem;
      display: flex;
      align-items: center;
      color: #475569;
      flex-shrink: 0;
      transition: color 0.2s;
    }

    .input-wrapper:focus-within .input-icon { color: #818cf8; }

    .input-icon svg {
      width: 17px; height: 17px;
      stroke: currentColor;
    }

    .input-wrapper input {
      flex: 1;
      border: none;
      outline: none;
      background: transparent;
      padding: 0.82rem 0.75rem 0.82rem 0;
      font-size: 0.92rem;
      font-family: 'Sora', sans-serif;
      color: #e2e8f0;
    }

    .input-wrapper input::placeholder { color: #334155; }

    .error-msg {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(220,38,38,0.1);
      border: 1px solid rgba(220,38,38,0.25);
      color: #f87171;
      padding: 0.7rem 0.9rem;
      border-radius: 10px;
      margin-bottom: 1rem;
      font-size: 0.82rem;
      font-weight: 500;
    }

    .error-msg svg { width: 15px; height: 15px; flex-shrink: 0; }

    .btn-login {
      width: 100%;
      padding: 0.87rem;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      color: white;
      border: none;
      border-radius: 12px;
      font-size: 0.92rem;
      font-weight: 600;
      font-family: 'Sora', sans-serif;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      letter-spacing: 0.01em;
      transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
      box-shadow: 0 6px 20px rgba(99,102,241,0.3);
      margin-top: 0.5rem;
    }

    .btn-login svg { width: 16px; height: 16px; }

    .btn-login:hover {
      opacity: 0.92;
      transform: translateY(-1px);
      box-shadow: 0 10px 28px rgba(99,102,241,0.4);
    }

    .btn-login:active { transform: translateY(0); }

    .btn-login:disabled {
      opacity: 0.55;
      cursor: not-allowed;
      transform: none;
    }

    .footer-note {
      text-align: center;
      margin-top: 1.5rem;
      color: #334155;
      font-size: 0.75rem;
    }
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
    this.authService.login(this.login, this.password).subscribe({
      next: () => { this.loading = false; this.router.navigate(['/']); },
      error: () => { this.loading = false; this.error = 'Identifiant ou mot de passe incorrect.'; }
    });
  }
}
