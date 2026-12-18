import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { MatchService } from '../../services/match';
import { Pet } from '../../models/pet.model';
import { User } from '../../models/user.model';
import { StatusMatch } from '../../models/match.model';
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
  imports: [DatePipe, RouterLink, NavbarComponent]
})
export class StatusComponent implements OnInit {

  usuario: User | null = null;
  matches: MatchComPet[] = [];
  carregando = true;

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