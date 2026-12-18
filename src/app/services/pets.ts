import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../api';
import { Pet, PetFiltro } from '../models/pet.model';

@Injectable({ providedIn: 'root' })
export class PetService {
  private readonly http = inject(HttpClient);

  getPetsRecentes(): Observable<Pet[]> {
    return this.http.get<Pet[]>(`${API_URL}/pets/recentes`);
  }

  buscarPets(filtro: PetFiltro): Observable<Pet[]> {
    let params = new HttpParams();
    for (const [chave, valor] of Object.entries(filtro)) {
      if (valor) {
        params = params.set(chave, valor);
      }
    }
    return this.http.get<Pet[]>(`${API_URL}/pets`, { params });
  }

  getCidades(): Observable<string[]> {
    return this.http.get<string[]>(`${API_URL}/pets/cidades`);
  }
}