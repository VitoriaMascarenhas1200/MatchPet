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

  petSelecionado: Pet | null = null;

  // Ids dos pets que a pessoa já deu match (carregado uma vez, evita ler o localStorage a cada card).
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

    this.cidades = this.petService.getCidades();

    if (this.usuario) {
      this.matchService.listar(this.usuario.email).forEach(r => this.petsComMatch.add(r.petId));
    }

    // Já mostra os pets assim que a página abre.
    this.buscarPets();
  }

  buscarPets(): void {
    this.carregando = true;
    const filtro = this.filtroForm.value as PetFiltro;

    this.petService.buscarPets(filtro).subscribe(pets => {
      this.resultados = pets;
      this.carregando = false;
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
    this.matchService.registrarMatch(this.usuario.email, pet.id);
    this.petsComMatch.add(pet.id);
  }

  jaTemMatch(pet: Pet): boolean {
    return this.petsComMatch.has(pet.id);
  }
}