import { Injectable } from '@angular/core';
import { Ong } from '../models/ong.model';

@Injectable({
  providedIn: 'root'
})
export class OngService {

  // Dados simulados. Com a API, virão da tabela de ONGs.
  // Troque os números pelos WhatsApp reais de cada ONG.
  private ongs: Ong[] = [
    { nome: 'ONG Patinhas do Bem', whatsapp: '5571991234001' },
    { nome: 'Instituto Focinhos Felizes', whatsapp: '5571991234002' },
    { nome: 'Abrigo Amigo Fiel', whatsapp: '5571991234003' },
    { nome: 'Refúgio Patas Miúdas', whatsapp: '5571991234004' }
  ];

  getPorNome(nome: string): Ong | undefined {
    return this.ongs.find(o => o.nome === nome);
  }
}