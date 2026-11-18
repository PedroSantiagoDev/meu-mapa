# Progresso

## Agora
- **Recomeço do zero em 2026-11-16, por decisão dele:** "quero estudar os fundamentos bem". O histórico anterior (diagnóstico, sessões de 2026-11-05 a 2026-11-15, vereditos) está em `arquivo/PROGRESSO-ate-2026-11-16.md`. Não vale como veredito. Serve só de consulta para o mentor quando um tópico chegar: lá estão os modelos errados que já apareceram (TCP x TLS, FPM, rebase, getter/setter).
- **Tópico atual:** 1.1 Fundamentos, "Como funciona um computador", no nível do CS50T semana 1. Explicar do zero, sem cobrar o que foi visto antes.
- **Ordem:** a do `ROADMAP.md`, sem pular subtópico da 1.1 (confirmado por ele em 2026-11-16).
- **Linguagem da trilha:** PHP (decisão de 2026-11-10, mantida).
- **Framework da trilha:** Laravel, só na 1.10.
- **Banco da trilha:** a definir.
- **Projeto de prática:** `horizon` (finanças pessoais), começa quando a lógica estiver firme na 1.2.
- **Tempo:** cerca de 2 horas por dia.
- **Formato das sessões (pedido dele em 2026-11-16):** ele diz o que está estudando, estuda sozinho, escreve o que aprendeu e debatemos. Sem vídeos: só texto. Quando faltar material ou o board só tiver vídeo, o mentor pesquisa, confere e indica artigo ou documentação. O mentor mantém: uma pergunta de previsão antes, a escrita sem consulta e um experimento curto depois do debate.
- **Aulas em HTML (pedido dele em 2026-11-17):** depois de cada nota em `notas/`, o mentor gera uma aula em `lessons/` com a skill `/teach` (`.claude/skills/teach/`). Aula completa, nada pela metade, sempre com diagramas do caminho (request, dado, processo). Detalhes e componentes em `NOTES.md`.
- **Comunicação:** aplicar a seção "Comunicação" do `AGENTS.md` em toda sessão (pedido dele em 2026-11-12).

## Revisões agendadas
| Tópico | Próxima revisão | Intervalo atual |
|---|---|---|

## Vereditos
| Data | Tópico | Veredito | Lacunas |
|---|---|---|---|

## Tópicos pulados por decisão minha

## Pendências do board
- Colar a URL completa dos 3 vídeos marcados com ⚠️ no `ROADMAP.md` (1.1 Linux, 2.6 Princípios de qualidade, 3.12 Escalabilidade).
- Confirmar no board o conteúdo de 3.16, cujo link interno está quebrado.

## Padrões de comunicação a cobrar
Herdados da fase anterior, porque são hábitos e não conteúdo:
- Junta vários pedidos numa frase só, sem pontuação.
- Explica pela intenção ("foi feito para") em vez de explicar o mecanismo.
- Roda o experimento sem escrever a previsão antes, e lê a saída com pressa.
- Trava depois de dois "não sei" em vez de chutar.

## Diário
### 2026-11-17: workspace de aulas
- Adotada a skill `/teach`. Criados `MISSION.md` (a confirmar com ele), `NOTES.md`, `RESOURCES.md`, `assets/` (style.css, fluxo.js, quiz.js), `lessons/`, `reference/`, `learning-records/`.
- Fluxo: previsão → ele estuda o Miro → escreve a nota → mentor gera a aula em HTML a partir dos erros da nota → experimento → veredito.

### 2026-11-16: recomeço
- Ele pediu para resetar o progresso e começar os fundamentos do zero. O progresso antigo foi arquivado, não apagado. O item "compilada x interpretada" foi desmarcado no `ROADMAP.md` para ser estudado de novo, na ordem.
- Os experimentos e notas antigos ficam em `experimentos/` e `notas/`. Os novos vão substituir a nota da 1.1 quando chegarmos nela.
