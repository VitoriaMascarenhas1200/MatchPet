import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import { AuthService } from '../../services/auth';
import { PetService } from '../../services/pets';
import { MatchService } from '../../services/match';
import { Pet, PetFiltro } from '../../models/pet.model';
import { User } from '../../models/user.model';
import { NavbarComponent } from '../../components/navbar/navbar';
import { PetDetalheComponent } from '../../components/pet-detalhe/pet-detalhe';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-match',
  templateUrl: './match.html',
  styleUrls: ['./match.css'],
  imports: [ReactiveFormsModule, TitleCasePipe, NavbarComponent, PetDetalheComponent]
})
export class MatchComponent implements OnInit {

  usuario: User | null = null;
  filtroForm!: FormGroup;
  cidades: string[] = [];

  resultados: Pet[] = [];
  carregando = false;
  erro = '';

  petSelecionado: Pet | null = null;

  private petsComMatch = new Set<number>();

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private petService: PetService,
    private matchService: MatchService
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getUsuario();

    this.filtroForm = this.fb.group({
      especie: [''],
      porte: [''],
      faixaEtaria: [''],
      sexo: [''],
      cidade: ['']
    });

    this.petService.getCidades().subscribe(cidades => (this.cidades = cidades));

    if (this.usuario) {
      this.matchService.listar().subscribe(lista => lista.forEach(r => this.petsComMatch.add(r.pet.id)));
    }

    this.buscarPets();
  }

  buscarPets(): void {
    this.carregando = true;
    const filtro = this.filtroForm.value as PetFiltro;

    this.erro = '';
    this.petService.buscarPets(filtro).subscribe({
      next: pets => {
        this.resultados = pets;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Não foi possível falar com o servidor. Tente novamente em instantes.';
        this.resultados = [];
        this.carregando = false;
      }
    });
  }

  limparFiltros(): void {
    this.filtroForm.reset({ especie: '', porte: '', faixaEtaria: '', sexo: '', cidade: '' });
    this.buscarPets();
  }

  verDetalhes(pet: Pet): void {
    this.petSelecionado = pet;
  }

  fecharDetalhe(): void {
    this.petSelecionado = null;
  }

  confirmarMatch(pet: Pet): void {
    if (!this.usuario) {
      return;
    }
    this.erro = '';
    // Regra de negócio: no máximo 3 matches por usuário (a API também valida).
    if (!this.petsComMatch.has(pet.id) && this.petsComMatch.size >= 3) {
      this.erro = 'Você já atingiu o limite de 3 matches. Desfaça um match na tela de Status para dar outro.';
      this.petSelecionado = null;
      return;
    }
    this.matchService.registrarMatch(pet.id).subscribe({
      next: () => this.petsComMatch.add(pet.id),
      error: (e: HttpErrorResponse) => {
        this.erro = e.error?.message ?? 'Não foi possível salvar o match. Tente novamente.';
        this.petSelecionado = null;
      }
    });
  }

  jaTemMatch(pet: Pet): boolean {
    return this.petsComMatch.has(pet.id);
  }
}