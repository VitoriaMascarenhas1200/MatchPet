import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../api';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly SESSION_KEY = 'matchpet_user';

  cadastrar(dados: { nome: string; email: string; senha: string; aceitouTermos: boolean; aceitouLGPD: boolean }): Observable<User> {
    return this.http.post<User>(`${API_URL}/auth/cadastro`, dados);
  }

  login(email: string, senha: string): Observable<User> {
    return this.http.post<User>(`${API_URL}/auth/login`, { email, senha });
  }

  salvarUsuario(user: User): void {
    sessionStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
  }

  getUsuario(): User | null {
    const user = sessionStorage.getItem(this.SESSION_KEY);
    return user ? JSON.parse(user) : null;
  }

  isLogado(): boolean {
    return !!this.getUsuario()?.token;
  }

  isAdmin(): boolean {
    return this.getUsuario()?.papel === 'admin';
  }

  logout(): void {
    sessionStorage.removeItem(this.SESSION_KEY);
  }
}