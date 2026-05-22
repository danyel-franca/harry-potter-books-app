import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LivroHarryPotter } from '../models/livro-harry-potter.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})

export class LivroHarryPotterService {
  constructor(private http: HttpClient) {}

  listarLivros(): Observable<LivroHarryPotter[]> {
    return this.http.get<LivroHarryPotter[]>(environment.apiUrl);
  }

  buscarLivro(id: number): Observable<LivroHarryPotter> {
    return this.http.get<LivroHarryPotter>(`${environment.apiUrl}/${id}`);
  }
}
