import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Structure } from '../models/structure';

@Injectable({
  providedIn: 'root'
})
export class StructureService {
  private apiUrl = 'http://localhost:8080/api/structures';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Structure[]> {
    return this.http.get<Structure[]>(this.apiUrl);
  }

  getById(id: number | string): Observable<Structure> {
    return this.http.get<Structure>(`${this.apiUrl}/${id}`);
  }

  create(data: Structure): Observable<Structure> {
    return this.http.post<Structure>(this.apiUrl, data);
  }

  update(id: number | string, data: Structure): Observable<Structure> {
    return this.http.put<Structure>(this.apiUrl, data);
  }

  delete(id: number | string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
