import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'idadePet' })
export class IdadePetPipe implements PipeTransform {
  transform(anos: number, formato: 'curto' | 'longo' = 'curto'): string {
    if (anos === 0) {
      return formato === 'longo' ? 'Filhote (menos de 1 ano)' : 'Filhote';
    }
    return anos === 1 ? '1 ano' : `${anos} anos`;
  }
}