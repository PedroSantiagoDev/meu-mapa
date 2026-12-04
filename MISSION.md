# Mission: Backend pleno (PHP) até dez/2027

## Why
Sair de júnior e ser contratado/promovido como desenvolvedor backend pleno até dezembro de 2027, resolvendo problemas reais (APIs, banco, filas, performance) sabendo explicar o fundamento por baixo do código.

## Módulo atual: Algoritmos e Estruturas de Dados (o mínimo necessário)
Base: guia do Waine Jr. (`arquivo/`) + CS50x semanas 3, 4 e 5, adaptados para PHP. O usuário marcou o item 1.2 do ROADMAP sem fazer o CS50x; este módulo substitui o curso inteiro pelo recorte que um backend precisa.

## Success looks like
- Dado um trecho de código, dizer a complexidade (O(1), O(log n), O(n), O(n log n), O(n²)) e provar medindo.
- Implementar em PHP, sem consulta: busca binária, merge sort, lista encadeada, pilha, fila, árvore binária de busca.
- Explicar por que `isset($mapa[$k])` é ~O(1) e `in_array` é O(n), e como o array do PHP funciona por baixo (hash table).
- Explicar valor x referência em PHP (arrays copiados, objetos compartilhados) e stack x heap.
- Explicar por que índice de banco é árvore-B (ponte para 1.3 SQL).
- Entregar o projeto **resolvedor de dependências** (grafo, ordenação topológica, detecção de ciclo): o problema do Composer.

## Constraints
- Linguagem: PHP 8.5 (CLI). C só para ler exemplos do CS50, não para escrever.
- Texto e fonte primária em vez de vídeo.
- Sem consulta durante quiz e exercícios; correção no fim.

## Out of scope
- Programação dinâmica, algoritmos gulosos, Huffman, fluxo máximo, Bellman-Ford/Floyd-Warshall, rotações AVL, heapsort, radix sort, tries, programação competitiva. Saber que existem basta.
- Projetos abertos 6.3 (CSE) e 6.4 (colisão) do guia.
