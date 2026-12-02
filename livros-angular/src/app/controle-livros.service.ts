import { Injectable } from '@angular/core';
import { Livro } from './livro';

@Injectable()
export class ControleLivrosService {
  private livros: Array<Livro> = [
    { codigo: 1, codEditora: 2, titulo: 'Use a Cabeça! Java', resumo: 'Introdução à programação orientada a objetos com Java.', autores: ['Bert Bates', 'Kathy Sierra'] },
    { codigo: 2, codEditora: 3, titulo: 'Java: Como Programar', resumo: 'Fundamentos e técnicas de desenvolvimento de software em Java.', autores: ['Paul Deitel', 'Harvey Deitel'] },
    { codigo: 3, codEditora: 1, titulo: 'Design Patterns', resumo: 'Padrões de projeto para software orientado a objetos.', autores: ['Erich Gamma', 'Richard Helm', 'Ralph Johnson', 'John Vlissides'] }
  ];

  obterLivros(): Array<Livro> { return this.livros; }
  incluir(livro: Livro): void {
    const maiorCodigo = this.livros.reduce((maior, atual) => Math.max(maior, atual.codigo), 0);
    livro.codigo = maiorCodigo + 1;
    this.livros.push(livro);
  }
  excluir(codigo: number): void {
    const indice = this.livros.findIndex(livro => livro.codigo === codigo);
    if (indice !== -1) this.livros.splice(indice, 1);
  }
}
