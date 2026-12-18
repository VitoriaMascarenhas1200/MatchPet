import { Pet } from './pet.model';

export type StatusMatch =
  | 'aguardando_contato'
  | 'visita_agendada'
  | 'adocao_concluida';

export interface MatchRegistro {
  pet: Pet;
  ongWhatsapp: string;
  status: StatusMatch;
  dataMatch: string;
}