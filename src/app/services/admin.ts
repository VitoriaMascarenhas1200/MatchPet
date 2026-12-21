import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../api';
import { StatusMatch } from '../models/match.model';

export interface Resumo {
  usuarios: number;
  pets: number;
  ongs: number;
  matches: number;
  aguardandoContato: number;
}

export interface Ong {
  id: number;
  nome: string;
}

export interface PetAdmin {
  id: number;
  nome: string;
  especie: string;
  raca: string;
  porte: string;
  faixaEtaria: string;
  idadeAnos: number;
  sexo: string;
  cidade: string;
  estado: string;
  ongId: number;
  foto: string;
  descricao: string;
  temperamento: string | null;
  vacinado: boolean;
  castrado: boolean;
  dataResgate: string;
}

export interface MatchAdmin {
  id: number;
  usuarioNome: string;
  usuarioEmail: string;
  petId: number;
  petNome: string;
  ong: string;
  status: StatusMatch;
  dataMatch: string;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly http = inject(HttpClient);
  private readonly base = `${API_URL}/admin`;

  resumo(): Observable<Resumo> {
    return this.http.get<Resumo>(`${this.base}/resumo`);
  }

  ongs(): Observable<Ong[]> {
    return this.http.get<Ong[]>(`${this.base}/ongs`);
  }

  pets(): Observable<PetAdmin[]> {
    return this.http.get<PetAdmin[]>(`${this.base}/pets`);
  }

  criarPet(pet: PetAdmin): Observable<PetAdmin> {
    return this.http.post<PetAdmin>(`${this.base}/pets`, pet);
  }

  atualizarPet(pet: PetAdmin): Observable<PetAdmin> {
    return this.http.put<PetAdmin>(`${this.base}/pets/${pet.id}`, pet);
  }

  excluirPet(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/pets/${id}`);
  }

  matches(): Observable<MatchAdmin[]> {
    return this.http.get<MatchAdmin[]>(`${this.base}/matches`);
  }

  atualizarStatus(id: number, status: StatusMatch): Observable<void> {
    return this.http.put<void>(`${this.base}/matches/${id}/status`, { status });
  }
}