import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';
import { ModalComponent } from '../modal/modal';
import { IdadePetPipe } from '../../pipes/idade-pet.pipe';
import { Especie, Pet } from '../../models/pet.model';

// Vacina e castração só fazem sentido para estas espécies.
const ESPECIES_COM_VACINA_E_CASTRACAO: Especie[] = ['cachorro', 'gato', 'coelho'];

@Component({
  selector: 'app-pet-detalhe',
  imports: [ModalComponent, RouterLink, TitleCasePipe, IdadePetPipe],
  templateUrl: './pet-detalhe.html',
  styleUrl: './pet-detalhe.css'
})
export class PetDetalheComponent {

  @Input({ required: true }) pet!: Pet;

  // 'ir-para-match' (home): botão que leva para a tela de match.
  // 'confirmar-match' (tela de match): botão que confirma o match.
  @Input() acao: 'ir-para-match' | 'confirmar-match' = 'ir-para-match';
  @Input() matchConfirmado = false;

  @Output() confirmar = new EventEmitter<void>();
  @Output() fechar = new EventEmitter<void>();

  get mostrarSaude(): boolean {
    return ESPECIES_COM_VACINA_E_CASTRACAO.includes(this.pet.especie);
  }
}