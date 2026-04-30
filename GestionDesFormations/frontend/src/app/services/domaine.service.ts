import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Domaine } from '../models/domaine';

@Injectable({
  providedIn: 'root'
})
export class DomaineService {
  private apiUrl = 'http://localhost:8080/api/domaines';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Domaine[]> {
    return this.http.get<Domaine[]>(this.apiUrl);
  }

  getById(id: number | string): Observable<Domaine> {
    return this.http.get<Domaine>(`${this.apiUrl}/${id}`);
  }

  create(data: Domaine): Observable<Domaine> {
    return this.http.post<Domaine>(this.apiUrl, data);
  }

  update(id: number | string, data: Domaine): Observable<Domaine> {
    return this.http.put<Domaine>(this.apiUrl, data);
  }

  delete(id: number | string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
