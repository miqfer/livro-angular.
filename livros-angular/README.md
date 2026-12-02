# Catálogo de Livros — Angular

Projeto prático DGT2809 — Aprofundamento em Desenvolvimento Front-End.

## Execução local

Use Node.js 22 LTS e abra esta pasta no VS Code. Execute no terminal:

```bash
npm install
npm start
```

Acesse http://localhost:4200/. Para gerar a versão de produção, execute `npm run build`.

## Estrutura e funcionamento

- `Livro` e `Editora`: entidades com os campos do roteiro.
- `ControleEditoraService`: três editoras de exemplo, busca pelo código e listagem.
- `ControleLivrosService`: três livros de exemplo e operações de inclusão e exclusão com dados em memória.
- `LivroListaComponent`: tabela Bootstrap, repetição com `*ngFor` e botão de exclusão.
- `LivroDadosComponent`: formulário com `FormsModule`, `ngModel`, validação HTML nativa e autores separados por quebra de linha.
- `AppModule`: registro de serviços em `providers` e componentes não standalone.
- `AppRoutingModule`: rotas `/lista` e `/dados`, navegação via `routerLink` e `router-outlet`.
- Bootstrap instalado via npm e referenciado em `src/index.html`.

Os dados reiniciam ao recarregar a página, conforme a proposta de vetores em memória. Não há banco de dados.

## Roteiro de verificação manual (a executar)

1. Abra o catálogo: três livros iniciais devem aparecer com título, resumo, editora e autores.
2. Clique em Novo e tente salvar sem título: o navegador deve impedir o envio.
3. Preencha título, resumo, editora e dois autores em linhas diferentes. Salve e confira o novo livro na lista.
4. Exclua o livro criado e confira se os demais permanecem.
5. Navegue entre Catálogo e Novo pelo menu superior.

O projeto usa Angular 19 com NgModule para manter a arquitetura solicitada no roteiro. O código foi preparado a partir das instruções recebidas; a instalação das dependências e o teste no navegador precisam ser realizados em ambiente com acesso ao npm.

## Entrega

Crie um repositório `livros-angular` no GitHub, envie os arquivos desta pasta (não envie `node_modules` nem `dist`) e compartilhe o link do repositório na aba Trabalhos da Sala de Aula Virtual. Confira as regras da instituição sobre assistência de IA e revise o código antes da entrega.
