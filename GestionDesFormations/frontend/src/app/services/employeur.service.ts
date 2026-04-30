import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employeur } from '../models/employeur';

@Injectable({
  providedIn: 'root'
})
export class EmployeurService {
  private apiUrl = 'http://localhost:8080/api/employeurs';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Employeur[]> {
    return this.http.get<Employeur[]>(this.apiUrl);
  }

  getById(id: number | string): Observable<Employeur> {
    return this.http.get<Employeur>(`${this.apiUrl}/${id}`);
  }

  create(data: Employeur): Observable<Employeur> {
    return this.http.post<Employeur>(this.apiUrl, data);
  }

  update(id: number | string, data: Employeur): Observable<Employeur> {
    return this.http.put<Employeur>(this.apiUrl, data);
  }

  delete(id: number | string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
