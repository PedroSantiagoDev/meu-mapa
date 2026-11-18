# Notas do mentor

## Fluxo combinado (2026-11-17)
1. Mentor faz uma pergunta de previsão sobre o subtópico.
2. Aluno estuda o material do board (Miro) / `ROADMAP.md` sozinho.
3. Aluno escreve a nota sem consulta em `notas/<id>-<tema>.md`.
4. Mentor lê a nota e gera a aula em `lessons/NNNN-<tema>.html`, focada em corrigir os erros e fechar as lacunas da nota, mais o `reference/` correspondente.
5. Debate, experimento real, quebra, veredito (método do `AGENTS.md`).

## Preferências das aulas (pedido dele em 2026-11-17)
- **Completa.** Nada pela metade, sem enrolação. Se um conceito aparece, ele é explicado até o fim: o mecanismo, não só a intenção. Isso vence o "lesson should be short" da skill: o escopo é um subtópico do ROADMAP, mas dentro dele tudo é fechado.
- **Visual sempre.** Diagramas do caminho das coisas: o caminho do request, o caminho do dado entre disco → RAM → cache → CPU, etc. Usar `assets/fluxo.js` (fluxo passo a passo) e SVG inline. Pelo menos um diagrama de fluxo por aula.
- Português do Brasil. Sem vídeo, só texto como fonte primária.
- Cada aula termina com: quiz de recuperação (`assets/quiz.js`), fonte primária, link para a referência e lembrete de tirar dúvidas com o mentor.

## Componentes em `assets/`
- `style.css`: tipografia, cores (claro/escuro), callouts, tabelas, impressão.
- `fluxo.js`: diagrama de caminho com nós e setas, navegável passo a passo (`<div class="fluxo" data-passos='[...]'>`).
- `quiz.js`: quiz com feedback imediato (`<div class="quiz" data-quiz='[...]'>`).
