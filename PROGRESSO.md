# Progresso

> **Trilha (2026-12-03):** o item 1.2 "Algoritmos e estruturas de dados" do ROADMAP foi marcado sem estudo. Substituído pelo módulo mínimo de AED (ver `MISSION.md`), baseado no guia do Waine Jr. + CS50x semanas 3–5, em PHP, via `/teach`.

## Assuntos
- **1.2 Lógica de programação (PHP), Parte 1: tipos, coerção e comparações**: Parcial. Falta diferenciar *type juggling* (implícito) de *type casting* (explícito), explicitar `===`, a regra do PHP 8 para número vs string não numérica (`0 == ""`) e o ciclo Entrada → Transformação → Saída. (2026-12-01)

## Próxima sessão (2026-12-04)
1. Fechar pendências da 0001 em `lab/aed/00-diagnostico.php`, sem consulta:
   - `maior`: lista vazia sem Warning e sem depender da chave 0;
   - `contem`: voltar a devolver `bool` sem perder a contagem;
   - `inverter` (não feito);
   - explicar busca binária em 2–3 linhas e por que exige array ordenado (vira a 1ª pergunta da 0002);
   - responder se já tinha visto busca binária antes.
2. Mentor corrige e só então monta a lição 0002 (ajustada ao que as pendências mostrarem).

## Plano do módulo AED (definido em 2026-12-03, a partir do diagnóstico)
Foco: **modelo de custo** (Big-O medido), não sintaxe. Notes do CS50 só são lidas **depois** de tentar o exercício da lição.

| # | Lição | CS50x (notes) | Guia Waine | Por quê | Status |
|---|-------|---------------|------------|---------|--------|
| 0001 | Diagnóstico + revisão de tipos | — | — | medir o ponto de partida | feita (pendências) |
| 0002 | Big-O medindo: linear x binária; `in_array` x `isset` no cronômetro | 3: Linear Search, Binary Search, Running Time | 2 (empírico), 5.2 busca | erro "tenho certeza" da Q8 | — |
| 0003 | Recursão | 3: Recursion | — | pré-requisito de merge sort e árvores | — |
| 0004 | Ordenação: selection/bubble x merge sort | 3: Selection Sort, Bubble Sort, Merge Sort | 5.2 | O(n²) x O(n log n) | — |
| 0005 | Memória: stack x heap, valor x referência no PHP | 4: Memory, Pointers, Copying and malloc, Swapping, Garbage Values (só ler) | 4 pré-requisitos | acertou Q4/Q5: rápida | — |
| 0006 | Lista encadeada com objetos PHP | 5: Arrays, Linked Lists | 5.1 | erro da Q6 | — |
| 0007 | Pilha e fila (implementar, depois SplStack/SplQueue) | 5: Queues, Stacks | 5.1 | acertou Q7: rápida | — |
| 0008 | Hash table: por que `isset` é O(1); o que `$nums[0]` significa | 5: Hashing and Hash Tables | 5.3 HashMap | porquê da Q8 e do bug do `maior` | — |
| 0009 | Árvore binária de busca → índice árvore-B | 5: Trees | 5.2 BST, 5.3 árvore-B | ponte para 1.3 SQL | — |
| 0010 | Grafos, BFS/DFS, detecção de ciclo | — | 5.3 grafos, 5.4 ciclos | base do projeto | — |
| 0011 | Projeto: resolvedor de dependências | — | 6.2 | é o que o Composer faz | — |

Fora do módulo: CS50 semanas 0–2 e 6+, Tries, Structs, Hexadecimal, Valgrind, File I/O; guia 5.4 (exceto ciclos), 6.3, 6.4; quick/heap/radix sort e AVL só como conceito.

## Diagnóstico 0001 (2026-12-03)
- Quiz: 8/10. Certeza: chutei 1✓/0✗, acho 2✓/1✗, sei 5✓/1✗. Errou a 6 ("ambas estruturas: custo constante" para inserir no começo) e a 8 ("ambos crescem igualmente" para isset x in_array). Mesma raiz: não tem modelo de custo por estrutura (trata o array do PHP como caixa-preta). Alvo das lições 0006 e 0008. A 8 foi com "tenho certeza": modelo mental errado (acha que `isset` também fica mais lento com n). Prioridade alta na 0008.
- Código: `foreach`/`while`/`return`/`===`/`strict_types` ok. Busca binária correta (19 passos), mas é preciso confirmar que saiu da cabeça dele: refazer na 0002 sem o arquivo.
- Erros: `maior` começava em 0, corrigido para `$nums[0]` (negativos ok; lista vazia gera Warning "Undefined array key 0" e depende disso para devolver null; quebra com chaves que não começam em 0); `contem` trocou o contrato `bool` → `array` (um array não vazio é sempre truthy); `inverter` não foi feito; explicação da busca binária não foi enviada.

## Dívidas
- **Casos de borda (lista vazia, negativos, valor inicial)**: não testa os limites da própria função. Cobrar em toda lição: escrever os casos de teste antes do código. (2026-12-03)
- **Contrato de função**: mudou o tipo de retorno pedido para encaixar a medição. (2026-12-03)

## Não sei se está certo
- *(nenhum item registrado ainda)*

## Revisões
- **1.2 Tipos, coerção e comparações (PHP)**: acertou Q1 e Q2 da 0001 (2026-12-03) → próxima em **2026-12-06**.
- **Custo de estruturas (Q6 e Q8 da 0001)**: explicar sem consulta por que inserir no começo de array PHP é O(n) e por que `isset` não cresce com n → **2026-12-06**.

## Fundamento x ferramenta
- Última semana: ~100% fundamento.

## Comunicação
- **Precisão de termos:** inventou termo ("equalização de tipo"), confundiu *type juggling* com *type casting*, escreveu "floot" onde era `bool`.
- **Escrita nas notas:** parágrafos corridos sem pontuação e erros de digitação que prejudicam a clareza técnica.

## Simulados
- *(nenhum ainda)*

## Posts
- *(nenhum publicado ainda; meta: 2/semana a partir de assuntos com "Aprendido")*
