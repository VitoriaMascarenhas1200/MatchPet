import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AuthService } from '../../services/auth';
import { PetService } from '../../services/pets';
import { MatchService } from '../../services/match';
import { OngService } from '../../services/ongs';
import { Pet } from '../../models/pet.model';
import { User } from '../../models/user.model';
import { StatusMatch } from '../../models/match.model';
import { NavbarComponent } from '../../components/navbar/navbar';

interface MatchComPet {
  pet: Pet;
  status: StatusMatch;
  dataMatch: string;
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
    private petService: PetService,
    private matchService: MatchService,
    private ongService: OngService
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getUsuario();

    if (!this.usuario) {
      this.carregando = false;
      return;
    }

    const registros = this.matchService.listar(this.usuario.email);

    if (!registros.length) {
      this.carregando = false;
      return;
    }

    // Busca todos os pets de uma vez e só mostra a lista quando todos chegarem.
    forkJoin(registros.map(r => this.petService.getPetPorId(r.petId))).subscribe(pets => {
      const lista: MatchComPet[] = [];

      registros.forEach((registro, i) => {
        const pet = pets[i];
        if (pet) {
          lista.push({ pet, status: registro.status, dataMatch: registro.dataMatch });
        }
      });

      this.matches = lista.sort(
        (a, b) => new Date(b.dataMatch).getTime() - new Date(a.dataMatch).getTime()
      );
      this.carregando = false;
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

  // Devolve o link do WhatsApp da ONG, ou null se a ONG não tiver número cadastrado.
  linkWhatsapp(match: MatchComPet): string | null {
    const ong = this.ongService.getPorNome(match.pet.ong);
    if (!ong) {
      return null;
    }
    const mensagem = `Olá, ${ong.nome}! Tenho interesse em adotar o(a) ${match.pet.nome}, com quem dei match no MatchPet. Podemos conversar sobre os próximos passos?`;
    return `https://wa.me/${ong.whatsapp}?text=${encodeURIComponent(mensagem)}`;
  }
}