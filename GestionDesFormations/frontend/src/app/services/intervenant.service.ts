import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Intervenant } from '../models/intervenant';

@Injectable({
  providedIn: 'root'
})
export class IntervenantService {
  private apiUrl = 'http://localhost:8080/api/intervenants';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Intervenant[]> {
    return this.http.get<Intervenant[]>(this.apiUrl);
  }

  getById(id: number | string): Observable<Intervenant> {
    return this.http.get<Intervenant>(`${this.apiUrl}/${id}`);
  }

  create(data: Intervenant): Observable<Intervenant> {
    return this.http.post<Intervenant>(this.apiUrl, data);
  }

  update(id: number | string, data: Intervenant): Observable<Intervenant> {
    return this.http.put<Intervenant>(this.apiUrl, data);
  }

  delete(id: number | string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
