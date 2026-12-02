import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Livro } from '../livro';
import { Editora } from '../editora';
import { ControleEditoraService } from '../controle-editora.service';
import { ControleLivrosService } from '../controle-livros.service';

@Component({ selector: 'app-livro-dados', standalone: false, templateUrl: './livro-dados.component.html' })
export class LivroDadosComponent implements OnInit {
  public livro: Livro = new Livro();
  public autoresForm: string = '';
  public editoras: Array<Editora> = [];
  constructor(private servEditora: ControleEditoraService, private servLivros: ControleLivrosService, private router: Router) {}
  ngOnInit(): void {
    this.editoras = this.servEditora.getEditoras();
    this.livro.codEditora = this.editoras[0]?.codEditora ?? 0;
  }
  incluir = (event: Event): void => {
    event.preventDefault();
    if (!this.livro.titulo.trim() || !this.editoras.some(e => e.codEditora === this.livro.codEditora)) return;
    this.livro.autores = this.autoresForm.split(/\r?\n/).map(autor => autor.trim()).filter(Boolean);
    this.servLivros.incluir(this.livro);
    void this.router.navigateByUrl('/lista');
  };
}
