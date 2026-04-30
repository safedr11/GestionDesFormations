import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Inscription } from '../models/inscription';

@Injectable({
  providedIn: 'root'
})
export class InscriptionService {
  private apiUrl = 'http://localhost:8080/api/inscriptions';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Inscription[]> {
    return this.http.get<Inscription[]>(this.apiUrl);
  }

  getById(id: number | string): Observable<Inscription> {
    return this.http.get<Inscription>(`${this.apiUrl}/${id}`);
  }

  create(data: Inscription): Observable<Inscription> {
    return this.http.post<Inscription>(this.apiUrl, data);
  }

  update(id: number | string, data: Inscription): Observable<Inscription> {
    return this.http.put<Inscription>(this.apiUrl, data);
  }

  delete(id: number | string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
