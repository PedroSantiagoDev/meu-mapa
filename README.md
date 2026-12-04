# O Mapa do Arquiteto

Meu repositório de estudo para sair de **júnior** e virar **desenvolvedor backend pleno (PHP) até dezembro de 2027**.

Um agente de IA (Claude Code) faz o papel de mentor e treinador. Ele monta as aulas, me testa e corrige. **O código, as respostas e o raciocínio são meus.** A IA serve para aprender, não para pular o aprendizado.

## Como funciona

- **Prática deliberada:** o mentor descobre onde estou fraco e concentra o treino ali.
- **Método do livro *Make It Stick*:**
  - lembrar de memória em vez de reler;
  - tentar antes de ver a solução;
  - receber a correção só no fim;
  - revisar com intervalos crescentes (1, 3, 7, 21 e 60 dias);
  - misturar os assuntos nos testes;
  - calibrar: "acho que sei" não conta, só conta o que eu consigo provar.
- **Toda sessão termina com algo que eu escrevi e que roda.**
- **O fundamento vem antes da ferramenta:** o framework se aprende rápido, e o que importa é o que está por baixo dele.

As regras completas do mentor estão em [`AGENTS.md`](AGENTS.md).

## Estrutura

| Arquivo / pasta | O que é |
|---|---|
| [`ROADMAP.md`](ROADMAP.md) | A trilha completa, de júnior a arquiteto: o mapa, não um trilho fixo |
| [`PROGRESSO.md`](PROGRESSO.md) | Estado atual: assuntos, dívidas, revisões agendadas e plano das próximas aulas. O mentor lê este arquivo no começo de cada sessão |
| [`MISSION.md`](MISSION.md) | Por que estou estudando e como é o sucesso no módulo atual |
| [`RESOURCES.md`](RESOURCES.md) | Fontes confiáveis usadas nas aulas (CS50, Feofiloff/IME-USP, manual do PHP) |
| [`NOTES.md`](NOTES.md) | Minhas preferências de como quero aprender |
| `lessons/` | Aulas em HTML, geradas com a skill `/teach` (abrir no navegador) |
| `assets/` | Componentes que as aulas compartilham (estilo e quiz com correção no fim) |
| `lab/` | Meu código: exercícios e experimentos, escritos por mim |
| `.agents/skills/teach/` | A skill [`teach`](https://github.com/mattpocock/skills) usada para montar as aulas |

## Módulo atual: Algoritmos e Estruturas de Dados

O mínimo de algoritmos e estruturas de dados que um backend precisa, em PHP. A base é o CS50x (semanas 3 a 5) e o guia de AED do Waine Oliveira Jr. São 11 aulas: começam no Big-O medido com cronômetro e terminam no projeto de um **resolvedor de dependências**, o mesmo problema que o Composer resolve. O plano detalhado está no [`PROGRESSO.md`](PROGRESSO.md).

## Como estudar

1. Abra uma sessão do Claude Code na pasta do repositório.
2. O mentor lê o `PROGRESSO.md` e faz primeiro as revisões que venceram.
3. Ele abre a aula do dia, que está em `lessons/`.
4. Eu resolvo sem consulta, com cronômetro, e mando o resultado para ele corrigir.

> Materiais de terceiros (PDFs licenciados) ficam em `arquivo/` e não são versionados.
