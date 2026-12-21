import { Routes } from '@angular/router';
import { authGuard } from './guard/auth-guard';
import { adminGuard } from './guard/admin-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    title: 'MatchPet | Início',
    loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent)
  },
  {
    path: 'cadastro',
    title: 'MatchPet | Criar conta',
    loadComponent: () => import('./pages/cadastro/cadastro').then(m => m.CadastroComponent)
  },
  {
    path: 'login',
    title: 'MatchPet | Entrar',
    loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'match',
    title: 'MatchPet | Encontre seu match',
    loadComponent: () => import('./pages/match/match').then(m => m.MatchComponent),
    canActivate: [authGuard]
  },
  {
    path: 'status',
    title: 'MatchPet | Meus matches',
    loadComponent: () => import('./pages/status/status').then(m => m.StatusComponent),
    canActivate: [authGuard]
  },
  {
    path: 'admin',
    title: 'MatchPet | Painel do administrador',
    loadComponent: () => import('./pages/admin/admin').then(m => m.AdminComponent),
    canActivate: [adminGuard]
  },
    {
    path: 'perfil',
    title: 'MatchPet | Meu perfil',
    loadComponent: () => import('./pages/perfil/perfil').then(m => m.PerfilComponent),
    canActivate: [authGuard]
  }
];