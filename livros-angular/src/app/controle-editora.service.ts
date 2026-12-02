import { Injectable } from '@angular/core';
import { Editora } from './editora';

@Injectable()
export class ControleEditoraService {
  private editoras: Array<Editora> = [
    { codEditora: 1, nome: 'Addison Wesley' },
    { codEditora: 2, nome: 'Alta Books' },
    { codEditora: 3, nome: 'Pearson' }
  ];

  getEditoras(): Array<Editora> { return this.editoras; }
  getNomeEditora(codEditora: number): string {
    return this.editoras.filter(editora => editora.codEditora === codEditora)[0]?.nome ?? 'Editora não encontrada';
  }
}
