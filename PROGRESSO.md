# Progresso

## Agora
- **Recomeço do zero em 2026-11-18.** Nada do histórico anterior vale como veredito.
- **Tópico atual:** 1.1 Fundamentos, "Linguagem compilada x interpretada" (nota inicial em `notas/fundamentos.md`).
- **Próxima sessão (2026-11-21):** revisão da 1.1 "Como funciona um computador" e depois a nota sem consulta `notas/1.1-linguagem-compilada-interpretada.md` (compilado x interpretado; C no Mac ARM x Python; as duas perdas do interpretado e o porquê; bytecode/VM x VirtualBox; experimento do `teste.php`). Prática, quebra, erro escondido e público diferente já foram feitos em 2026-11-20.
- **Linguagem:** PHP, só PHP até a prova da Fase 1.
- **Prova da Fase 1:** API de carteira digital com Pix simulado (ver `AGENTS.md`).

## Revisões agendadas
| Tópico | Próxima revisão | Intervalo atual |
|---|---|---|
| 1.1 Como funciona um computador | 2026-11-21 | 1 dia (depois 3, 7, 21, 60) |

## Vereditos
| Data | Tópico | Veredito | Lacunas |
|---|---|---|---|
| 2026-11-20 | 1.1 Como funciona um computador | Parcial | Volátil x não volátil ausente da nota; não diz quem comanda a cópia disco → RAM (RAM passiva, CPU rodando o SO); UTF-8 sem o mecanismo (bit inicial 0 = ASCII, 110/1110/11110 + bytes 10). Nota foi remendada, não reescrita. |
| 2026-11-20 | 1.1 Como funciona um computador | Aprendido | Volátil e UTF-8 fechados oralmente; as duas linhas da nota foram transcritas pelo mentor (aluno cansado). Na revisão, cobrar o porquê do UTF-8 ser compatível com ASCII sem dica. |

## Ficou para depois
<!-- Tópicos vistos só no básico, para voltar quando um tópico seguinte precisar. -->
- Swap: por que RAM cheia deixa o computador lento. Voltar em 1.1 "Como os programas rodam na memória".

## Tópicos pulados por decisão minha

## Simulados de entrevista
| Data | Tópicos | Onde travei |
|---|---|---|

## Padrões de comunicação a cobrar
- (2026-11-20) Responder o "o quê" sem o "por quê" (ex.: "o á precisa de 2 bytes").
- (2026-11-20) Explicação em uma frase única, sem pontuação, mesmo quando pedidas 3 frases (prateleira, gerente de produto). Para público de fora, usa jargão ("tempo de compilação", "analisador estático").
- (2026-11-20) Escrita: verbo no infinitivo no lugar do conjugado ("a CPU realizar", "o SO levar") e "e" no lugar de "é".

## Pendências do board
- Confirmar no board o conteúdo de 3.16, cujo link interno está quebrado.

## Diário
<!-- Uma linha por dia sobre o que aprendi. Vira história para entrevista. -->
- 2026-11-20 (noite): compilado x interpretado. Provei com PHP que ele compila o arquivo inteiro antes de rodar (parse error não imprime nada) e que função inexistente só quebra na execução. Testes e PHPStan fazem o papel do compilador.
- 2026-11-20: binário, ASCII x UTF-8 com `xxd` (strlen x mb_strlen), funil de memória, cache dentro da CPU, por que RAM e não SSD resolve lentidão.
