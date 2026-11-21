# O Mapa do Arquiteto: trilha de estudo

Extraído em 2026-11-05 do board [ROADMAP - Seguir essa porra](https://miro.com/app/board/uXjVH7iQSVk=/).
Estado atual do aluno: ver `PROGRESSO.md`. Regras das sessões e prova da Fase 1: ver `AGENTS.md`.

## Como ler esta trilha

- **A ordem dos tópicos numerados (1.1, 1.2...) é exata:** vem das listas "Tópicos" do board.
- **A ordem dos subtópicos é a vertical do board, ou das setas quando existem.** O board não numera os subtópicos.
- `(sem link)`: o card não tem material no board. O mentor indica uma fonte verificada na sessão.
- `+`: material que está no board, mas sem card ligado a ele. Foi encaixado aqui por proximidade ou assunto.

---

# Fase 1: Do zero a Programador Júnior

## 1.1 Fundamentos
Base: [CS50T semana 1](https://cs50.harvard.edu/technology/2017/weeks/1/)
- [x] Como funciona um computador (sem link)
- [ ] Como os programas rodam na memória (sem link)
- [ ] Como os processadores funcionam (sem link)
- [ ] Sistemas Operacionais (sem link)
- [ ] Linguagem compilada x interpretada: [CS50 for Business semana 2](https://cs50.harvard.edu/business/2017/weeks/2/)
- [ ] Linux (Ubuntu ou Debian): [vídeo, Curso em Vídeo](https://www.youtube.com/watch?v=6nN2EglOqCM); [100 comandos essenciais](https://medium.com/@prateek.malhotra004/linux-command-cheat-sheet-100-essential-commands-for-system-administration-and-development-6ee91049d71a)

## 1.2 Escolha uma linguagem
Opções do board: C#, Java, Go, Python, PHP, Rust, JavaScript, Ruby, C++.
**Escolhida: PHP**, em tudo (2026-11-10). Segunda linguagem: reavaliar depois da prova da Fase 1.
Base: [CS50 Python](https://cs50.harvard.edu/python/), depois [CS50x](https://cs50.harvard.edu/x/)
- [ ] Lógica de programação: indicado pelo aluno: [erros comuns, Sibelius](https://sibelius.github.io/zettelkasten/mentorship/common-mistakes-of-developers) (lógica como fundamento; exercícios no estilo LeetCode; código como entradas, transformações e saídas). Estudada junto com o item de algoritmos abaixo: cada algoritmo serve de exercício de lógica
- [ ] Algoritmos e estruturas de dados: [CS50x](https://cs50.harvard.edu/x/). Complemento indicado pelo aluno em 2026-11-13: [The Last Algorithms Course You'll Need, ThePrimeagen](https://frontendmasters.com/courses/algorithms/) (grátis com conta, cerca de 9h20, em TypeScript: implementar em PHP). Prática em estilo kata, como no [kata-machine](https://github.com/ThePrimeagen/kata-machine): reimplementar do zero, sem consulta, em dias diferentes
  - PDFs locais do aluno (2026-11-13): `guia_algoritmo+e+estrutura+de+dados_wainejr_NOV24-3.pdf` (Waine Oliveira Jr., 23 páginas, em `arquivo/`: mapa de tópicos e listas de problemas, não ensina; presume for/if/while. Usar só aqui na 1.2, como lista de problemas: não estudar inteiro) e `Algoritmos - Teoria e Prática` (Cormen, 1042 páginas: referência por seção, não para ler inteiro). Seções do Cormen para este subtópico: 2.1 Ordenação por inserção, 2.2 Análise de algoritmos, 10.1 Pilhas e filas, 10.2 Listas ligadas. Os capítulos 4 e 5 (recorrências, probabilidade) ficam fora
- [ ] Paradigmas: Procedural (sem link)
- [ ] Paradigmas: Funcional (sem link)
- [ ] Paradigmas: Orientação a Objetos: abstração, herança, polimorfismo, encapsulamento (sem link)

## 1.3 SQL e Bancos relacionais
Opções do board: MySQL, SQLite, PostgreSQL, MariaDB, Oracle.
Base: [CS50 SQL](https://cs50.harvard.edu/sql/2024/), depois [SQLBolt](https://sqlbolt.com/lesson/select_queries_introduction)
- [ ] Operações de CRUD
- [ ] Relacionamentos
- [ ] ACID: [GeeksforGeeks](https://www.geeksforgeeks.org/acid-properties-in-dbms/)
- [ ] Transações: [GeeksforGeeks](https://www.geeksforgeeks.org/transaction-in-dbms/)
- [ ] + Índices: [GeeksforGeeks](https://www.geeksforgeeks.org/indexing-in-databases-set-1/)

## 1.4 Versionamento de Código
- [ ] Git: [documentação](https://git-scm.com/doc), [guia de comandos](https://gist.github.com/leocomelli/2545add34e4fec21ec16)

## 1.5 Repositórios Remotos
- [ ] GitHub, GitLab ou Bitbucket (sem link)

## 1.6 Redes e Internet
Tópico de abertura dos três próximos: Web, APIs e Segurança.

## 1.7 Fundamentos da Web
Base: [CS50T semana 2](https://cs50.harvard.edu/technology/2017/weeks/2/)
- [ ] Como a internet funciona: [MDN](https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work)
- [ ] O que é um nome de domínio: [MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name)
- [ ] Como funciona o DNS: [How DNS Works](https://howdns.works/ep1/)
- [ ] O que é uma URL: [MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL)
- [ ] Protocolo HTTP: [MDN](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/Overview)
- [ ] Cliente x servidor: [MDN](https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview)
- [ ] Servidor web: [MDN](https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server)
- [ ] Cache: [MDN](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/Caching)
- Complementares (+):
  - [Hyperlinks](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_are_hyperlinks)
  - [Como a web funciona](https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)
  - [Navegando na web](https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Getting_started/Environment_setup/Browsing_the_web)
  - [Identificando recursos](https://developer.mozilla.org/pt-BR/docs/orphaned/Web/HTTP/Basics_of_HTTP/Identifying_resources_on_the_Web)
  - [Web server x application server](https://aws.amazon.com/pt/compare/the-difference-between-web-server-and-application-server/)

## 1.8 APIs e Integrações
Base: [CS50T semana 5](https://cs50.harvard.edu/technology/2017/weeks/5/)
- [ ] O que é uma API: [AWS](https://aws.amazon.com/pt/what-is/api/)
- [ ] REST e RESTful: [AWS](https://aws.amazon.com/pt/what-is/restful-api/)
- [ ] JSON: [Oracle](https://www.oracle.com/br/database/what-is-json/)
- [ ] Métodos HTTP: [Medium](https://medium.com/@reetesh043/detailed-overview-of-http-methods-271e88848b0d)
- [ ] Códigos de status: [Microsoft](https://learn.microsoft.com/en-us/troubleshoot/developer/webapps/iis/health-diagnostic-performance/http-status-code)
- [ ] HATEOAS: [TreinaWeb](https://www.treinaweb.com.br/blog/o-que-e-hateoas)
- [ ] Paginação, filtros e versionamento: [freeCodeCamp](https://www.freecodecamp.org/portuguese/news/como-versionar-uma-api-rest/), [ByteByteGo](https://bytebytego.com/guides/how-do-we-perform-pagination-in-api-design/)
- [ ] gRPC: [AWS](https://aws.amazon.com/pt/compare/the-difference-between-grpc-and-rest/), [Microsoft](https://learn.microsoft.com/pt-br/dotnet/architecture/cloud-native/grpc)
- [ ] GraphQL: [AWS](https://aws.amazon.com/pt/compare/the-difference-between-graphql-and-rest/)
- [ ] HTTP/3 (QUIC): [Kinsta](https://kinsta.com/pt/blog/http3/)

## 1.9 Segurança
Base: [CS50T semana 4](https://cs50.harvard.edu/technology/2017/weeks/4/)
- [ ] HTTP vs HTTPS: [Cloudflare](https://www.cloudflare.com/pt-br/learning/ssl/why-is-http-not-secure/)
- [ ] Como funciona um login: [Tecnoblog](https://tecnoblog.net/responde/o-que-e-login/), + [JWT](https://jwt.io/)
- [ ] Autenticação e autorização: [freeCodeCamp](https://www.freecodecamp.org/portuguese/news/autenticacao-x-autorizacao-qual-e-a-diferenca/)
- [ ] CORS: [Microsoft](https://learn.microsoft.com/pt-br/entra/identity/app-proxy/application-proxy-understand-cors-issues)
- [ ] Cookies: [MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)
- [ ] Sessão: [MDN](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/Session)
- [ ] VPN (sem link nesta fase; ver 3.15)
- [ ] Firewall (sem link)
- [ ] + Rate limiting: [ByteByteGo](https://blog.bytebytego.com/p/rate-limiting-fundamentals)
- [ ] + [OWASP Top 10](https://owasp.org/www-project-top-ten/)

## 1.10 Model-View-Controller
Base: [CS50 Web](https://cs50.harvard.edu/web/)
Frameworks do board: NestJS, Laravel, Spring Boot, Flask, Symfony, Ruby on Rails, ASP.NET, Django.
- [ ] Escolher um framework e entender MVC

## 1.11 Docker
Base: [documentação](https://docs.docker.com/)
- [ ] Conceitos de conteinerização
- [ ] Comandos básicos
- [ ] Imagens, volumes e network
- [ ] Dockerfile
- [ ] Docker Compose

🏁 **Marco do board: Programador Júnior**

---

# Fase 2: De Júnior a Programador Completo

## 2.1 Mais sobre bancos de dados
- [ ] Bancos não relacionais: [AWS](https://docs.aws.amazon.com/whitepapers/latest/choosing-an-aws-nosql-database/types-of-nosql-databases.html)
- [ ] Document Store: [drivers do MongoDB](https://www.mongodb.com/pt-br/docs/drivers/)
- [ ] Key-Value Store (sem link)
- [ ] Graph Database (sem link)
- [ ] Search Engine (sem link)

## 2.2 Clean Code
Livro: [Código Limpo](https://amzn.to/3Hhlln6)
- [ ] A regra do escoteiro
- [ ] Nomes significativos
- [ ] Formatação e estilo
- [ ] Classes, métodos e arquivos pequenos
- [ ] Comente apenas o necessário
- [ ] Evite abstrações precipitadas e refatore sempre
- [ ] Seja consistente
- [ ] Minimize a complexidade ciclomática
- [ ] Prefira exceções a códigos de erro
- [ ] Testes de unidade
- [ ] Evite passar booleanos e nulos
- [ ] Funções puras

## 2.3 Orientação a Objetos Avançada
Abre os três próximos tópicos: SOLID, Object Calisthenics e princípios de qualidade.

## 2.4 Princípios SOLID
Visão geral: [vídeo](https://youtu.be/yZRd_EWUs1g)
- [ ] Single Responsibility: [vídeo](https://youtu.be/EWHTE1dQM4U)
- [ ] Open/Closed: [vídeo](https://youtu.be/T6pF7BfAPIo)
- [ ] Liskov Substitution: [vídeo](https://youtu.be/f6-5ANuTkys)
- [ ] Interface Segregation: [vídeo](https://youtu.be/jHbI9ej5O1Y)
- [ ] Dependency Inversion: [vídeo](https://youtu.be/s8g32ePcPps)

## 2.5 Object Calisthenics
- [ ] Apenas um nível de indentação e nunca usar ELSE: [vídeo](https://youtu.be/pW9Bb4PteWU)
- [ ] Envolva tipos primitivos: [vídeo](https://youtu.be/YGNH71KPIes)
- [ ] Coleções de primeira classe (sem link)
- [ ] Apenas um ponto por linha: [vídeo](https://youtu.be/KXaPJhG9yCk)
- [ ] Não abrevie (sem link)
- [ ] Classes pequenas e 2 variáveis por instância: [vídeo](https://youtu.be/_OKbQKjiKR8)
- [ ] Sem getters e setters: [vídeo](https://youtu.be/PXHqooNlkVM)

## 2.6 Princípios de qualidade de código
Vídeo: [YAGNI](https://www.youtube.com/watch?v=wjtfJ9c4KdM). Livro: [O Programador Pragmático](https://amzn.to/3FDkVGS)
- [ ] DRY
- [ ] KISS
- [ ] YAGNI

## 2.7 Testes Automatizados (pirâmide)
Base: [The Practical Test Pyramid, Martin Fowler](https://martinfowler.com/articles/practical-test-pyramid.html)
- [ ] Unitários: 80%
- [ ] Integração: 15%
- [ ] Funcionais: 5%

## 2.8 Design Patterns
Base: [Refactoring Guru](https://refactoring.guru/pt-br)

Os títulos do board estão trocados em relação à classificação usual do GoF. Os rótulos abaixo seguem o GoF; a ordem de cada coluna segue o board.

- **Criacionais**
  - [ ] Singleton: [vídeo](https://youtu.be/E8ey3HjSthg)
  - [ ] Simple Factory: [vídeo](https://youtu.be/3-ESljj0jgI)
  - [ ] Factory Method
  - [ ] Abstract Factory
  - [ ] Builder
  - [ ] Prototype
- **Comportamentais**
  - [ ] Observer: [vídeo](https://youtu.be/mv9JxI85Ac8)
  - [ ] State: [vídeo](https://youtu.be/OrCgWzpNszk)
  - [ ] Strategy: [vídeo](https://youtu.be/DzlXwgsc_AU)
  - [ ] Chain of Responsibility
  - [ ] Command
  - [ ] Iterator
  - [ ] Mediator
  - [ ] Memento
  - [ ] Visitor
  - [ ] Template Method: [vídeo](https://youtu.be/j5fGTi8ObK4)
- **Estruturais**
  - [ ] Decorator: [vídeo](https://youtu.be/7B60j9EGrrU)
  - [ ] Facade: [vídeo](https://youtu.be/4Aq9UHQ5f5Y)
  - [ ] Proxy: [vídeo](https://youtu.be/el1MtIPXTqo)
  - [ ] Adapter: [vídeo](https://youtu.be/Fg1kEjaaBrs)
  - [ ] Flyweight
  - [ ] Bridge
  - [ ] Composite

## 2.9 Técnicas de Refactoring
Livro: [Refatoração](https://amzn.to/43AYCcR)
- [ ] Débito técnico: [Refactoring Guru](https://refactoring.guru/pt-br/refactoring/technical-debt)
- [ ] Code smells: [Refactoring Guru](https://refactoring.guru/pt-br/refactoring/smells)
- [ ] Métodos de composição: [Refactoring Guru](https://refactoring.guru/refactoring/techniques/composing-methods)
- [ ] Organização de dados: [Refactoring Guru](https://refactoring.guru/refactoring/techniques/organizing-data)
- [ ] Expressões condicionais: [Refactoring Guru](https://refactoring.guru/refactoring/techniques/simplifying-conditional-expressions)
- [ ] Chamadas de métodos: [Refactoring Guru](https://refactoring.guru/refactoring/techniques/simplifying-method-calls)

## 2.10 Otimização e Performance
- [ ] Cache-Aside: [vídeo](https://youtu.be/vRO0UfvsbDw), [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside)
- [ ] Jobs assíncronos: [Hookdeck](https://medium.com/hookdeck/an-introduction-to-asynchronous-processing-and-message-queues-218af596bf1b), depois [RabbitMQ](https://www.rabbitmq.com/docs)
- [ ] Concorrência e paralelismo: [Oxylabs](https://oxylabs.io/blog/concurrency-vs-parallelism)
- [ ] Performance de SQL: [GeeksforGeeks](https://www.geeksforgeeks.org/sql-performance-tuning/), + [problema N+1](https://medium.com/linkapi-solutions/o-que-%C3%A9-o-problema-de-n-1-24975a28dcb8)
- [ ] CDN: [Cloudflare](https://www.cloudflare.com/pt-br/learning/cdn/what-is-a-cdn/)

🏁 **Marco do board: Programador Completo.** A seta do board sai de 2.10, mas a lista "Tópicos" ainda traz 2.11 e 2.12. Esta trilha segue a lista.

## 2.11 Básico de Cloud Providers
- [ ] [AWS Cloud Practitioner](https://aws.amazon.com/pt/certification/certified-cloud-practitioner/), com o [guia do exame](https://d1.awsstatic.com/pt_BR/training-and-certification/docs-cloud-practitioner/AWS-Certified-Cloud-Practitioner_Exam-Guide.pdf)

## 2.12 Pipelines de CI/CD
Base: [GeeksforGeeks](https://www.geeksforgeeks.org/what-is-ci-cd/)
- [ ] GitHub Actions: [quickstart](https://docs.github.com/en/actions/writing-workflows/quickstart)
- [ ] GitLab CI, Azure DevOps Pipelines, Jenkins (sem link)

---

# Fase 3: De Programador a Arquiteto

## 3.1 Arquitetura de Software
Abertura da fase. Tópicos a seguir.

## 3.2 Níveis de Arquitetura
- [ ] Arquitetura de Aplicação
- [ ] Arquitetura de Solução
- [ ] Arquitetura Corporativa

## 3.3 Tipos de Arquiteto
- [ ] Arquiteto de Software (LLD)
- [ ] Arquiteto de Soluções (HLD)
- [ ] Arquiteto Corporativo

## 3.4 Papéis e Responsabilidades
- [ ] Requisitos funcionais e não funcionais

## 3.5 Domain Driven Design
Base: [DDD Starter Modelling Process](https://github.com/RenatoAugustoFS/ddd-starter-modelling-process)
Livros: [Domain-Driven Design](https://amzn.to/4jlJWEB), [Aprenda Domain-Driven Design](https://amzn.to/3HfTy6s)

## 3.6 Modelagem Estratégica
- [ ] Linguagem Ubíqua
- [ ] Domínio e Subdomínios
- [ ] Bounded Contexts
- [ ] Context Map
- [ ] Ferramentas: [EventStorming](https://www.eventstorming.com/), Business Model Canvas, User Story Mapping, Domain Storytelling

## 3.7 Modelagem Tática
- [ ] Entity
- [ ] Value Object
- [ ] Aggregate Root
- [ ] Repository
- [ ] Domain Service
- [ ] Factory

## 3.8 Arquitetura em Camadas
Livro: [Arquitetura Limpa](https://amzn.to/3FzR4z5)
- [ ] Clean Architecture
- [ ] Arquitetura Hexagonal
- [ ] Onion Architecture

## 3.9 Monolito modular
- [ ] [Vídeo](https://youtu.be/JXeJUfBCg4U)

🏆 **Marco do board: Arquiteto de Software**

## 3.10 Requisitos Não Funcionais (NFRs)
Abertura dos tópicos 3.11 a 3.15.

## 3.11 Planejamento de Capacidade
Base: [Performance, capacidade e escalabilidade](https://fidelissauro.dev/performance-capacidade-escalabilidade/)
- [ ] Latência vs throughput: [AWS](https://aws.amazon.com/pt/compare/the-difference-between-throughput-and-latency/)
- [ ] Calcular a carga (RPS)
- [ ] Calcular a concorrência simultânea
- [ ] Utilização e saturação de recursos
- [ ] Taxa de erros
- [ ] + [Back-of-the-envelope](https://bytebytego.com/courses/system-design-interview/back-of-the-envelope-estimation)

## 3.12 Escalabilidade e Performance
Base: [Scale from zero to millions](https://bytebytego.com/courses/system-design-interview/scale-from-zero-to-millions-of-users). Vídeo: [do zero a um milhão de usuários](https://www.youtube.com/watch?v=9g7twJrXqoY).
- [ ] Vertical vs horizontal: [GeeksforGeeks](https://www.geeksforgeeks.org/system-design-horizontal-and-vertical-scaling/)
- [ ] Elasticidade (auto scaling): [GeeksforGeeks](https://www.geeksforgeeks.org/scalability-and-elasticity-in-cloud-computing/)
- [ ] Load balancing: [GeeksforGeeks](https://www.geeksforgeeks.org/what-is-load-balancer-system-design/)
- [ ] Bottlenecks (sem link)
- **Banco de dados e estratégia de leitura**
  - [ ] Replicação: [ByteByteGo](https://blog.bytebytego.com/p/data-replication-a-key-component)
  - [ ] CQRS: [AWS](https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-data-persistence/cqrs-pattern.html)
  - [ ] Estratégias de cache: [AWS](https://docs.aws.amazon.com/whitepapers/latest/database-caching-strategies-using-redis/caching-patterns.html), depois [cache eviction](https://bytebytego.com/guides/top-8-cache-eviction-strategies/)
  - [ ] Sharding: [AWS](https://aws.amazon.com/what-is/database-sharding/)
- **Redução de carga e latência**
  - [ ] Filas e mensageria: [GeeksforGeeks](https://www.geeksforgeeks.org/message-queues-system-design/), depois [tutoriais do RabbitMQ](https://www.rabbitmq.com/tutorials)
  - [ ] CDN: [GeeksforGeeks](https://www.geeksforgeeks.org/what-is-content-delivery-networkcdn-in-system-design/)
- **Anti-patterns de performance:** [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/antipatterns/)
  - [ ] Busy Database
  - [ ] Instanciação Imprópria
  - [ ] Persistência Monolítica
  - [ ] Noisy Neighbor
  - [ ] Retry Storm
  - [ ] No Caching

## 3.13 Consistência
Base: [GeeksforGeeks](https://www.geeksforgeeks.org/consistency-in-system-design/)
- [ ] Tipos de consistência
- [ ] Teorema CAP: [GeeksforGeeks](https://www.geeksforgeeks.org/the-cap-theorem-in-dbms/)
- [ ] Idempotência (sem link)
- [ ] ACID vs BASE: [AWS](https://aws.amazon.com/pt/compare/the-difference-between-acid-and-base-database/)

## 3.14 Disponibilidade, resiliência e tolerância a falhas
Base, nesta ordem: [disponibilidade](https://www.geeksforgeeks.org/availability-in-system-design/), [alta disponibilidade](https://www.geeksforgeeks.org/what-is-high-availability-in-system-design/), [padrões de HA](https://www.geeksforgeeks.org/design-patterns-for-high-availability/)
- [ ] Redundância: [GeeksforGeeks](https://www.geeksforgeeks.org/redundancy-system-design/)
- [ ] Failover: [GeeksforGeeks](https://www.geeksforgeeks.org/failover-mechanisms-in-system-design/)
- [ ] Zero downtime deployment: [GeeksforGeeks](https://www.geeksforgeeks.org/zero-downtime-deployments-in-distributed-systems/)
- [ ] Graceful degradation: [GeeksforGeeks](https://www.geeksforgeeks.org/graceful-degradation-in-distributed-systems/)
- [ ] Chaos engineering: [GeeksforGeeks](https://www.geeksforgeeks.org/what-is-chaos-engineering/)
- [ ] Tracing e monitoramento: [GeeksforGeeks](https://www.geeksforgeeks.org/distributed-tracing-in-microservices/)
- [ ] + Circuit breaker: [GeeksforGeeks](https://www.geeksforgeeks.org/what-is-circuit-breaker-pattern-in-microservices/)
- [ ] + Tolerância a falhas: [GeeksforGeeks](https://www.geeksforgeeks.org/fault-tolerance-in-distributed-system/)
- [ ] + Retry: [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry)
- [ ] + Rate limiting: [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/rate-limiting-pattern)

## 3.15 Segurança como requisito arquitetural
Base: [GeeksforGeeks](https://www.geeksforgeeks.org/cyber-security-tutorial/)
- [ ] VPN: [GeeksforGeeks](https://www.geeksforgeeks.org/what-is-vpn-how-it-works-types-of-vpn/)
- [ ] WAF: [GeeksforGeeks](https://www.geeksforgeeks.org/what-is-a-web-application-firewall/)
- [ ] DDoS: [GeeksforGeeks](https://www.geeksforgeeks.org/what-is-ddosdistributed-denial-of-service/)
- [ ] SQL Injection: [GeeksforGeeks](https://www.geeksforgeeks.org/sql-injection/)
- [ ] Criptografia: [GeeksforGeeks](https://www.geeksforgeeks.org/cryptography-and-its-types/)

🏆 **Marco do board: Arquiteto de Soluções**

## 3.16 Sistemas distribuídos e padrões arquiteturais
O link deste card aponta para um item que não existe mais no board. O conteúdo abaixo foi deduzido pela posição no board e pelos materiais da mesma linha.
- [ ] Microsserviços, nesta ordem: [Martin Fowler (guia)](https://martinfowler.com/microservices/), [GeeksforGeeks](https://www.geeksforgeeks.org/microservices/), [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices), [artigo de Fowler e Lewis](https://martinfowler.com/articles/microservices.html), [AWS](https://aws.amazon.com/pt/microservices/)
  - Livros: [Criando Microsserviços](https://amzn.to/4krGM3p), [Migrando Sistemas Monolíticos](https://amzn.to/4jDBNvc)
- [ ] Arquitetura orientada a eventos: [GeeksforGeeks](https://www.geeksforgeeks.org/event-driven-architecture-system-design/). Livro: [Building Event-Driven Microservices](https://amzn.to/43BQIS4)
- [ ] Serverless: [GeeksforGeeks](https://www.geeksforgeeks.org/serverless-architectures/), depois [Datadog](https://www.datadoghq.com/knowledge-center/serverless-architecture/)
- [ ] + Cliente-servidor: [GeeksforGeeks](https://www.geeksforgeeks.org/client-server-architecture-system-design/)
- [ ] + Peer-to-peer: [GeeksforGeeks](https://www.geeksforgeeks.org/peer-to-peer-p2p-architecture/)

---

# Fase final: System Design e certificações

- [ ] [AWS Solutions Architect Associate](https://aws.amazon.com/pt/certification/certified-solutions-architect-associate/), com o [guia do exame](https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/certification/approved/pdfs/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Exam-Guide.pdf)
- [ ] [AWS Solutions Architect Professional](https://aws.amazon.com/pt/certification/certified-solutions-architect-professional/), com o [guia do exame](https://d1.awsstatic.com/pt_BR/training-and-certification/docs-sa-pro/AWS-Certified-Solutions-Architect-Professional_Exam-Guide.pdf)
- [ ] [Trilha de arquiteto da AWS](https://aws.amazon.com/pt/training/learn-about/architect/)
- [ ] System Design: [ByteByteGo](https://bytebytego.com/). O board avisa que a plataforma mudou de layout e ficou mais cara, mas que o conteúdo gratuito da aula continua lá. A plataforma do curso tem um vídeo mostrando como acessá-lo.

🎉 **Fim do board**

---

# Dicas de Sibelius Seraphini (fora do board)

Indicado pelo aluno em 2026-11-08: [categoria Mentorship do zettelkasten](https://sibelius.github.io/zettelkasten/category/mentorship), com 41 notas curtas. As dicas abaixo são um resumo de 8 notas lidas pelo mentor e valem como opinião de um desenvolvedor experiente, não como pesquisa. A coluna "Onde entra" é uma sugestão do mentor, não do autor.

| Dica | Fonte | Onde entra na trilha |
|---|---|---|
| Praticar lógica, algoritmos e estruturas de dados; pensar em entradas, transformações e saídas | [Erros comuns](https://sibelius.github.io/zettelkasten/mentorship/common-mistakes-of-developers) | 1.2, com prática contínua |
| Não ficar só no que já domina; aprender mais de uma linguagem, banco e paradigma | [Erros comuns](https://sibelius.github.io/zettelkasten/mentorship/common-mistakes-of-developers) | Adiado: só PHP até a prova da Fase 1 (decisão de 2026-11-10); bancos diferentes na 2.1 |
| Dominar o terminal e o editor; saber depurar e instrumentar o código | [Erros comuns](https://sibelius.github.io/zettelkasten/mentorship/common-mistakes-of-developers) | Linux (1.1) |
| Programar com testes automatizados, código desacoplado e revisão de código | [Erros comuns](https://sibelius.github.io/zettelkasten/mentorship/common-mistakes-of-developers) | 2.2, 2.7 e 2.9 |
| Escrever RFC e fazer prova de conceito antes de codar; estudar system design e escala | [Erros comuns](https://sibelius.github.io/zettelkasten/mentorship/common-mistakes-of-developers) | Fase 3 e fase final |
| Melhorar fazendo: resolver problemas clássicos e reinventar a roda das suas ferramentas | [Habilidades técnicas](https://sibelius.github.io/zettelkasten/mentorship/improve-technical-skills) | Experimentos da trilha e API de carteira |
| Estudar todo dia, mesmo que pouco; resolver problemas em vez de só consumir conteúdo | [Consistência](https://sibelius.github.io/zettelkasten/mentorship/how-to-maintain-consistency-in-studying) | Toda sessão |
| A maior armadilha é não entender o que se está fazendo; copiar código é aceitável se você entender cada linha | [Armadilhas](https://sibelius.github.io/zettelkasten/mentorship/what-are-the-biggest-pitfalls-in-the-field-of-development), [copiar e colar](https://sibelius.github.io/zettelkasten/mentorship/is-it-bad-to-copy-and-paste-code) | Toda sessão |
| Focar em conceitos, porque tecnologia nova costuma implementar conceitos que já existem; estudar a teoria e construir projetos | [Estrutura de aprendizado](https://sibelius.github.io/zettelkasten/mentorship/learning-structure) | Toda a trilha |
| Sênior tem profundidade, amplitude, maturidade e lida com incerteza e trade-offs | [Júnior vs sênior](https://sibelius.github.io/zettelkasten/mentorship/junior-vs-senior) | Referência para as fases 2 e 3 |
| Compartilhar o conhecimento: escrever, aprender em público e participar de comunidades | [Erros comuns](https://sibelius.github.io/zettelkasten/mentorship/common-mistakes-of-developers), [consistência](https://sibelius.github.io/zettelkasten/mentorship/how-to-maintain-consistency-in-studying) | Opcional: publicar a partir de `notas/` |

## Leituras complementares (fora do board)
Indicadas no guia "como evoluir de júnior a pleno usando IA" (2026-11-18). Texto, sem vídeo.
- [Manual do PHP](https://www.php.net/manual/pt_BR/): fonte primária para tudo da linguagem
- [PHP: The Right Way](https://phptherightway.com/): boas práticas modernas, de padrões de código a testes e segurança
- [Documentação do PHPUnit](https://docs.phpunit.de/): testes dos katas e da prova da Fase 1
- *Make It Stick* (Brown, Roediger, McDaniel): a ciência por trás de se testar e espaçar revisões
- *Designing Data-Intensive Applications* (Kleppmann): da Fase 2 em diante (já está nas referências do board)

---

# Referências do board

## Livros técnicos
- [Domain-Driven Design](https://amzn.to/4kPXmJR)
- [Criando Microsserviços](https://amzn.to/4krGM3p)
- [Migrando Sistemas Monolíticos para Microsserviços](https://amzn.to/4jDBNvc)
- [Arquitetura Limpa](https://amzn.to/3FzR4z5)
- [Aprenda Domain-Driven Design](https://amzn.to/3HfTy6s)
- [Refatoração](https://amzn.to/43AYCcR)
- [O Programador Pragmático](https://amzn.to/3FDkVGS)
- System Design Interview: [link 1](https://amzn.to/3SyukCH), [link 2](https://amzn.to/4dQAHef)
- [Código Limpo](https://amzn.to/4kqLr5t)
- [Fundamentos da Arquitetura de Software](https://amzn.to/3HH7LJB)
- [Arquitetura de Software: as partes difíceis (trade-offs)](https://amzn.to/43KFWrr)
- [Designing Data-Intensive Applications](https://amzn.to/4dA4mJ2)

## Livros não técnicos (fora da trilha)
- [O Homem Mais Rico da Babilônia](https://amzn.to/4kQ7pyK)
- [Os Segredos da Mente Milionária](https://amzn.to/3HEVIwo)
- [Pai Rico, Pai Pobre](https://amzn.to/3SC10LG)
- [Nada Pode Me Ferir](https://amzn.to/45Fx2xO)
- [Como Fazer Amigos e Influenciar Pessoas](https://amzn.to/3ZMhh4q)

## Blogs de engenharia
- [Padrões de arquitetura, Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/)
- [AWS Architecture](https://aws.amazon.com/pt/blogs/architecture/)
- [Netflix](https://netflixtechblog.com/)
- [Cloudflare](https://blog.cloudflare.com/)
- [Azure](https://azure.microsoft.com/en-us/blog/)
- [Stripe](https://stripe.com/blog/engineering)
- [Meta](https://engineering.fb.com/)
- [Google Cloud](https://cloud.google.com/blog/topics/developers-practitioners)
- [Discord](https://discord.com/category/engineering)
- [GitHub](https://github.blog/category/engineering/)
- [Slack](https://slack.engineering/)
- [Uber](https://www.uber.com/en-BR/blog/rio-de-janeiro/engineering/)
- [LinkedIn](https://www.linkedin.com/blog/engineering)

## Newsletters
- [ByteByteGo](https://blog.bytebytego.com/)
- [System Design One](https://newsletter.systemdesign.one/)
- [System Design Codex](https://newsletter.systemdesigncodex.com/)

## Pessoas para acompanhar
Alex Xu, Nina Durán, Raul Junco, Nelson Djalo, Vaughn Vernon, Neo Kim, Martin Fowler, Robert Martin, Sam Newman, James Lewis, Simon Brown, Grady Booch, Gaurav Sen.
