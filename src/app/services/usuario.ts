import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../api';

export interface PerfilAtualizado {
  id: number;
  nome: string;
  email: string;
  criadoEm: string;
}

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private readonly http = inject(HttpClient);

  atualizar(dados: { nome: string; email: string }): Observable<PerfilAtualizado> {
    return this.http.put<PerfilAtualizado>(`${API_URL}/usuarios/me`, dados);
  }

  alterarSenha(senhaAtual: string, novaSenha: string): Observable<void> {
    return this.http.put<void>(`${API_URL}/usuarios/me/senha`, { senhaAtual, novaSenha });
  }

  excluirConta(senha: string): Observable<void> {
    return this.http.delete<void>(`${API_URL}/usuarios/me`, { body: { senha } });
  }
}