import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);

  constructor() {
    // Récupérer l'état depuis localStorage
    const saved = localStorage.getItem('isLoggedIn');
    if (saved === 'true') {
      this.isLoggedInSubject.next(true);
    }
  }

  isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }

  isLoggedInObservable(): Observable<boolean> {
    return this.isLoggedInSubject.asObservable();
  }

  login(login: string, password: string): boolean {
    if (login && password) {
      this.isLoggedInSubject.next(true);
      localStorage.setItem('isLoggedIn', 'true');
      return true;
    }
    return false;
  }

  logout(): void {
    this.isLoggedInSubject.next(false);
    localStorage.removeItem('isLoggedIn');
  }

  isAdmin(): boolean {
    return false;
  }

  isResponsable(): boolean {
    return false;
  }

  getCurrentUser(): any {
    return null;
  }
}
