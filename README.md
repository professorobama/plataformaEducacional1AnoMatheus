# EducaPlay Kids — Versão 3.0

Plataforma educativa infantil em HTML5, CSS3 e JavaScript puro.

## Conteúdo atual

- 5 disciplinas ativas:
  - Matemática
  - Língua Portuguesa
  - Ciências
  - Inglês
  - Pensamento Computacional
- 10 fases por disciplina
- 5 questões por fase
- 50 questões por disciplina
- 250 questões no total

## Recursos

- Responsivo para mobile, tablet, notebook, desktop e Smart TV
- Navegação por toque, mouse, teclado e controle remoto
- Tela cheia
- Sons e leitura por voz com botão de ativar/desativar
- Progresso salvo no navegador
- Relatório pedagógico com acertos, erros e habilidades para melhorar

## Como testar

Abra o arquivo `index.html` no navegador.

No VS Code, recomenda-se usar a extensão Live Server:

1. Abra a pasta do projeto no VS Code.
2. Clique com o botão direito em `index.html`.
3. Selecione `Open with Live Server`.

## Estrutura

```txt
educaplay-kids-250-questoes/
├── index.html
├── css/
│   └── styles.css
└── js/
    ├── game-data.js
    └── app.js
```

## Onde editar as perguntas

Todas as disciplinas, fases e questões ficam em:

```txt
js/game-data.js
```

## Onde editar a lógica do jogo

A lógica de navegação, fases, pontuação, relatório, som e progresso fica em:

```txt
js/app.js
```
