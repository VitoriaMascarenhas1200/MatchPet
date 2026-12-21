import { HttpErrorResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminService, MatchAdmin, Ong, PetAdmin, Resumo } from '../../services/admin';
import { StatusMatch } from '../../models/match.model';
import { NavbarComponent } from '../../components/navbar/navbar';

type Aba = 'resumo' | 'pets' | 'matches';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.html',
  styleUrls: ['./admin.css'],
  imports: [ReactiveFormsModule, DatePipe, NavbarComponent]
})
export class AdminComponent implements OnInit {
  private fb = inject(FormBuilder);
  private admin = inject(AdminService);

  aba: Aba = 'resumo';
  resumo: Resumo | null = null;
  ongs: Ong[] = [];
  pets: PetAdmin[] = [];
  matches: MatchAdmin[] = [];

  erro = '';
  aviso = '';
  formAberto = false;
  editandoId = 0; // 0 = novo pet
  excluindoId = 0;

  readonly especies = ['cachorro', 'gato', 'coelho', 'hamster', 'calopsita', 'periquito', 'porquinho-da-india'];
  readonly statusOpcoes: StatusMatch[] = ['aguardando_contato', 'visita_agendada', 'adocao_concluida'];
  readonly statusTexto: Record<StatusMatch, string> = {
    aguardando_contato: 'Aguardando contato',
    visita_agendada: 'Visita agendada',
    adocao_concluida: 'Adoção concluída'
  };

  petForm = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(2)]],
    especie: ['cachorro', Validators.required],
    raca: ['', Validators.required],
    porte: ['medio', Validators.required],
    faixaEtaria: ['adulto', Validators.required],
    idadeAnos: [1, [Validators.required, Validators.min(0), Validators.max(40)]],
    sexo: ['macho', Validators.required],
    cidade: ['', Validators.required],
    estado: ['BA', [Validators.required, Validators.minLength(2), Validators.maxLength(2)]],
    ongId: [0, [Validators.required, Validators.min(1)]],
    foto: ['', Validators.required],
    descricao: ['', Validators.required],
    temperamento: [''],
    vacinado: [false],
    castrado: [false],
    dataResgate: [new Date().toISOString().slice(0, 10), Validators.required]
  });

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.erro = '';
    this.admin.resumo().subscribe({ next: r => (this.resumo = r), error: e => this.falha(e) });
    this.admin.ongs().subscribe({ next: o => (this.ongs = o), error: e => this.falha(e) });
    this.admin.pets().subscribe({ next: p => (this.pets = p), error: e => this.falha(e) });
    this.admin.matches().subscribe({ next: m => (this.matches = m), error: e => this.falha(e) });
  }

  nomeOng(id: number): string {
    return this.ongs.find(o => o.id === id)?.nome ?? '-';
  }

  // ---------- Pets ----------
  novoPet(): void {
    this.editandoId = 0;
    this.petForm.reset({
      especie: 'cachorro', porte: 'medio', faixaEtaria: 'adulto', idadeAnos: 1, sexo: 'macho', estado: 'BA',
      ongId: this.ongs[0]?.id ?? 0, dataResgate: new Date().toISOString().slice(0, 10)
    });
    this.formAberto = true;
    this.aviso = '';
  }

  editarPet(p: PetAdmin): void {
    this.editandoId = p.id;
    this.petForm.reset({ ...p, temperamento: p.temperamento ?? '' });
    this.formAberto = true;
    this.aviso = '';
  }

  cancelarForm(): void {
    this.formAberto = false;
  }

  salvarPet(): void {
    if (this.petForm.invalid) {
      this.petForm.markAllAsTouched();
      return;
    }
    this.erro = '';
    const pet = { ...this.petForm.getRawValue(), id: this.editandoId } as PetAdmin;
    const chamada = this.editandoId ? this.admin.atualizarPet(pet) : this.admin.criarPet(pet);
    chamada.subscribe({
      next: () => {
        this.formAberto = false;
        this.aviso = this.editandoId ? 'Pet atualizado.' : 'Pet cadastrado.';
        this.carregar();
      },
      error: e => this.falha(e)
    });
  }

  excluirPet(id: number): void {
    this.admin.excluirPet(id).subscribe({
      next: () => {
        this.excluindoId = 0;
        this.aviso = 'Pet excluído.';
        this.carregar();
      },
      error: e => this.falha(e)
    });
  }

  // ---------- Matches ----------
  mudarStatus(match: MatchAdmin, evento: Event): void {
    const select = evento.target as HTMLSelectElement;
    const novo = select.value as StatusMatch;
    this.admin.atualizarStatus(match.id, novo).subscribe({
      next: () => {
        match.status = novo;
        this.aviso = 'Status atualizado.';
        this.admin.resumo().subscribe(r => (this.resumo = r));
      },
      error: e => {
        select.value = match.status;
        this.falha(e);
      }
    });
  }

  private falha(e: HttpErrorResponse): void {
    this.aviso = '';
    this.erro = e.status === 0
      ? 'Não foi possível conectar ao servidor.'
      : e.error?.message ?? 'Não foi possível concluir a operação. Confira os dados e tente de novo.';
  }
}