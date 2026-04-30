import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth/me';
  private currentUser: any = null;

  constructor(private http: HttpClient) {}

  login(login: string, password: string): Observable<any> {
    const token = btoa(`${login}:${password}`);
    const headers = new HttpHeaders({ Authorization: `Basic ${token}` });
    return this.http.get<any>(this.apiUrl, { headers }).pipe(
      tap(user => {
        this.currentUser = user;
        localStorage.setItem('auth_token', token);
        localStorage.setItem('current_user', JSON.stringify(user));
      })
    );
  }

  logout(): void {
    this.currentUser = null;
    localStorage.removeItem('auth_token');
    localStorage.removeItem('current_user');
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  getCurrentUser(): any {
    if (!this.currentUser) {
      const stored = localStorage.getItem('current_user');
      if (stored) this.currentUser = JSON.parse(stored);
    }
    return this.currentUser;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getRole(): string {
    const user = this.getCurrentUser();
    return user?.role || '';
  }

  isAdmin(): boolean { return this.getRole() === 'ADMIN'; }
  isResponsable(): boolean { return ['ADMIN', 'RESPONSABLE'].includes(this.getRole()); }
  isUser(): boolean { return ['ADMIN', 'RESPONSABLE', 'USER'].includes(this.getRole()); }
}
