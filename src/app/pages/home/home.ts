import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { PetService } from '../../services/pets';
import { Pet } from '../../models/pet.model';
import { IdadePetPipe } from '../../pipes/idade-pet.pipe';
import { NavbarComponent } from '../../components/navbar/navbar';
import { ModalComponent } from '../../components/modal/modal';
import { PetDetalheComponent } from '../../components/pet-detalhe/pet-detalhe';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  imports: [NavbarComponent, ModalComponent, PetDetalheComponent, IdadePetPipe]
})
export class HomeComponent implements OnInit, OnDestroy {

  petsRecentes: Pet[] = [];

  // Imagens do carrossel (coloque os arquivos em public/img/carrossel/).
  readonly slides = [
    '/img/carrossel/slide-1.jpg',
    '/img/carrossel/slide-2.jpg',
    '/img/carrossel/slide-3.jpg'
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

  ngOnInit(): void {
    this.petService.getPetsRecentes().subscribe(pets => {
      this.petsRecentes = pets;
    });
    this.iniciarCarrossel();
  }

  ngOnDestroy(): void {
    this.pausarCarrossel();
  }

  // ---------- Carrossel ----------

  iniciarCarrossel(): void {
    this.pausarCarrossel();

    // Respeita quem pediu menos animação no sistema operacional.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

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