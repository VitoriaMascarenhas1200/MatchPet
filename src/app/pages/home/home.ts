import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { PetService } from '../../services/pets';
import { Pet } from '../../models/pet.model';
import{ IconePataComponent } from '../../components/icone-pata/icone-pata';
import { IdadePetPipe } from '../../pipes/idade-pet.pipe';
import { NavbarComponent } from '../../components/navbar/navbar';
import { ModalComponent } from '../../components/modal/modal';
import { PetDetalheComponent } from '../../components/pet-detalhe/pet-detalhe';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  imports: [NavbarComponent, ModalComponent, PetDetalheComponent, IdadePetPipe, IconePataComponent]
})
export class HomeComponent implements OnInit, OnDestroy {

  petsRecentes: Pet[] = [];

  // Imagens do carrossel (coloque os arquivos em public/img/carrossel/).
  readonly slides = [
    '/img/carrossel1.jpg',
    '/img/carrossel2.jpg',
    '/img/carrossel3.jpg'
  ];
  slideAtivo = 0;
  private carrosselTimer?: ReturnType<typeof setInterval>;

  petSelecionado: Pet | null = null;
  mostrarModalLoginNecessario = false;

  constructor(
    private authService: AuthService,
    private petService: PetService,
    private router: Router
  ) {}

  carregandoPets = true;
  servidorDemorando = false;
  erroPets = false;
  private avisoTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.carregarPets();
    this.iniciarCarrossel();
  }

  carregarPets(): void {
    this.carregandoPets = true;
    this.erroPets = false;
    this.servidorDemorando = false;
    // A API gratuita pode levar cerca de 1 minuto para acordar: avisa depois de 5 s.
    this.avisoTimer = setTimeout(() => (this.servidorDemorando = true), 5000);
    this.petService.getPetsRecentes().subscribe({
      next: pets => {
        this.petsRecentes = pets;
        this.finalizarCarga();
      },
      error: () => {
        this.erroPets = true;
        this.finalizarCarga();
      }
    });
  }

  private finalizarCarga(): void {
    clearTimeout(this.avisoTimer);
    this.carregandoPets = false;
    this.servidorDemorando = false;
  }

  ngOnDestroy(): void {
    this.pausarCarrossel();
    clearTimeout(this.avisoTimer);
  }

  // ---------- Carrossel ----------

  iniciarCarrossel(): void {
    this.pausarCarrossel();
    // Respeita quem pediu menos animação no sistema operacional.
    this.carrosselTimer = setInterval(() => this.proximo(), 5000);
  }

  pausarCarrossel(): void {
    if (this.carrosselTimer) {
      clearInterval(this.carrosselTimer);
      this.carrosselTimer = undefined;
    }
  }

  proximo(): void {
    this.slideAtivo = (this.slideAtivo + 1) % this.slides.length;
  }

  anterior(): void {
    this.slideAtivo = (this.slideAtivo - 1 + this.slides.length) % this.slides.length;
  }

  irParaSlide(indice: number): void {
    this.slideAtivo = indice;
    this.iniciarCarrossel(); // reinicia a contagem após o clique
  }

  // ---------- Ações ----------

  darMatch(): void {
    if (this.authService.isLogado()) {
      this.router.navigate(['/match']);
    } else {
      this.router.navigate(['/login'], { queryParams: { redirect: '/match' } });
    }
  }

  // Só mostra os detalhes se estiver logado; senão pede login/cadastro.
  verDetalhes(pet: Pet): void {
    if (this.authService.isLogado()) {
      this.petSelecionado = pet;
    } else {
      this.mostrarModalLoginNecessario = true;
    }
  }

  fecharDetalhe(): void {
    this.petSelecionado = null;
  }

  fecharModalLoginNecessario(): void {
    this.mostrarModalLoginNecessario = false;
  }

  irParaLogin(): void {
    this.mostrarModalLoginNecessario = false;
    this.router.navigate(['/login'], { queryParams: { redirect: '/match' } });
  }
}