export interface User {
  id: number;
  nome: string;
  email: string;
  token: string;
  aceitouTermos: boolean;
  aceitouLGPD: boolean;
  criadoEm: string;
}