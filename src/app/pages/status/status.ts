import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { MatchService } from '../../services/match';
import { Pet } from '../../models/pet.model';
import { User } from '../../models/user.model';
import { StatusMatch } from '../../models/match.model';
import{ ModalComponent } from '../../components/modal/modal';
import { NavbarComponent } from '../../components/navbar/navbar';

interface MatchComPet {
  pet: Pet;
  status: StatusMatch;
  dataMatch: string;
  ongWhatsapp: string;
}

@Component({
  selector: 'app-status',
  templateUrl: './status.html',
  styleUrls: ['./status.css'],
  imports: [DatePipe, RouterLink, NavbarComponent, ModalComponent]
})
export class StatusComponent implements OnInit {

  usuario: User | null = null;
  matches: MatchComPet[] = [];
  carregando = true;
  erro = '';
  matchParaDesfazer: MatchComPet | null = null;
  statusOpcoes: StatusMatch[] = ['aguardando_contato', 'visita_agendada', 'adocao_concluida'];

  constructor(
    private authService: AuthService,
    private matchService: MatchService
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getUsuario();

    if (!this.usuario) {
      this.carregando = false;
      return;
    }

    this.matchService.listar().subscribe({
      next: lista => {
        this.matches = lista;
        this.carregando = false;
      },
      error: () => (this.carregando = false)
    });
  }

    mudarStatus(match: MatchComPet, evento: Event): void {
    const select = evento.target as HTMLSelectElement;
    const novo = select.value as StatusMatch;
    this.erro = '';
    this.matchService.atualizarStatus(match.pet.id, novo).subscribe({
      next: () => (match.status = novo),
      error: () => {
        select.value = match.status;
        this.erro = 'Não foi possível atualizar o status. Tente novamente.';
      }
    });
  }

  desfazer(match: MatchComPet): void {
    this.matchParaDesfazer = match;
  }

  confirmarDesfazer(): void {
    const match = this.matchParaDesfazer;
    this.matchParaDesfazer = null;
    if (!match) {
      return;
    }
    this.erro = '';
    this.matchService.remover(match.pet.id).subscribe({
      next: () => (this.matches = this.matches.filter(m => m !== match)),
      error: () => (this.erro = 'Não foi possível desfazer o match. Tente novamente.')
    });
  }

  statusLabel(status: StatusMatch): string {
    const labels: Record<StatusMatch, string> = {
      aguardando_contato: 'Aguardando contato da ONG',
      visita_agendada: 'Visita agendada',
      adocao_concluida: 'Adoção concluída'
    };
    return labels[status];
  }

  linkWhatsapp(match: MatchComPet): string | null {
    const mensagem = `Olá, ${match.pet.ong}! Tenho interesse em adotar o(a) ${match.pet.nome}, com quem dei match no MatchPet. Podemos conversar sobre os próximos passos?`;
    return `https://wa.me/${match.ongWhatsapp}?text=${encodeURIComponent(mensagem)}`;
  }
}