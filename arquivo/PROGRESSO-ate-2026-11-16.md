# Progresso

## Agora
- **Tópico atual:** 1.2 Escolha uma linguagem (PHP), a partir de 2026-11-08, por decisão dele. A 1.1 ficou incompleta (ver "Tópicos pulados").
- **Ao abrir a próxima sessão:**
  1. Revisão sem consulta, até 3 perguntas, só sobre o que foi estudado na trilha em sessões anteriores. Não usar as lacunas do diagnóstico como revisão: elas são cobradas quando o tópico chegar (FPM e Octane em 1.1 e 1.10; Git em 1.4; TLS em 1.9; encapsulamento em 1.2).
  2. Pedaço em andamento: 1.2 "Lógica + algoritmos e estruturas de dados", juntos (decisão dele em 2026-11-15; antes eram dois pedaços em sequência). Cada algoritmo é usado como exercício de lógica: resolver à mão, montar a tabela de estado, só então codar em PHP com teste, e depois refazer em kata de memória. Primeiro: retomar o `experimentos/1.2-logica/maior-sequencia.php` (ele ainda não respondeu aos passos 1 e 2: percorrer `[60, 70, 10, 80, 90, 100, 5]` com limite 50 à mão e dizer quais variáveis precisa e o que cada uma guarda) e pedir sem consulta o estado do `descompactar`. Em seguida, entrar em DSA pela busca linear, busca binária e bubble sort (os do curso do Primeagen que mais treinam estado e laço). Não inclui ainda: recursão, árvores, grafos. O horizon começa quando ele resolver um problema novo sem dica, com tabela de estado.
  3. Cobrar em toda resposta: "o que isso custa?" e a previsão escrita antes de rodar.
  4. Comunicação (pedido dele em 2026-11-12): aplicar a seção "Comunicação" do `AGENTS.md` a partir desta sessão. Ainda sem padrões registrados.
- **Linguagem da trilha:** PHP em tudo, aplicação e experimentos (decisão dele em 2026-11-10, para evoluir mais rápido; antes era Go nos experimentos de baixo nível). Os experimentos antigos em Go ficam como estão. Custo avisado: na 2.10 (concorrência), o PHP não tem threads no modelo FPM, então a concorrência vai ser estudada com requisições paralelas, banco e Redis. Memória, ponteiros e paralelismo dentro de um processo ficam no nível conceitual. Uma segunda linguagem será reavaliada depois da prova da Fase 1.
- **Banco da trilha:** a definir.
- **Framework da trilha:** Laravel.
- **Projeto de prática:** `horizon` (`/home/pedro/Work/horizon`), recomeçado do zero em 2026-11-10 (o que existia era só o starter kit do Laravel). Problema: as finanças pessoais dele, com gastos diários, custo do cartão e previsibilidade. Linguagem: PHP. Confirmado por ele em 2026-11-13 (a pasta não existe mais; recriar quando a lógica estiver firme). O projeto cresce junto com a trilha (1.2 regras em PHP puro com testes; 1.3 SQL com PDO; 1.7/1.8 HTTP à mão; Laravel só na 1.10). Escopo inicial sugerido: lançamentos, cartão com parcelas e projeção de faturas. Orçamento, metas e diagnóstico ficam para depois.
- **Tempo:** cerca de 2 horas por dia (estimativa inicial; rever depois de algumas semanas).

## Revisões agendadas
| Tópico | Próxima revisão | Intervalo atual |
|---|---|---|
| 1.1 Linguagem compilada x interpretada | 2026-11-11 | 3 dias |

## Vereditos
| Data | Tópico | Veredito | Lacunas |
|---|---|---|---|
| 2026-11-08 | 1.1 Linguagem compilada x interpretada (nível básico) | Aprendido | Para depois: internos do compilador e da Zend VM |

## Tópicos pulados por decisão minha
- **1.1 "Como funciona um computador" (2026-11-08), para voltar depois.** Sem veredito. Ficam para trás: a nota sem consulta no nível do CS50T e o veredito. A medição de latência (`experimentos/1.1-latencia/`, com `percorrer` por escrever) passa para "Como os programas rodam na memória". Os subtópicos seguintes de memória e processador dependem desse básico. Ao voltar, reexplicar do zero, sem cobrar o que foi visto nesta sessão.
- **Restante da 1.1 (2026-11-08), para voltar depois.** Avancei para a 1.2 sem estudar: "Como os programas rodam na memória", "Como os processadores funcionam", "Sistemas Operacionais" e "Linux". Aviso dado: esses assuntos não voltam como tópico no roadmap, e "Concorrência e paralelismo" (2.10) e "Utilização e saturação de recursos" (3.11) dependem deles.

## Pendências do board
- Colar a URL completa dos 3 vídeos marcados com ⚠️ no `ROADMAP.md` (1.1 Linux, 2.6 Princípios de qualidade, 3.12 Escalabilidade).
- Confirmar no board o conteúdo de 3.16, cujo link interno está quebrado.

## Diário
### 2026-11-05: diagnóstico, parte 1 (o que acontece ao acessar uma URL)
- **Sabe:** o DNS traduz nome em IP; o servidor procura a rota e pode devolver 404.
- **Corrigir:** o DNS resolve o nome do domínio (`exemplo.com`), não a URL inteira.
- **Não citou:** cache de DNS, conexão TCP, TLS, formato da requisição HTTP, o caminho dentro do servidor e a renderização no navegador.
- **Requisição (resposta 2):** sabe que vão o método (GET, POST...) e o caminho `/produtos`.
- **Modelo errado:** acha que o DNS "redireciona" para o IP; na verdade, o DNS só responde e quem conecta é o navegador.
- **Não citou:** conexão (TCP, TLS, porta), cabeçalhos (`Host`), versão do HTTP.
- **Experimento `curl -v` (resposta 3):** achou o cabeçalho `Host` sozinho ✓. Entende que o status (404) vem separado do corpo HTML ✓. Vê o handshake como "uma ligação com verificações de segurança": a ideia é boa, mas mistura TCP e TLS e não sabe o que o TLS garante.
- **Hábito a corrigir:** rodou o experimento sem escrever a previsão antes.
- **CDN/cache:** entendeu sozinho que a Cloudflare fica na frente da origem ✓. Achou que `age` era o tempo que o servidor está ligado ✗. Previu que o `age` cairia; ele subiu (5670 → 7227 → 7238). Depois corrigiu o modelo sozinho: o `age` mostra há quanto tempo a cópia está guardada, e não quanto falta para expirar ✓. Primeira previsão feita antes de rodar ✓.
- **Expiração do cache:** chutou que a Cloudflare consulta a origem para ver se algo mudou. Esse mecanismo existe (revalidação, 304), mas ele não sabia que quem define o tempo é a origem, via `Cache-Control`, nem que a revalidação só acontece depois que a cópia vence.
- **Retrato da web (1.6 e 1.7):** tem intuição boa e aprende rápido com experimento. Lacunas: TCP vs TLS, cabeçalhos HTTP, cache (Cache-Control, revalidação), papel de CDN e proxy. Ainda não é veredito: o tópico vai ser estudado de verdade quando chegarmos nele.
- **Próximo no diagnóstico:** 1.1 Fundamentos (compilada vs interpretada, memória), depois Git, SQL e orientação a objetos.

### 2026-11-05: sessão 2, revisão sem consulta
- **DNS:** só o domínio vai para o DNS ✓.
- **Ordem da conexão:** de início pulou o TCP e disse que o TLS serve para "desencriptar" ✗. Com uma dica, chegou ao TCP (entrega e ordem) ✓. Não sabia que o handshake TCP tem 3 pacotes (SYN, SYN-ACK, ACK). Entendeu que, sem TLS, quem está no meio lê a requisição inteira ✓. Visto também: o SNI expõe o nome do domínio.
- **Cache:** significados de `max-age` e `Age` ✓. Ficou vago sobre quem define cada um: o `Cache-Control` vem da origem, e o `Age` é calculado pelo cache ✗. Previu a expiração e o `age` voltando a 0 ✓. Visto: revalidação com `ETag` e 304.
- **Host:** virtual hosting explicado corretamente ✓.
- **Revisar de novo depois:** a ordem TCP → TLS e o papel de cada um; quem define o `Age`.

### 2026-11-05: diagnóstico 1.1 (compilação, processos, memória compartilhada)
- **Compilado vs interpretado:** a direção está certa. Erros: disse que o Go vira "assembly" (na verdade, vira código de máquina num binário) e confundiu o JIT com o interpretador (quem executa é a Zend VM, e o JIT é opcional). Não conhecia os opcodes nem o OPcache.
- **Trade-offs Go vs PHP:** boa resposta sobre deploy, ciclo de desenvolvimento, erro em compilação vs execução (citou PHPStan) e desempenho ✓. Não conhecia o PHP-FPM (a cadeia nginx → FPM → Zend VM).
- **Modelo de processo:** a primeira previsão saiu invertida (PHP 1 2 3, Go 1; achava que o Go "passava por valor") ✗. Corrigiu com uma dica. Ainda achava que no PHP "nada fica esperando". Aprendeu o shared-nothing: o processo FPM vive, mas o motor zera o estado a cada requisição. Ligação feita com o Laravel Octane.
- **Experimento (`experimentos/1.1-processos/`):** viu PHP 1 1 1 e Go 4 5 6, e explicou que o estado mora no processo ✓. Com 1000 requisições em paralelo: 986 (15 incrementos perdidos). Leu a saída do `go run -race`. Intuiu a atualização perdida sozinho ✓. Propôs serializar e citou o custo ✓. Corrigiu com `atomic.Int64` e chegou a 1001, sem avisos do `-race` ✓.
- **Go:** é iniciante na sintaxe (ponteiros `&`/`*`, métodos com receptor, ler `go doc`). Precisou de dicas específicas e da solução das duas linhas do `main`. Não é o foco da trilha, mas aparece nos experimentos.
- **Hábito:** rodou sem previsão escrita duas vezes. **Na próxima sessão, exigir a previsão antes de qualquer comando.**
- **Erro do mentor:** indiquei `hey` sem conferir; o `hey` instalado é o cliente de e-mail HEY. Para carga, usar `xargs -P` com `curl` (ou instalar `oha`/`hey` de carga).
- **Ainda não diagnosticado em 1.1:** stack vs heap, GC.
- **Transferência para o PHP:** acertou que o checkout pode criar 2 pedidos para 1 item ✓. Achou que o compartilhado era o `$produto` ✗ (na verdade é a linha no banco). Visto: UPDATE condicional, `lockForUpdate` e Redis `DECR` como equivalentes de atomic, mutex e dono único.
- **Tarefa opcional:** achar um ler-modificar-escrever no `horizon` e trazer para análise.
- **Próxima sessão:** revisão e depois o diagnóstico de Git.

### 2026-11-06: sessão 3, revisão sem consulta
- **TCP → TLS:** ordem certa ✓. O TCP garante entrega ✓, mas não citou a ordem nem o handshake de 3 pacotes.
- **TLS:** só citou a criptografia. Não sabia da autenticação, nem com duas dicas (o certificado do `curl -v` e a CA): na segunda resposta, voltou a descrever o TCP ✗. Mostrei a solução: confidencialidade, autenticação e integridade; certificado assinado por CA; prova de posse da chave privada. **TCP e TLS ainda se misturam na cabeça dele.**
- **Shared-nothing:** previu 1, 1, 1 ✓. Disse de novo que o processo FPM reinicia a cada requisição ✗ (segunda vez). Achou que o Octane "muda o FPM" ✗: ele substitui o FPM por workers que mantêm a app viva.
- **Race condition:** ideia certa ✓ (as duas leem o mesmo valor e uma escrita some). Não decompôs o `++` em ler, somar e gravar; mostrei a sequência.

### 2026-11-06: diagnóstico de Git, parte 1 (modelo de objetos)
- **Experimento:** `experimentos/git-interno/`, com `cat-file`, `refs/heads` e contagem de objetos.
- **Previsões erradas, corrigidas com experimento:** a branch seria "um nó no grafo" ✗ (é um arquivo com o hash de um commit, um ponteiro); o commit novo seria acrescentado como mais uma linha nesse arquivo ✗ (o arquivo é sobrescrito); o Git guardaria diffs ✗ (guarda snapshots e calcula o diff na hora; viu os dois hashes de blob no `index` do `git diff`).
- **Entendeu ✓:** a ordem vem do `parent` dentro de cada commit; o blob é o arquivo inteiro; arquivo sem mudança reaproveita o mesmo blob.
- **Leitura descuidada:** trocou `tree` e `parent` na primeira leitura; achou que o hash do blob era o hash do commit. Usou `>` no lugar de `>>`.
- **Propagação de hash:** previu 1 objeto novo ✗, mas foram 6. Explicou sozinho que as pastas do caminho mudam ✓. Esqueceu a tree raiz e o commit, e achou que o nome do arquivo era um objeto à parte ✗ (o nome fica na tree). Visto: árvore de Merkle.
- **Reset e reflog:** previu certo que o `reset --hard HEAD~1` move o ponteiro ✓. Previu que os objetos seriam apagados e que não daria para recuperar ✗: a contagem ficou em 18. Abriu o hash errado no `cat-file` (quarta leitura descuidada na sessão). Não sabia do reflog; achou a entrada em `.git/logs/HEAD` e, com duas dicas, recuperou com `git reset --hard 14563e2` ✓. Visto: o reflog é local e expira; o que se perde de verdade é a alteração nunca commitada.
- **Padrão da sessão:** depois de dois "não sei", ele trava em vez de tentar um chute. Incentivar o chute.
- **Pendente no diagnóstico de Git:** remotos (`origin/main` também é um ponteiro, `fetch` vs `pull`), conflitos.

### 2026-11-06: diagnóstico de Git, parte 2 (merge e rebase)
- **Fast-forward:** previu que "copia os dois ponteiros" ✗. No experimento, viu que só o ponteiro avança e que nenhum objeto é criado ✓.
- **Merge com divergência:** previu que cria commit novo ✓, mas "com referência à outra branch" ✗ (a referência é a commits). Descreveu o merge commit com dois `parent`, só que o `M1` não aparecia no grafo depois: ou os resets tiraram ele do caminho, ou os passos não foram seguidos.
- **Rebase:** previu que o hash continuaria o mesmo ✗. O primeiro teste não testou nada (não havia divergência, `up to date`) e ele concluiu a partir disso ✗. No teste refeito, viu o hash mudar ✓. Achou que o rebase "junta alterações" ✗ (ele reaplica o diff sobre a nova base). Notou a diferença das datas, mas não sabia author vs committer.
- **Rebase compartilhado:** sabe que o push forçado causa problema para o colega ✓; vago sobre o quê (commit duplicado e o antigo ressuscitado). Visto: a regra de ouro e o `--force-with-lease`.
- **Padrão:** conclui antes de checar se o experimento testou o que deveria. Ensinar a perguntar "a saída confirma que o cenário existiu?".

### 2026-11-06: sondagem rápida de SQL e OO (encerra o diagnóstico)
- **SQL 1 (LEFT JOIN + SUM):** escolheu `LEFT JOIN` ✓. Esqueceu `GROUP BY` e `COALESCE`, e errou a sintaxe (`AS` no lugar de `ON`).
- **SQL 2 (query lenta):** índice ✓. Atribuiu a lentidão ao `SELECT *` ✗ (é o full table scan). Não citou o custo do índice.
- **SQL 3 (transferência):** sem transação, o dinheiro some ✓. Com transação, foi vago sobre o rollback na recuperação. Chutou "A" e acertou ✓ (o chute foi bom).
- **OO 1:** interface + polimorfismo ✓. Não viu que o `if` só muda de lugar (factory) e não citou o custo.
- **OO 2:** composição ✓. Diagnosticou a classe base frágil em vez da explosão combinatória.
- **OO 3:** respondeu o custo ✓. Acha que getter/setter encapsulam ✗ (encapsular é proteger a invariante com métodos de comportamento).
- **Conclusão do diagnóstico:** começar pela 1.1 e seguir a ordem. Ele tem intuição boa em tudo, mas o modelo mental por baixo tem buracos, e ele tende a responder o "como" sem o "o que custa". A 1.3 (SQL) e o OO da 1.2 devem andar mais rápido que o resto, mas sem pular.
- **Hábitos a cobrar:** previsão escrita, leitura cuidadosa da saída, conferir se o experimento testou o cenário, chutar em vez de "não sei", sempre dar o custo.

### 2026-11-07: sessão 3, revisão sem consulta
- **TLS autenticação (parcial):** chegou à assinatura e à chave privada que o atacante não tem ✓; conferir CA e host ✓; achou o trust store sozinho no chute ✓. Erros: disse que o cliente também assina ✗ e que o curl "usa o certificado para assinar requests" ✗ (o curl só verifica; quem cifra as requests são as chaves simétricas). Não viu o caminho "atacante gera certificado próprio, nenhuma CA assina". **Ainda atribui ao cliente papéis que ele não tem.**
- **Octane, 4 workers:** conclusão certa (sem garantia), motivo errado: disse race condition ✗ (as requests eram sequenciais). Com 2 dicas, chegou a "4 contadores" ✓, mas montou a sequência A,B,A como 1,2,2 ✗ (o certo é 1,1,2).
- **FPM:** disse pela **terceira vez** que o processo morre a cada requisição ✗. Experimento `experimentos/1.1-fpm/` (nginx + FPM com 2 processos, PID + contador): previu certo que o pid se repete e o contador fica em 1, mas leu a saída como "o pid alterou" ✗ (alternava entre 7 e 8). Depois explicou certo: morre o estado da requisição, sobrevive o processo ✓. Visto: o OPcache sobrevive também.
- **Rebase/hash:** citou a tree ✓; repetiu que o rebase "junta os commits" ✗ (segunda vez). Pediu para pular; dei a resposta (parent obrigatório, tree, data do committer). **Repetir na próxima revisão.**
- **Para a próxima revisão:** rebase reaplica vs merge junta; por que o hash muda; quem verifica e quem assina no TLS; FPM (conferir se o modelo novo ficou).
- **Leitura descuidada continua:** na mesma sessão, a sequência 1,2,2 e o "pid alterou".

### 2026-11-07: 1.1 Fundamentos, como funciona um computador (início)
- **Previsão:** RAM guarda as variáveis, manda para os caches da CPU, "onde acontece o cálculo" ✗ (a conferir: registradores/ALU), e volta para a RAM. Não citou o disco nem quem carrega o binário (SO). Custo de executar do SSD: respondeu "os caches" (não deu custo em tempo).
- **Estudo indicado:** notas CS50T semana 1 + tabela de latências de Norvig. Perguntas: onde a soma acontece; razão L1 vs RAM vs disco; por que existe a hierarquia e o que custaria eliminá-la.
- **Próximo passo:** corrigir a previsão com ele, depois prática (medir latência de acesso à memória em Go).

### 2026-11-08: revisão e estudo da 1.1
- **Rebase/hash:** disse que o hash muda porque "as pastas acabam mudando" (parcial: vale quando a tree muda, mas não explica o caso em que ela é idêntica). Não respondeu o que acontece com os 2 commits. Pergunta aberta: `main` avança com commit vazio (`--allow-empty`), as trees ficam iguais; os hashes mudam? Por quê?
- **Adiado por decisão dele:** preferiu voltar ao rebase na 1.4, sem ver a solução. É a segunda sessão seguida em que sai dessa pergunta. **Cobrar logo no início da 1.4:** a pergunta aberta e a diferença entre reaplicar e juntar.
- **Perguntas do estudo:** (1) onde a soma acontece e qual é o papel do cache; (2) razão de latência entre L1, RAM e disco, usando L1 = 1 segundo; (3) por que existe a hierarquia e o que cada computador perde: só memória do tamanho do disco vs só memória da velocidade da L1; (4) o que acontece, e quem faz, até a primeira instrução de um binário no disco rodar na CPU.
- **Ajuste do método, a pedido dele:** o diagnóstico acabou, então as revisões cobrem só o que foi estudado na trilha. Motivo: o agendamento de revisões ainda está vazio e as lacunas do diagnóstico já têm tópico próprio. A pergunta do FPM ficou sem resposta nesta sessão.
- **Respostas às perguntas do estudo (1ª tentativa):** soma na CPU ✓, sem citar registradores e ALU. Cache "evita buscar no SSD" ✗ (o nível abaixo do cache é a RAM). Latências: não respondeu. Hierarquia: descreveu o uso de cada nível, mas não o motivo nem o que cada computador perderia. Binário: SSD → RAM → caches ✓ na direção, mas "a RAM gerencia e envia" ✗ (a RAM é passiva), chamou o binário de `main.go` ✗ (é o código-fonte), citou só dados (faltam as instruções) e não disse quem faz a carga.
- **Latências:** chutou RAM 5 s e disco 15 s ✗. Com a tabela, chegou a 200x (3,3 min) e 16 milhões de vezes (cerca de 6 meses) ✓, mas escreveu a conta errada (multiplicou ns em vez do 1 s) e um zero a mais no HD.
- **Hierarquia:** citou custo e proximidade ✓. Tirou "meses para um cálculo" da analogia ✗ (o real são cerca de 8 ms por acesso). Previu a perda do arquivo ao desligar ✓, mas atribuiu a persistência ao tamanho e à finalidade ✗. Depois achou "com ou sem energia" ✓, mas disse que a RAM não tem estrutura física ✗. Visto: o trade-off é velocidade, capacidade/custo e persistência. **Padrão novo:** explica por intenção ("foi feito para") em vez de mecanismo. Cobrar sem consulta na nota.
- **Do disco à CPU:** respondeu que é o SO quem carrega ✓. Chutou que a CPU acha a primeira instrução pelos drivers ✗. Com `readelf -h`, escolheu `Magic` e depois `Start of program headers` ✗ (pela palavra, sem ler o valor); previu `Magic` diferente entre `ls` e `cat` e viu que é igual. Com dica específica, achou `Entry point address` (`0x5620` e `0x34a0`) ✓. Visto: o kernel lê esse endereço e o coloca no registrador de próxima instrução (com a ressalva de PIE e ld-linux, a aprofundar em "Como os programas rodam na memória").
- **Onde a soma acontece:** disse "núcleos" (parcial, faltava a ULA); com dica, chegou aos registradores ✓. As 4 perguntas foram fechadas com dicas, então ainda falta provar sem consulta na nota.
- **Encerramento:** disse que não consegue responder às perguntas com o que leu no CS50 e pediu para pular, frustrado. Decisão dele, registrada em "Tópicos pulados".
- **Erro do mentor:** cobrei além do material indicado (carga de binário, `readelf`, tamanho dos caches), empilhei perguntas e continuei apertando depois do primeiro "não sei".
- **Ajuste de condução:** só cobrar o que o material indicado cobre, e avisar antes quando a pergunta for além dele; explicar o conceito novo antes de cobrá-lo; quando ele disser "não sei" ou mostrar frustração, parar e explicar em vez de abrir outra pergunta. Motivo: a sequência de perguntas sem base virou bloqueio, não esforço útil.
- **Ajuste pedido por ele, registrado em `AGENTS.md`:** dividir assuntos grandes por sessão, aceitar o nível básico do material e pesquisar fontes verificadas para os tópicos sem link. Motivo: é impossível ver tudo em uma sessão, e ficar preso em um único assunto trava a trilha. Ao retomar "Como funciona um computador", o escopo é o nível do CS50T; carga de binário e medição de latência ficam para "Como os programas rodam na memória".
- **Compilada x interpretada, previsão:** não sabe o que acontece entre salvar e rodar; chutou o LSP, que "tira variáveis não usadas" no Go ✗ (o compilador recusa, ninguém remove). Comparou com o PHPStan no PHP ✓ (checagem antes de rodar). Próximo passo: leitura e debate das 4 perguntas.
- **Compilada x interpretada, leitura e prática:** explicou compilador, bytecode, JVM e OPcache com as próprias palavras ✓. Disse "linha por linha" ✗ e corrigiu com o experimento do `;` ✓. Na quebra (função inexistente), previu erro na compilação ✗ e viu `linha 2` impressa; em Go, previu certo ✓.
- **Nota `notas/1.1-compilada-interpretada.md`:** itens 1 a 4 corretos no nível combinado, incluindo JIT, que não tinha sido debatido ✓. Item 5: ganhos e perdas ✓, mas explicou só o lado do Go. Exagero menor: "compilar o código todo" (o Go reaproveita pacotes sem mudança). Veredito inicial: Parcial.
- **Lacuna fechada sem consulta:** explicou que um `require` pode trazer a função a qualquer momento, até dentro de um `if`, então a compilação não pode recusar a chamada, e o erro só vem ao executar ✓. Veredito final: Aprendido. Revisões em 2026-11-09, 11-11, 11-15, 11-29 e 2027-01-07.
- **1.2 Lógica, primeira prova:** rastreio do laço com `continue` e `break`: valores finais certos (`$total` 4, `$i` 5) ✓, sem o passo a passo pedido. `compactar`: previu sozinho que `aabbaa` era o caso de risco ✓; a primeira versão com `$mapa` passou em 6 de 7 testes e contava o total da letra, não a sequência ✗. Com dicas e a tabela de estado, achou a comparação com a letra anterior e a sequência final depois do laço, e a segunda versão passou nos 7 ✓. **Lacuna real:** transformar a ideia em estado, ou seja, decidir o que lembrar a cada passo. Ele se disse "horrível" em lógica; a evidência não sustenta isso, mas ainda não há autonomia.
- **Sibelius:** ele indicou a categoria Mentorship; adicionei ao `ROADMAP.md` o resumo de 8 das 41 notas.

### 2026-11-09: revisão sem consulta (1.1 compilada x interpretada)
- **Parse error:** a primeira previsão ignorou o `;` faltando e disse `início fim depois` ✗. Leitura descuidada de novo. Com a dica "são dois problemas", achou o `;` e previu o parse error antes de executar, sem nenhuma saída ✓. Acertou de primeira que a função inexistente dentro de `if (false)` não quebra ✓.
- **Go:** o build falha com a função indefinida ✓.
- **Ganho do PHP dinâmico:** repetiu o mecanismo (`require`) em vez do ganho ✗. Na pergunta sobre o `Cache::get` dos Facades, disse "não sei". **Erro do mentor:** a pergunta foi além do material. Expliquei `__callStatic`, o container, o ganho (flexibilidade, autoload, Facades) e o custo (o editor e o PHPStan não enxergam; por isso existem o ide-helper e o Larastan).
- **Resultado:** conceito firme. Revisão avançou para 3 dias (2026-11-11).
- **Parou** na previsão da quebra do `compactar`, por decisão dele ("continuamos mais tarde").

### 2026-11-09: 1.2 Lógica, quebra e refatoração do `compactar`
- **Quebra (sequência de 1 letra sem número):** listou os casos que mudam, mas esqueceu `aaabcc` na primeira tentativa ✗ (leitura descuidada: o exemplo estava no enunciado). Apontou a linha 24, que é a comparação, e não a escrita ✗. No código, achou sozinho os dois pontos que fecham a sequência e pôs a condição `$contagem > 1` nos dois ✓.
- **Previsão antes de rodar:** previu certo os 7 ok no teste novo e as 3 falhas no antigo ✓. Criou `teste-02.php` em vez de substituir; visto que a especificação velha vira ruído, e ele renomeou depois ✓.
- **Custo da duplicação:** "mudar só num lugar dá erro" ✓, corrigido para "resultado errado em silêncio". Previu as falhas de uma mudança feita só no bloco de dentro do laço: calculou certo `3abc2` e `2a2ba2`, mas esqueceu que, numa string de sequência única, quem fecha é o bloco depois do laço ✗. Com uma pista, achou `aaaa` e `a12` ✓. Visto: `a` e `abc` passariam por coincidência.
- **Refatoração:** propôs extrair a função sozinho ✓ e citou o custo da indireção ✓. Escreveu `formatarSequencia`, 7 de 7 como previu ✓. Deixou o docblock desatualizado (`a3b1c2`).
- **Próximo:** exercício 2, `descompactar` (`experimentos/1.2-logica/descompactar.php`, `teste-descompactar.php`), sem dica no início. Pedir antes do código: quais variáveis de estado e o que cada uma lembra.

### 2026-11-13: horizon confirmado e pedido de método de lógica
- **Horizon:** ele pediu para aprender fazendo um projeto. Confirmou o horizon com o escopo inicial (lançamentos, cartão com parcelas, projeção de faturas), mas quer antes aprender a pensar a lógica.
- **`descompactar`:** feito por ele entre 11-09 e 11-11, sem registro. Os 9 testes passam, incluindo ida e volta. Reaproveitou o esqueleto do `compactar` (pendente, fechar na troca, fechar no fim). O `if strlen === 1` é redundante. Ainda falta ele dizer, sem consulta, quais variáveis de estado usou e o que cada uma guarda.
- **Ensinado:** método em 6 passos (resolver à mão, listar o que precisou lembrar, decisão por item, pendência no fim, bordas, tabela de estado) e os padrões contador, acumulador, melhor até agora e acumular e fechar.
- **Exercício 3:** `experimentos/1.2-logica/maior-sequencia.php`. Pedido: fazer os passos 1 e 2 no papel antes de qualquer código.
- **Plano de lógica (pedido dele, inspirado em ThePrimeagen e Sibelius):** o link do Sibelius que ele mandou (`paid-consulting-startups`) é a página de consultoria paga para startups e não fala de aprendizado; usei as notas de Mentorship já resumidas no `ROADMAP.md`. Do ThePrimeagen, usei o curso de algoritmos e o kata-machine, não os vídeos do canal. Pedaço 1: padrões de estado (exercícios curtos, veredito quando resolver um problema novo sem dica, com tabela de estado). Pedaço 2: algoritmos e estruturas de dados (CS50x + curso do Primeagen, implementado em PHP, em kata). Rotina de 2h: 20 min de kata de memória, 80 min de problema novo, 20 min de nota. O horizon começa depois do veredito do pedaço 1.
- **PDFs:** ele colocou o guia do Waine Oliveira Jr. e o Cormen na raiz. Avaliação registrada no `ROADMAP.md` (1.2, algoritmos). Nenhum dos dois ensina lógica básica; o pedaço 1 continua com os exercícios. Os PDFs têm marca d'água com dados pessoais dele: não versionar nem publicar.
- **Comunicação:** ele pediu explicitamente que eu treine a comunicação dele. **Padrão 1:** pedidos juntos numa frase só, sem pontuação, com instrução ambígua ("coloque dois arquivos aqui depois veja eles"). Cobrar um pedido por frase e o verbo certo.

### 2026-11-15: lógica e DSA juntos
- **Decisão dele:** aprender lógica de programação junto com algoritmos e estruturas de dados, com o objetivo de "pensar de forma lógica", em vez de fechar a lógica antes de começar DSA.
- **Como fica:** os algoritmos viram os exercícios de lógica. Método por problema: à mão, tabela de estado, código com teste, kata de memória em outro dia. O critério para começar o horizon não muda.
- **Custo avisado:** DSA puxa conceitos novos (custo de tempo, Big O, invariantes) ao mesmo tempo que ele ainda monta o estado com dica. Se travar repetidamente na lógica dentro dos algoritmos, voltar a exercícios curtos de estado.
