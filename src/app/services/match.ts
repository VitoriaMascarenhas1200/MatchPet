import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../api';
import { MatchRegistro, StatusMatch } from '../models/match.model';

@Injectable({ providedIn: 'root' })
export class MatchService {
  private readonly http = inject(HttpClient);

  listar(): Observable<MatchRegistro[]> {
    return this.http.get<MatchRegistro[]>(`${API_URL}/matches`);
  }

    atualizarStatus(petId: number, status: StatusMatch): Observable<void> {
    return this.http.put<void>(`${API_URL}/matches/${petId}`, { status });
  }

  remover(petId: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/matches/${petId}`);
  }

  registrarMatch(petId: number): Observable<void> {
    return this.http.post<void>(`${API_URL}/matches/${petId}`, {});
  }
}