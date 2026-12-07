# Bugs: testes e ferramentas

Bugs relacionados a RSpec, Vitest, CI, extensões de editor e outras ferramentas de desenvolvimento. Ver `docs/bugs/README.md` para o índice geral e o template de entrada.

## `Rails.application.routes.append` num spec causava 404 inconsistente só em CI, nunca localmente

- **Data:** 2026-11-07
- **Severidade:** média
- **PR:** #45

### O que aconteceu

`spec/controllers/concerns/admin_panel/authorization_spec.rb` (testa `AdminPanel::Authorization`, que ainda não tem nenhum controller real consumindo) mutava o route set em tempo de execução dentro de um `around`: `Rails.application.routes.append` adicionando uma rota de teste antes de cada exemplo, `Rails.application.reload_routes!` desfazendo depois. Passava sempre localmente (rodado isolado, na suíte completa, com `--order random` em sementes diferentes), mas falhava no CI com `404` num dos dois exemplos, de forma não determinística.

### Causa raiz

Não totalmente confirmada (não reproduzido localmente pra investigar a fundo) — hipótese mais provável é que o route set already-finalizado num boot limpo de processo (exatamente o que o CI sempre faz; o ambiente local já tinha passado por vários reloads manuais de rota antes, durante investigação de outros bugs desta mesma sessão) lida diferente com `append`/`reload_routes!` em sequência rápida do que um processo "usado". Mutar `Rails.application.routes` em tempo de execução dentro de um spec é inerentemente frágil (estado global do processo, não por exemplo) — a lição vale independente da causa raiz exata.

### Como foi encontrado

CI da PR do RBAC (#45) falhando no job `test` com 404 num teste que sempre passava localmente — investigado comparando o comportamento local (sempre verde, inclusive repetido com seeds aleatórios diferentes) com o log do CI.

### Impacto

Teste instável (`flaky`) bloqueando o CI de qualquer PR de forma não reproduzível localmente — o tipo de falha mais cara de diagnosticar, porque "funciona na minha máquina" é literalmente verdade.

### Correção

Removida a manipulação de rota em tempo de execução. Em vez disso: uma rota de teste permanente guardada por `Rails.env.test?` em `config/routes.rb` (`get "admin/authorization-test"`) apontando pra um controller de teste real e permanente (`app/controllers/admin_panel/authorization_test_controller.rb`, só existe pra isso, documentado como tal). Zero mutação de estado global do Rails em tempo de execução — a rota é definida uma vez, no boot, como qualquer outra.

### Verificação

`bundle exec rspec spec/controllers/concerns/admin_panel/authorization_spec.rb --order random`, repetido com sementes diferentes, permanece verde — mas a prova real só vem do próprio CI voltando a passar de forma consistente depois da correção.

## `@testing-library/react` não limpava o DOM entre exemplos (`afterEach(cleanup)` ausente)

- **Data:** 2026-11-07
- **Severidade:** média
- **PR:** #39

### O que aconteceu

O primeiro arquivo de teste com mais de um `render()` em `it`s diferentes do mesmo `describe` (`AuthLayout.test.tsx`) teve um caso falhar com um elemento "fantasma" de uma execução anterior ainda presente no DOM — `queryByRole("status")` encontrava o `<p>` de flash renderizado por um teste anterior, não pelo teste atual.

### Causa raiz

`@testing-library/react` só limpa o DOM entre exemplos automaticamente (`cleanup()` via `afterEach`) quando detecta o framework de teste (Jest ou Vitest com `test.globals: true`). A configuração deste projeto (`vite.config.ts`) não ativa `test.globals`, então essa detecção automática nunca acontecia — qualquer `describe` com múltiplos `render()` acumulava elementos de execuções anteriores no mesmo `document.body`.

### Como foi encontrado

Escrevendo o primeiro teste de componente (`AuthLayout.test.tsx`) com mais de um `render()`/`it()` no mesmo arquivo — testes anteriores do projeto sempre renderizaram só uma vez por arquivo, então o problema nunca tinha aparecido.

### Impacto

Qualquer suíte futura com múltiplos `render()` no mesmo arquivo ficaria sujeita a falso positivo/negativo (elemento de um teste anterior interferindo na asserção do teste atual) sem nenhum aviso — um risco real de teste quebrado por acidente de ordem de execução, não por regressão de verdade.

### Correção

`app/frontend/test/setup.ts` ganhou `afterEach(() => cleanup())` explícito (importado de `@testing-library/react`), rodando pra toda a suíte, não só pro arquivo que encontrou o problema.

### Verificação

Confirmado removendo o `afterEach(cleanup)` de propósito e vendo o teste "does not render flash elements when flash is an empty object" falhar (elemento de um teste anterior ainda no DOM), antes de restaurar a correção.

## `vi.mock` quebrava com `ReferenceError` ao referenciar variável externa direto no factory

- **Data:** 2026-11-07
- **Severidade:** baixa
- **PR:** #39

### O que aconteceu

`vi.mock("@inertiajs/react", () => ({ router: { post: routerPostMock } }))`, com `routerPostMock` declarado como `const routerPostMock = vi.fn()` logo acima, falhava com `ReferenceError: Cannot access 'routerPostMock' before initialization` em todo arquivo de teste de página (`Session/New.test.tsx` e os outros 3).

### Causa raiz

O Vitest hoista a chamada de `vi.mock(...)` pro topo do arquivo (antes de qualquer `const`/`import`), mas só o CALL em si — o corpo do factory roda de verdade só quando o módulo mockado é importado. Quando o factory constrói um objeto literal referenciando a variável diretamente (`{ post: routerPostMock }`), essa referência é avaliada na hora que o objeto é criado; como isso acontece antes da declaração `const routerPostMock = vi.fn()` ser executada (por causa do hoisting do `vi.mock`), a variável ainda não foi inicializada.

### Como foi encontrado

Escrevendo os specs de submissão de formulário das 4 páginas novas — todos os 4 arquivos reproduziam o mesmo erro, pelo mesmo padrão de mock.

### Impacto

Nenhum em produção — é um erro que impede a suíte de teste de rodar (falha ao carregar o arquivo), não um bug de comportamento real. Mas bloqueava completamente os specs de todas as páginas novas até ser corrigido.

### Correção

Declarar a mock function dentro de `vi.hoisted(() => ({ routerPostMock: vi.fn() }))`, que o Vitest garante executar antes de qualquer `vi.mock`, e desestruturar o valor retornado — `const { routerPostMock } = vi.hoisted(() => ({ routerPostMock: vi.fn() }))`.

### Verificação

Reproduzido o erro original (sem `vi.hoisted`) nos 4 arquivos antes da correção; confirmado que todos os specs passam a carregar e rodar normalmente depois de trocar para `vi.hoisted`.

## `markdownlint` sinalizava falso positivo de heading duplicado no template de `docs/bugs/`

- **Data:** 2026-11-07
- **Severidade:** baixa
- **PR:** #37

### O que aconteceu

Ao escrever a primeira entrada em `docs/bugs/authentication.md` com duas ocorrências de bug seguindo o template fixo (cada uma com seus próprios `### O que aconteceu`, `### Causa raiz`, etc.), o `markdownlint` (regra `MD024`) sinalizou todos esses subtítulos repetidos como "heading duplicado".

### Causa raiz

A configuração padrão de `MD024` compara o texto de todo heading do documento contra todo outro heading, sem considerar a estrutura — dois `### Causa raiz` em seções (`##`) diferentes contam como duplicados, mesmo pertencendo a entradas completamente distintas. O template de `docs/bugs/` (e, por extensão, de `docs/changelog/`) depende exatamente desse padrão de subtítulo repetido por entrada.

### Como foi encontrado

Rodando `markdownlint-cli2` no primeiro arquivo de categoria populado com mais de um bug, durante a própria tarefa de popular `docs/bugs/` retroativamente.

### Impacto

Qualquer arquivo de `docs/bugs/` com duas ou mais entradas reprovaria o lint de markdown no CI, mesmo com conteúdo correto — bloquearia a cada nova entrada de bug adicionada ao sistema recém-criado.

### Correção

`.markdownlint.json` ganhou `"MD024": { "siblings_only": true }` — com essa opção, só heading repetido sob o mesmo heading-pai é sinalizado, o que corresponde exatamente ao problema real (heading duplicado dentro da mesma entrada), não ao padrão intencional de template repetido entre entradas diferentes.

### Verificação

Confirmado rodando `markdownlint-cli2` antes da configuração (falso positivo em todo `### <subtítulo>` repetido) e depois (0 problemas em todos os arquivos de `docs/bugs/` com múltiplas entradas).

## Rake task com `exit`/`abort` derrubava todo o processo RSpec

- **Data:** 2026-11-04
- **Severidade:** alta
- **PR:** #24

### O que aconteceu

O spec da rake task `admin:create` (que chama `abort`/`exit` em caminhos de erro, ex. e-mail já em uso) derrubava o processo inteiro do RSpec, não só aquele exemplo — qualquer `it` sem uma expectativa explícita de `SystemExit` fazia o runner inteiro parar.

### Causa raiz

`SystemExit` (levantado por `exit`/`abort`) não é uma subclasse de `StandardError` — é `Exception` direto. O RSpec, como a maioria dos test runners Ruby, só resgata `StandardError` nos seus blocos de execução por padrão; `SystemExit` se propaga e mata o processo.

### Como foi encontrado

Escrevendo o spec da rake task `admin:create`, testando o caminho de erro (e-mail já cadastrado): o processo do RSpec encerrava sem rodar os specs seguintes, sem mensagem de falha normal.

### Impacto

Qualquer rake task nova que chamasse `exit`/`abort` em um caminho de erro, se testada sem esse cuidado, interromperia silenciosamente toda a suíte a partir daquele ponto — um risco real pra qualquer contribuição futura que adicionasse uma task nova.

### Correção

`spec/support/rake.rb` stuba `Kernel#exit` pra levantar uma exceção própria (`RakeTaskExited`, subclasse de `StandardError`) em vez do `SystemExit` real, permitindo que o RSpec capture e verifique esse caminho normalmente (`expect { }.to raise_error(RakeTaskExited)`).

### Verificação

Confirmado removendo o stub de propósito e vendo o processo do RSpec morrer no spec de erro da rake task, antes de restaurar o stub e ver a suíte completa passar normalmente.

## `*.test.tsx` dentro de `app/frontend/pages/` vazava pro build de produção

- **Data:** 2026-11-03
- **Severidade:** alta
- **PR:** #10

### O que aconteceu

Um arquivo de teste Vitest (`*.test.tsx`) colocado dentro de `app/frontend/pages/` era tratado pelo plugin `@inertiajs/vite` como uma página de aplicação válida — qualquer `.tsx` dentro dessa pasta é elegível a virar uma rota/entry point do Inertia, teste ou não.

### Causa raiz

O plugin `@inertiajs/vite` identifica páginas por convenção de pasta (`app/frontend/pages/**/*.tsx`), sem distinguir arquivo de teste de componente de página de verdade — a convenção de localização, não a extensão `.test.tsx`, é o que importa pra ele.

### Como foi encontrado

Ao configurar RSpec/Vitest (PR #10) e escrever o primeiro teste de um componente de página, o build de produção (`vite build`) passou a incluir código de teste no bundle final.

### Impacto

Código de teste (incluindo helpers do Vitest/Testing Library) vazando pro bundle de produção servido a usuários reais — aumento de tamanho de bundle sem necessidade e exposição de código que nunca deveria estar ali.

### Correção

Convenção fixada: testes de página nunca ficam em `app/frontend/pages/`, sempre em `app/frontend/test/pages/<mesmo-caminho>/`, importando o componente via alias `@/pages/...`.

### Verificação

Confirmado criando um `*.test.tsx` de propósito dentro de `app/frontend/pages/` e rodando `vite build`, vendo o arquivo de teste aparecer no bundle; movendo pra `app/frontend/test/pages/` e confirmando que o build volta a ficar limpo.

## `rack-attack` é no-op silencioso em teste por causa de `:null_store`

- **Data:** 2026-11-04
- **Severidade:** alta
- **PR:** #28

### O que aconteceu

`config/environments/test.rb` usa `config.cache_store = :null_store`. `rack-attack` guarda o contador de throttle em `Rails.cache` por padrão — nesse ambiente, qualquer chamada de throttle vira um no-op silencioso, sem erro nem aviso.

### Causa raiz

`:null_store` é intencional pra evitar que teste dependa de cache persistente entre execuções, mas qualquer código de produção que dependa de `Rails.cache` pra funcionar (não só cache de performance, mas estado funcional, como contador de rate limit) perde esse comportamento sem avisar.

### Como foi encontrado

Ao escrever o primeiro spec de rate limiting do login (PR #28): o teste passava mesmo comentando a configuração do `rack-attack` de propósito, porque o throttle nunca chegava a contar nada de verdade no ambiente de teste.

### Impacto

Risco de regressão silenciosa: um teste de rate limit escrito sem esse cuidado passaria igual mesmo que o throttle fosse removido do código — exatamente o tipo de teste sem valor de regressão que o projeto proíbe.

### Correção

`spec/support/rack_attack.rb` troca `Rack::Attack.cache.store` por um `ActiveSupport::Cache::MemoryStore` novo a cada request spec, garantindo um throttle de verdade (e isolado entre exemplos) durante os testes.

### Verificação

Confirmado comentando a lógica de throttle do `rack-attack` de propósito e vendo os specs de rate limiting falharem com o `MemoryStore` em uso (antes não falhavam com `:null_store`), depois restaurando a implementação e vendo os specs passarem.

## Todo Tree sem o binário `ripgrep` instalado

- **Data:** 2026-11-04
- **Severidade:** baixa
- **PR:** #29

### O que aconteceu

A extensão `gruntfuggly.todo-tree` do VS Code não encontrava nenhuma tag (`TODO`/`FIXME`/`PENDING-FRONTEND`) no projeto, mesmo com código contendo essas tags — a árvore de pendências aparecia sempre vazia.

### Causa raiz

A extensão depende do binário `ripgrep` (`rg`) pra buscar as tags no código; esse binário não estava instalado neste WSL, e a extensão falha silenciosamente nesse caso (sem erro visível na UI padrão).

### Como foi encontrado

Ao configurar a extensão como ferramenta padrão de rastreamento de pendências, a árvore ficou vazia mesmo com tags conhecidas no código — investigação levou à ausência do binário.

### Impacto

Nenhuma pendência marcada no código era visível na extensão, tornando a convenção de tags (`TODO`/`FIXME`/`PENDING-FRONTEND`) inútil na prática até a correção.

### Correção

`sudo apt install ripgrep` neste WSL. Passo documentado em `docs/environment-setup.md` como pré-requisito de setup.

### Verificação

Confirmado reabrindo a extensão depois da instalação e vendo as tags existentes aparecerem na árvore.

## Todo Tree configurado com chave errada (`todo-tree.ripgrep` em vez de `todo-tree.ripgrep.ripgrep`)

- **Data:** 2026-11-04
- **Severidade:** baixa
- **PR:** #29

### O que aconteceu

Mesmo depois de instalar o `ripgrep` (ver bug anterior), a extensão continuava sem encontrar tags. A configuração em `.vscode/settings.json` apontava o caminho do binário em `todo-tree.ripgrep`, mas essa não é a chave real usada pela extensão.

### Causa raiz

A chave de configuração correta, conforme o `package.json` da própria extensão instalada, é `todo-tree.ripgrep.ripgrep` (aninhada), não `todo-tree.ripgrep`. O VS Code ignora silenciosamente chaves de configuração desconhecidas — não existe nenhum aviso de "chave inválida" pro usuário.

### Como foi encontrado

Depois de confirmar que o `ripgrep` estava instalado e ainda assim a árvore continuava vazia, a chave real foi encontrada lendo o `package.json` da extensão instalada (`~/.vscode-server/extensions/gruntfuggly.todo-tree-*/package.json`), não a documentação.

### Impacto

Mesmo efeito do bug anterior (nenhuma tag visível), mas sem nenhum sinal de que a causa era uma chave de configuração errada — levaria a reinstalar ou reconfigurar a extensão sem necessidade se não fosse investigado a fundo.

### Correção

`.vscode/settings.json` corrigido para `todo-tree.ripgrep.ripgrep` (com o caminho do binário, ex. `/usr/bin/rg`).

### Verificação

Confirmado reabrindo a extensão depois da correção da chave e vendo as tags existentes aparecerem na árvore, com o binário já instalado desde o bug anterior.

## `userEvent.setup()` substitui `navigator.clipboard` por um stub próprio, escondendo o mock de `writeText`

- **Data:** 2026-11-09
- **Severidade:** média
- **PR:** #48

### O que aconteceu

Testando o botão "Copiar" do `PasswordGenerator`, um mock de `navigator.clipboard.writeText` definido via `Object.defineProperty` antes de `userEvent.setup()` sempre aparecia como "nunca chamado" (0 chamadas), mesmo com o botão sendo clicado de verdade e o DOM mostrando o estado "Copiado!" corretamente.

### Causa raiz

`userEvent.setup()` substitui `navigator.clipboard` pelo stub de clipboard dele mesmo, por padrão (`writeToClipboard: true` nesse modo) — qualquer `Object.defineProperty(navigator, "clipboard", ...)` feito antes do `setup()` é sobrescrito por ele, silenciosamente.

### Como foi encontrado

Isolamento sistemático com um arquivo de teste temporário: confirmado que `navigator === window.navigator === globalThis.navigator` (não é problema de realm diferente), confirmado que definir a propriedade imediatamente antes do `render()` funcionava, e que a referência deixava de bater só depois de introduzir `userEvent.setup()` antes do `defineProperty`. Causa raiz confirmada lendo a documentação do `@testing-library/user-event` via Context7.

### Impacto

Teste que parecia estar verificando o comportamento de copiar pro clipboard, mas na prática nunca exercitava o mock — passaria igual com `writeText` quebrado ou removido, sem nenhuma cobertura real.

### Correção

`userEvent.setup({ writeToClipboard: false })` desliga o stub automático; o `Object.defineProperty` do mock de clipboard passou a ser definido depois do `setup()`, não antes. Regra documentada em `docs/contributing/testing.md`.

### Verificação

Confirmado vermelho (mock com 0 chamadas) na ordem antiga, verde na ordem corrigida com `writeToClipboard: false`.

## `react/prop-types` aponta falso positivo quando `usePage().props` é desestruturado como `props`

- **Data:** 2026-11-09
- **Severidade:** baixa
- **PR:** #48

### O que aconteceu

Ao cabear `usePage().props` dentro de `PanelLayout`, `pnpm lint` passou a reportar `'current_admin_permissions' is missing in props validation` e `'current_admin_permissions.includes' is missing in props validation` (regra `react/prop-types`) — mesmo essa chave não tendo nenhuma relação com as props reais do componente `PanelLayout` (`title`, `children`).

### Causa raiz

`eslint-plugin-react`'s `react/prop-types` identifica qualquer variável local chamada `props` dentro de um componente como sendo as props do próprio componente, independente de onde ela de fato venha — nesse caso, `const { props } = usePage()` não tem relação alguma com as props do React.

### Como foi encontrado

Rodando `pnpm lint` depois de cabear o `usePage()` no `PanelLayout`, antes de abrir o PR — os dois erros reportados apontavam pra uma propriedade (`current_admin_permissions`) que não existe nas props do componente, o que não fazia sentido até investigar a causa na regra do plugin.

### Impacto

Nenhum em produção — é um falso positivo de lint, mas bloquearia qualquer PR que cabeasse `usePage().props` dessa forma, sem indicar a causa real na própria mensagem de erro.

### Correção

A desestruturação foi renomeada (`const { props: pageProps } = usePage()`), evitando o nome `props` como variável local dentro do componente. Regra documentada em `docs/contributing/testing.md`.

### Verificação

`pnpm lint` limpo depois da renomeação; confirmado que o erro reaparece revertendo só o nome da variável pra `props`.

## `params: { chave: [] }` chega no controller como `[""]`, não `[]`

- **Data:** 2026-11-22
- **Severidade:** média
- **PR:** #72

### O que aconteceu

`AdminPanel::QuickActionsController#update` salvava uma string vazia (`""`) como se fosse uma chave de atalho válida sempre que a lista de atalhos escolhidos ficava vazia (nenhum checkbox marcado) — tanto num request spec (`patch admin_quick_actions_path, params: { quick_action_keys: [] }`) quanto, por extensão, num envio real de formulário HTML sem nenhum campo marcado.

### Causa raiz

`x-www-form-urlencoded`/`multipart/form-data` (o formato real de um POST/PATCH de formulário, inclusive o que os helpers de request spec do Rails montam a partir de `params:`) não tem uma forma nativa de representar "um array vazio" — um campo múltiplo sem nenhum valor marcado simplesmente não manda nenhum par chave=valor pro servidor. O Rails, ao reconstruir `params[:quick_action_keys]` como array a partir de zero entradas, produz `[""]` (um elemento com string vazia), não `[]`. `params.permit(quick_action_keys: []).fetch(:quick_action_keys, [])` nunca cai no `[]` default nesse caso — ele recebe `[""]` de verdade.

### Como foi encontrado

Request spec deliberado (`"aceita lista vazia (remover todos os atalhos escolhidos)"`) falhou com `expected: [] / got: [""]` ao implementar o controller, antes de qualquer correção — não foi uma suposição teórica, o teste pegou o comportamento real do Rails na primeira tentativa.

### Impacto

Sem a correção, um admin que desmarcasse todos os atalhos no diálogo de configurar teria `[""]` salvo em `Admin#quick_action_keys` em vez de `[]` — inofensivo pro catálogo de atalhos de hoje (nenhuma chave real é string vazia, então nada aparece a mais), mas um dado sujo persistido sem necessidade, que poderia confundir uma leitura futura desse campo.

### Correção

`params.permit(quick_action_keys: []).fetch(:quick_action_keys, []).compact_blank` — `compact_blank` remove qualquer elemento em branco do array recebido, tratando o `[""]` do formulário vazio exatamente como `[]`. Gotcha generalizável documentado em `CONTRIBUTING.md`: todo parâmetro de array vindo de formulário (checkbox múltiplo, `Select` múltiplo, etc.) deve passar por `compact_blank` antes de ser salvo, nunca assumir que "nenhum selecionado" chega como `[]`.

### Verificação

Request spec confirmado vermelho (`got: [""]`) antes do `compact_blank`, verde depois — sem precisar reverter de propósito, o teste já nasceu pegando o comportamento real do Rails antes de qualquer fix existir.

## Array vazio enviado via `router.reload` (Inertia, GET) nunca chegava nos params do Rails

- **Data:** 2026-11-22
- **Severidade:** média
- **PR:** #72

### O que aconteceu

O filtro de tipo de evento da atividade recente (dashboard) permite desmarcar todos os tipos, esperando que isso mostre zero eventos. Na prática, desmarcar tudo continuava mostrando todos os eventos — o mesmo resultado de nunca ter aplicado filtro nenhum.

### Causa raiz

`router.reload({ data: { activity_event_types: [] } })` do Inertia serializa `data` como query string de uma requisição GET usando a lib `qs`, que **descarta por padrão qualquer chave cujo valor seja um array vazio** — o par chave=valor simplesmente não aparece na URL final. `params[:activity_event_types]` no Rails, então, não chegava como `[]` (array vazio, uma escolha explícita de "nenhum tipo") — chegava como `nil` (chave ausente), indistinguível de "nenhum filtro foi aplicado ainda". O backend tratava os dois casos do mesmo jeito, caindo sempre no padrão de "mostrar todos os tipos".

### Como foi encontrado

Teste de regressão escrito pro cenário "desmarcar tudo mostra zero eventos" falhava mesmo com a lógica de filtro (interseção com os tipos relevantes) aparentemente correta — a investigação revelou que o parâmetro nunca chegava como array vazio no controller, só como ausente.

### Impacto

Desmarcar todos os tipos no filtro de atividade parecia não fazer nada — o admin via a lista inteira continuar aparecendo, sem nenhuma mensagem de erro, parecendo um filtro quebrado.

### Correção

O frontend passou a enviar os tipos escolhidos como uma única string separada por vírgula (`activity_event_types: selected.join(",")`), não um array — uma string vazia (`""`) ainda é enviada normalmente pelo `qs` (`chave=`), diferente de um array vazio. O controller (`AdminPanel::DashboardsController#activity_event_types_param`) passou a checar `params.key?(:activity_event_types)` pra distinguir "parâmetro nunca enviado" (retorna `nil`, mostra todos os tipos relevantes) de "enviado como string vazia" (retorna `[]`, mostra zero eventos) — `AuditEvents::RecentActivity` só aplica esse mesmo fallback quando recebe `nil`, nunca quando recebe `[]`.

### Verificação

Specs de `AuditEvents::RecentActivity` e do request `GET /` cobrindo os três casos (`event_types: nil` → todos; `event_types: []` → nenhum; string vazia via `activity_event_types: ""` no request real → nenhum) — confirmados vermelhos com a lógica antiga (fallback único pra `nil`/`[]`), verdes depois da correção.

## `window.matchMedia` ausente no jsdom quebrava qualquer teste que monta `Popover`

- **Data:** 2026-11-25
- **Severidade:** alta
- **PR:** #82

### O que aconteceu

Um hook novo (`useMediaQuery`, pra decidir se o popover de filtro vira um Drawer no mobile) chama `window.matchMedia` incondicionalmente — React não permite chamar hooks condicionalmente, então todo `Popover` passa a chamar isso no mount, com ou sem a nova opção `drawerOnMobile`. Rodar a suíte derrubou com `TypeError: window.matchMedia is not a function` em todo teste que monta um `Popover` (diretamente ou por trás de `MultiSelect`/`Select`/`DateRangePicker`), não só nos nenhum novo.

### Causa raiz

jsdom (ambiente de teste do Vitest) não implementa `window.matchMedia` — mesma categoria de lacuna já documentada pra `ResizeObserver`/`hasPointerCapture`/`scrollIntoView` em `test/setup.ts`, mas essa API específica nunca tinha sido necessária até existir um hook que a chama de verdade.

### Como foi encontrado

Rodando a suíte completa do frontend depois de implementar `useMediaQuery` e usá-lo em `Popover` — toda a suíte que toca um componente com `Popover` por trás (boa parte do design system) quebrou com o mesmo erro.

### Impacto

Sem a correção, a suíte de frontend inteira ficaria vermelha assim que qualquer componente passasse a usar `useMediaQuery`, inclusive em testes sem nenhuma relação direta com a mudança — um bloqueio bem maior que o escopo real da mudança (um hook novo, uma opção nova no Popover).

### Correção

Stub de `window.matchMedia` em `test/setup.ts`, mesmo padrão já usado pros outros gaps do jsdom: só registrado se a API ainda não existir, sempre retornando `matches: false` (o cenário "desktop", assumido por padrão em todo teste que não testa explicitamente o comportamento mobile). Um teste que precisa simular mobile sobrescreve `window.matchMedia` localmente (ver `test/components/shared/popover/Popover.test.tsx`).

### Verificação

Suíte completa (498 testes) rodada antes (vermelha, erro em cascata) e depois (verde) do stub — mais 3 testes novos em `Popover.test.tsx` cobrindo especificamente o comportamento de `drawerOnMobile` com `matchMedia` simulado como mobile.

## Throttle de login do Rack::Attack acumulava entre system specs e derrubava a suíte com "Retry later"

- **Data:** 2026-11-29
- **Severidade:** média
- **PR:** #111

### O que aconteceu

Ao adicionar um spec de sistema com mais 4 logins (`spec/system/browser_helpers_spec.rb`), a suíte completa passou a falhar em 3 exemplos no passo de preencher o código 2FA, embora o spec passasse sozinho. A captura da falha mostrava só "Retry later" — a resposta de throttle do Rack::Attack.

### Causa raiz

`spec/support/rack_attack.rb` trocava o cache do Rack::Attack por um `MemoryStore` novo antes de cada **request spec** (no ambiente de teste o cache padrão é `:null_store`, e o throttle seria no-op). Antes de **system spec** nada era feito: depois que o primeiro request spec rodava, o mesmo `MemoryStore` ficava valendo pra todos os system specs seguintes. Como todo login de system spec vem do mesmo IP local, a contagem do throttle `admin/login/ip` (10 por IP a cada 3 minutos) se acumulava entre specs. A suíte só passava enquanto o total de logins de system spec ficasse abaixo de 10.

### Como foi encontrado

Pelo hook `pre-push`, que roda a suíte completa: o push do PR dos helpers de navegador foi barrado. A captura automática da falha (Capybara) mostrou "Retry later".

### Impacto

Só testes, sem efeito no app. Mas qualquer system spec novo com login poderia quebrar outros specs de forma dependente da ordem de execução — falha intermitente difícil de diagnosticar, que só aparecia na suíte completa.

### Correção

`spec/support/rack_attack.rb` passa a trocar o cache por um `MemoryStore` novo antes de cada system spec também, isolando a contagem do throttle por exemplo.

### Verificação

Reproduzido com o suporte antigo rodando um request spec antes dos system specs (`rspec spec/requests/admin/sessions_spec.rb spec/system --order defined`): 23 exemplos, 3 falhas. Com a correção: 23 exemplos, 0 falhas; suíte completa verde.

## Teste da galeria de design estourava o limite de 5s só na suíte completa

- **Data:** 2026-11-30
- **Severidade:** baixa
- **PR:** #128

### O que aconteceu

O teste da página da galeria de design passava sozinho e no CI do PR que o criou, mas falhava de forma intermitente (cerca de duas em três execuções) ao rodar a suíte inteira do Vitest localmente, com `Test timed out in 5000ms`.

### Causa raiz

A galeria é carregada com `lazy()`. O primeiro import transforma as 17 entradas, e com todos os arquivos de teste rodando em paralelo isso passou dos 5s padrão do Vitest. O `findAllByRole` já tinha `timeout: 10000`, mas esse timeout é da busca; o limite do teste em si continuava 5s e matava o teste antes.

### Como foi encontrado

Ao rodar `pnpm test` completo durante o PR da barra de rolagem global: o mesmo teste, sem nenhuma mudança relacionada, falhou em duas de três execuções seguidas.

### Impacto

Teste intermitente, que bloquearia o `pre-push` e o CI de forma imprevisível.

### Correção

Os dois testes que esperam a galeria passam o timeout também como último argumento do `it` (`GALLERY_LOAD_TIMEOUT`, 20s), igual ao do `findBy`. A pegadinha ficou registrada em `docs/contributing/testing.md`.

### Verificação

Quatro execuções seguidas de `pnpm test` completo, todas com 615 testes passando (antes: duas falhas em três). O teste sozinho nunca reproduziu o problema.

## Opções do Cuprite nunca valiam: `driven_by` re-registra o driver, e o Chromium frio do CI estourava os 10s do Ferrum

- **Data:** 2026-11-30
- **Severidade:** média
- **PR:** #132

### O que aconteceu

O job `test` do CI falhou três vezes seguidas, na mesma execução da suíte, no primeiro system spec (`admin_design_system_gallery_spec`), com `Ferrum::ProcessTimeoutError: Browser did not produce websocket url within 10 seconds`. Nenhuma asserção chegou a rodar: a falha era no `visit` do login, dentro de `sign_in_as_admin`. Localmente o mesmo spec passava em todas as execuções. A primeira tentativa de correção (`process_timeout: 30` no `Capybara.register_driver`) não mudou nada: o erro continuou dizendo "10 seconds".

### Causa raiz

Duas causas empilhadas:

1. O Cuprite sobe o Chromium sob demanda e o Ferrum espera 10 segundos por padrão pela URL do websocket; a partida a frio num runner do GitHub pode passar disso. Os specs seguintes reaproveitam o navegador, por isso só o primeiro falhava.
2. O `Capybara.register_driver(:cuprite)` de `spec/rails_helper.rb` era código morto: o `driven_by :cuprite` do Rails (`ActionDispatch::SystemTesting::Driver#register_cuprite`) registra o driver `:cuprite` de novo a cada exemplo, com as opções do próprio `driven_by`, e descarta qualquer registro anterior. Por isso nenhuma opção daquele bloco (`browser_path`, `window_size`, `process_timeout`) chegava ao Ferrum.

### Como foi encontrado

Lendo o log do job com falha (`gh run view --log-failed`) e, depois que o `process_timeout: 30` não mudou a mensagem, lendo o `driver.rb` do Rails. Localmente, forçar `process_timeout: 0.01` no bloco antigo não quebrava o spec, o que provou que a opção era ignorada.

### Impacto

PR bloqueado pelo CI sem nenhuma falha de comportamento, e qualquer PR poderia cair no mesmo limite dependendo da carga do runner. O bloco morto também enganava quem lesse o arquivo achando que o navegador e a janela eram configurados ali.

### Correção

As opções passam pelo próprio `driven_by`: `driven_by :cuprite, options: { process_timeout: 30 }` no `before(:each, type: :system)`. O bloco `Capybara.register_driver` e o `Capybara.javascript_driver` (sem uso) saíram. O `browser_path` fixo de `/usr/bin/chromium-browser` também saiu: nunca valeu, e o Ferrum acha o Chromium sozinho (inclusive no runner, onde esse caminho pode não existir). O tamanho da janela continua o padrão do Rails.

### Verificação

Com `process_timeout: 0.01` no `driven_by`, o spec falha com "within 0.01 seconds" (a opção chega ao Ferrum); com 30, os 21 system specs passam localmente. O efeito sobre o CI se confirma na execução seguinte do job `test`.

## Specs do cursor falhavam na suíte completa: as flags do Chromium só valem na primeira sessão

- **Data:** 2026-12-05
- **Severidade:** média
- **PR:** #155

### O que aconteceu

Seis system specs falharam no `pre-push` (a suíte completa): cinco do cursor personalizado (`[data-cursor-host]` não existia na página) e um da paleta de comandos. Rodando cada arquivo sozinho, todos passavam. O mesmo código tinha passado no CI em três PRs seguidos (#152, #153 e #154).

### Causa raiz

A marcação `fine_pointer: true` (PR do cursor) fazia o `driven_by :cuprite` receber `--blink-settings` de ponteiro fino, mas essas flags só valem na hora em que o Chromium sobe, e todos os exemplos reaproveitam o navegador da primeira sessão do Capybara. Com a ordem aleatória do RSpec, se um spec sem ponteiro fino rodava antes, o navegador subia sem as flags e os specs do cursor herdavam `pointer: none`, então o cursor nunca ligava. Se um spec do cursor rodava primeiro, todos os seguintes herdavam o ponteiro fino e a suíte passava, por isso o CI passou por sorte da semente. O sétimo caso (devolução de foco da paleta) era outra coisa: uma corrida do próprio spec, que lia o foco antes de o Radix refocalizar o elemento, depois que o diálogo sai do DOM.

### Como foi encontrado

O `git push` foi barrado pelo hook `pre-push`; o log da suíte completa mostrou os cinco specs do cursor. Rodar os dois arquivos juntos na ordem definida (`--order defined`, o da paleta primeiro) reproduziu as 5 falhas, e a ordem inversa passava.

### Impacto

Suíte intermitente conforme a semente da ordem aleatória: qualquer PR podia ser barrado sem ter quebrado nada, e o cursor ficava sem cobertura real quando o azar caía. Sem efeito no comportamento do painel.

### Correção

Os exemplos com `fine_pointer: true` usam uma sessão do Capybara própria (`Capybara.session_name = :fine_pointer`, com o seu navegador, em `spec/rails_helper.rb`), restaurada para `:default` depois de cada exemplo; as flags passam a valer sempre no navegador desses exemplos, qualquer que seja a ordem. O spec da paleta passou a esperar o foco com um laço de espera, em vez de ler o foco na hora.

### Verificação

Sem a sessão própria, `rspec admin_command_palette_spec.rb admin_custom_cursor_spec.rb --order defined` dá 5 falhas em 15 exemplos; com ela, 0 falhas nas duas ordens (15 exemplos).

## Login nos system specs estourava os 2s do Capybara quando a tela de acesso passou a rodar a cena WebGL

- **Data:** 2026-12-06
- **Severidade:** alta
- **PR:** #157

### O que aconteceu

O job `test` do CI falhou com 18 system specs de arquivos sem relação entre si (paleta de comandos, cursor, barra de salvar, troca de tema, helpers de navegador), todos pelo mesmo caminho: o helper `sign_in_as_admin`. O erro era `Unable to find field "Código"` ou `expected "/admin/two-factor" to equal "/"`. Localmente, e no `pre-push`, tudo passava.

### Causa raiz

O PR das telas de acesso colocou a cena WebGL (`SceneBackground`, `docs/adr/0057`) na tela de login. Num Chromium sem GPU (o CI) a cena roda em software e satura a thread principal, então a página do login, o envio do formulário e a página do código levam muito mais que os 2 segundos de espera padrão do Capybara que cada passo do helper usava. Com a CPU 4 vezes mais lenta o login já leva uns 10s, e com 16 vezes o helper falha com o mesmo erro do CI.

### Como foi encontrado

Lendo o log do job (`gh run view --log-failed`), que listou 18 falhas com o mesmo ponto de partida. A falha reproduziu localmente limitando a CPU do Chromium com `Emulation.setCPUThrottlingRate` (4x e 8x passavam, 16x falhava com o erro idêntico).

### Impacto

PR bloqueado pelo CI sem nenhuma falha de comportamento; qualquer spec que entra pelo painel dependia do login e podia cair, conforme a carga do runner.

### Correção

Cada passo de `sign_in_as_admin` (`spec/support/browser_helpers.rb`) espera até `SIGN_IN_WAIT` (30s) em vez dos 2s padrão. Um exemplo novo em `spec/system/browser_helpers_spec.rb` faz o login com a CPU 16 vezes mais lenta.

### Verificação

Com os 2s antigos, o exemplo novo falha com `expected "/admin/two-factor" to equal "/"` (o erro do CI); com os 30s passa, e os 5 exemplos do arquivo passam.

## Spec de limite de requisições falhava só na suíte completa: o Rack::Attack conta por janela de relógio

- **Data:** 2026-12-06
- **Severidade:** média
- **PR:** #158

### O que aconteceu

`searches_spec.rb` ("bloqueia a partir da 61ª busca no mesmo minuto, por IP") passou sozinho, em 3 execuções seguidas e no CI do PR em que nasceu, mas falhou na suíte completa do `pre-push` com `expected :too_many_requests (429) but it was :ok (200)`.

### Causa raiz

O Rack::Attack conta cada throttle por **janela de relógio** (o contador é indexado por `tempo / período`): as 60 requisições permitidas e a de bloqueio precisam cair no mesmo minuto do relógio. O spec fazia 61 requisições mais o login sem fixar o relógio; na suíte completa, mais lenta, elas atravessavam a virada do minuto, o contador zerava e a 61ª voltava 200. A mesma fragilidade existe em qualquer spec de throttle (os de login, por IP e por e-mail, contam por 3 e por 15 minutos e atravessam a virada com menos frequência).

### Como foi encontrado

O `pre-push` barrou o push; o log da suíte completa mostrava a falha, e o mesmo spec isolado passava. Uma sonda com o relógio em 12:00:59 e um `travel 3.seconds` no meio das buscas devolveu 200 na 61ª busca, reproduzindo o mecanismo.

### Impacto

Suíte intermitente conforme o segundo em que o spec começava: qualquer PR podia ser barrado sem ter quebrado nada, e o teste do limite perdia o valor justamente quando a máquina estava lenta.

### Correção

O spec roda dentro de `travel_to Time.zone.local(2026, 12, 1, 12, 0, 5)`, que congela o relógio no começo de uma janela de 1 minuto, e deixou de trocar o `Rack::Attack.cache.store` por conta própria (`spec/support/rack_attack.rb` já dá um `MemoryStore` novo a cada exemplo de request).

### Verificação

Com o relógio atravessando a virada do minuto, a 61ª busca volta 200 (o comportamento que quebrava); com o relógio congelado no começo da janela, o spec passa de forma determinística, e os 19 exemplos de rotas e buscas passam.

## Specs de login feito à mão caíam no CI: só o helper `sign_in_as_admin` tinha o prazo largo

- **Data:** 2026-12-06
- **Severidade:** média
- **PR:** #158

### O que aconteceu

O job `test` do CI do PR das páginas 404 e 403 falhou em 1 de 534 exemplos: `admin_enable_two_factor_flow_spec.rb` ficou na tela de login (`expected to find text "Autenticação de dois fatores obrigatória"` com o texto do formulário de login na página). Localmente e no `pre-push` o spec passava.

### Causa raiz

A correção anterior (`SIGN_IN_WAIT`) cobriu só `sign_in_as_admin`. Três specs de sistema (`admin_enable_two_factor_flow_spec`, `admin_login_flow_spec`, `admin_auth_screens_spec`) repetiam o login à mão, com o prazo padrão de 2s do Capybara, na mesma tela com a cena WebGL em software. O mesmo problema voltou por um caminho que o helper não cobria.

### Como foi encontrado

Lendo o log do job pela API (`gh run view --log-failed` veio vazio; `gh api repos/<dono>/<repo>/actions/jobs/<id>/logs` trouxe a seção `Failures:`).

### Impacto

PR bloqueado pelo CI sem falha de comportamento; 28 minutos de CI perdidos por tentativa.

### Correção

`submit_login_form(admin)` em `spec/support/browser_helpers.rb` (visita o login e envia e-mail e senha com `SIGN_IN_WAIT`); `sign_in_as_admin` e os três specs passam a usá-lo, e as asserções logo depois do login também esperam `SIGN_IN_WAIT`.

### Verificação

O exemplo novo de `spec/system/browser_helpers_spec.rb` faz o login com a CPU 32 vezes mais lenta. Com os 2s antigos no helper ele falha (`Unable to find field "E-mail"`); com `SIGN_IN_WAIT` passa. A 16x o prazo antigo ainda passava, então o exemplo usa 32x.

## Exemplo de CPU lenta estourava o timeout de 5s dos comandos do navegador

- **Data:** 2026-12-06
- **Severidade:** baixa
- **PR:** #159

### O que aconteceu

O exemplo de `spec/system/browser_helpers_spec.rb` que faz o login com a CPU do Chromium 32 vezes mais lenta passou várias vezes na máquina de desenvolvimento e depois falhou no `pre-push` (e em seguida, sozinho) com `Ferrum::TimeoutError: Timed out waiting for a response to Runtime.callFunctionOn`, sem nenhuma asserção do spec falhando.

### Causa raiz

O Ferrum espera no máximo 5 segundos (`timeout`) pela resposta de cada comando do navegador. Com a CPU limitada a 32x, uma única chamada (`fill_in`) já passa disso quando a máquina está um pouco mais ocupada, então a espera de 30s do helper (`SIGN_IN_WAIT`) nem chegava a valer: o erro vinha do protocolo, antes. O limite de CPU também não voltava ao normal depois do exemplo, e o navegador é reaproveitado pelos exemplos seguintes.

### Como foi encontrado

O `pre-push` do PR-20B barrou o push e a falha reproduziu rodando o arquivo sozinho (`Ferrum::TimeoutError`, não `Unable to find field`).

### Impacto

Push barrado e exemplo instável conforme a carga da máquina; nenhum comportamento do app afetado.

### Correção

`timeout: 30` nas opções do Cuprite (`spec/rails_helper.rb`), ao lado do `process_timeout` que já existia, e um `after` no arquivo que devolve o limite de CPU a 1x.

Mesmo assim, o exemplo de CPU 16x do `sign_in_as_admin` falhou no CI do PR (`expected "/admin/two-factor" to equal "/"` depois de esperar 30s): o runner sem GPU já é a máquina lenta que o limite de CPU imita, e somar os dois deixa o tempo do login dependente da carga do runner. Os dois exemplos de CPU lenta passam a rodar só fora do CI (`skip ... if ENV["CI"]`) e seguem no `pre-push`.

### Verificação

O arquivo passou 3 vezes seguidas (6 exemplos) com a correção; com o helper antigo (2s) o exemplo continua falhando com `Unable to find field "E-mail"`, então ele ainda pega a regressão do prazo.

## System specs do CI estouravam o prazo do login por causa da cena WebGL em software

- **Data:** 2026-12-06
- **Severidade:** baixa
- **PR:** #159

### O que aconteceu

Em três rodadas seguidas do CI do PR, o job `test` falhou em system specs sem relação entre si (galeria do design system, navegação por teclado, layout persistente, barra de salvar): depois de enviar o login, a página ficava em `/admin/two-factor` até o prazo de 30s acabar. O job passou de 24 para 36 minutos.

### Causa raiz

O runner do CI não tem GPU: o Chromium renderiza o WebGL2 por software (SwiftShader), e a cena Prisma do painel (e das telas de acesso) deixa a thread principal em poucos quadros por segundo. Cada passo do login (e tudo que vem depois) fica lento e depende da carga do runner; aumentar prazos só adiava a falha.

### Como foi encontrado

Lendo o log das três falhas do CI (`gh run view --log-failed`): sempre a mesma assinatura de login lento, em arquivos diferentes, sem nenhuma asserção do comportamento testado falhando.

### Impacto

CI vermelho de forma intermitente e suíte mais lenta; nenhum comportamento do app afetado.

### Correção

`spec/rails_helper.rb` sobe o Chromium dos system specs com `--disable-3d-apis` por padrão, e a cena cai no fundo em CSS (fallback do ADR 0047). Os exemplos que provam a cena pedem `webgl: true` (`admin_scene_background_spec.rb` e o exemplo do fundo 3D de `admin_auth_screens_spec.rb`), numa sessão do Capybara própria (`:webgl`), porque as flags só valem quando o navegador sobe.

### Verificação

`spec/system/browser_helpers_spec.rb` ganhou dois exemplos: sem a marca, `getContext("webgl2")` é nulo; com `webgl: true`, existe. Com a flag desligada de propósito o primeiro exemplo fica vermelho; restaurada, fica verde. Os specs da cena, das telas de acesso e do cursor passam.

## `find("body").send_keys` clicava no centro da página e desfazia o filtro do teste

- **Data:** 2026-12-07
- **Severidade:** baixa
- **PR:** #161

### O que aconteceu

O system spec do filtro da atividade recente fechava o popover com `find("body").send_keys(:escape)` e, com a lista vazia por causa do filtro, a página voltava a mostrar todos os eventos: o chip perdia a contagem e o exemplo esperava um vazio que nunca ficava.

### Causa raiz

O Cuprite clica no elemento antes de enviar as teclas. O centro do `body` caía em um botão da tela (o "Limpar filtros" do vazio), que zerava os filtros. Nos exemplos anteriores o clique caía em área sem ação, e o spec passava por sorte.

### Como foi encontrado

Registrando os eventos de clique e de teclado da página: um `pointerdown` e um `click` num botão aparecem antes do `keydown` de Escape, e uma segunda requisição sem filtros sai logo depois.

### Impacto

Exemplo que falhava conforme a posição dos elementos na tela; nenhum comportamento do app afetado.

### Correção

`page.send_keys(:escape)`, que envia a tecla ao elemento com foco, sem clicar. A convenção está em `docs/contributing/testing.md`.

### Verificação

`spec/system/admin_dashboard_activity_filter_spec.rb` passa em execuções seguidas com o vazio dos filtros; com `find("body").send_keys` de volta, o exemplo do vazio falha.

## Grafo com ADRs faltando, rótulos divergentes e ids duplicados

- **Data:** 2026-12-07
- **Severidade:** média
- **PR:** #163

### O que aconteceu

O grafo de conhecimento não estava completo: 12 dos 58 ADRs não tinham o nó canônico `adrNNNN` (só existiam com ids `adr_NNNN`), 36 nós de ADR tinham rótulo diferente do título do ADR (em inglês, só "ADR 0013", ou um resumo) e havia ids duplicados do mesmo ADR. Consultas como `graphify explain "ADR 0023"` não achavam o ADR certo ou devolviam só uma parte das conexões.

### Causa raiz

`merge_fragments` mantém o nó que já existe no grafo (para preservar a origem de ids reaproveitados), então um rótulo ruim de uma extração antiga nunca era corrigido por uma extração nova. Os extratores também inventavam ids (`adr_0023`, `doc_0023-...`) e títulos quando não liam o ADR, e o `graphify update` recria `docref_adr_NNNN` a partir de menções "ADR-NNNN" nos docs. Nada no fluxo nem no CI conferia a completude dos ADRs.

### Como foi encontrado

Pelo mantenedor, ao pedir que o grafo estivesse sempre completo; a verificação por script do `graph.json` mostrou os 12 ausentes e os 36 rótulos divergentes.

### Impacto

Consulta de impacto e navegação por ADR incompletas ou enganosas, justamente o uso para o qual o grafo existe (`docs/adr/0043`, `docs/adr/0044`).

### Correção

`bin/graphify-sync-docs` ganhou `normalize` (um nó canônico por ADR com rótulo e origem lidos do arquivo, ids duplicados fundidos com as arestas redirecionadas), executado no `merge` e no `pre-commit` depois do `graphify update`, e `pending` passou a falhar (no CI também) se algum ADR estiver faltando, com rótulo divergente ou duplicado. O agente `graphify-extractor` passou a exigir o título do H1 do ADR.

### Verificação

Testes de unidade em `spec/scripts/graphify_sync_docs_test.py` (criação do nó faltante, rótulo, fusão de ids, arestas sem duplicata e sem laço, idempotência, detecção dos problemas); vermelhos antes da implementação. No grafo real: 58 ADRs canônicos, 0 problemas, e o resultado continua estável depois de `graphify update`.

## Clique durante a animação de entrada errava o botão (spec instável só no CI)

- **Data:** 2026-12-07
- **Severidade:** baixa
- **PR:** #170

### O que aconteceu

Specs de sistema que clicam num botão logo depois de a tela ou o diálogo aparecer reprovavam de vez em quando, só no CI e no `pre-push` (suíte completa): o clique não fazia nada, nenhuma requisição saía e o spec esperava um estado que nunca vinha. Passava sozinho, quase sempre.

### Causa raiz

A página (`PageTransition`) e os diálogos entram com animação de 300ms a 500ms que desloca o conteúdo. O Cuprite calcula o ponto do clique antes de clicar; um clique no meio da animação cai ao lado do botão. `have_field` e `have_text` passam assim que o elemento existe, sem esperar a animação acabar.

### Como foi encontrado

Pelo CI (`admin_drafts_spec` ao descartar um rascunho). Rodando o exemplo em laço, reprovou na 10ª vez; o log do servidor não mostrava nenhum `DELETE`, e a captura de tela mostrava o aviso ainda na tela.

### Impacto

Falhas intermitentes no `pre-push` e no CI sem defeito no código.

### Correção

Helper `click_button_when_stable` (`spec/support/browser_helpers.rb`): espera a posição do botão ficar igual em duas leituras seguidas antes de clicar. Usado nos specs de descartar rascunho e de resetar o 2FA.

### Verificação

O exemplo de descartar rascunho, que reprovou na 10ª repetição antes, passou 12 vezes seguidas com o helper.
