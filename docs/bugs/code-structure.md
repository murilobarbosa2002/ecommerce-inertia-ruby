# Bugs: estrutura de código

Bugs relacionados a organização de código, namespace, arquitetura e convenção de nomes. Ver `docs/bugs/README.md` para o índice geral e o template de entrada.

## Scaffold padrão do Inertia Rails nunca foi removido, e `root_url`/`root_path` dependiam dele sem documentar essa dependência real

- **Data:** 2026-11-07
- **Severidade:** média
- **PR:** #41

### O que aconteceu

O controller/página/rota/teste gerados automaticamente na criação do projeto (`InertiaExampleController`, `app/frontend/pages/inertia_example/`, `root "inertia_example#index"`) continuavam no repositório sem nunca terem sido removidos, mesmo depois da Fase 3 inteira (autenticação de admin) já estar em produção. Ao tentar removê-los, uma segunda falha apareceu: `AdminPanel::Authentication#after_admin_authentication_url` e `AdminPanel::TwoFactorsController` usam `root_url`/`root_path` como destino intencional de pós-login/pós-2FA (placeholder documentado em comentário até o painel real existir, ver `docs/adr/0013`) — remover a rota `root` sem substituto quebraria esse fluxo real em produção, não só a página de exemplo.

### Causa raiz

Duas causas empilhadas: (1) nenhuma PR anterior tratou a remoção do scaffold padrão como item de limpeza — ele foi ficando porque nunca bloqueou nada visivelmente; (2) a rota `root` acabou servindo dois propósitos ao mesmo tempo sem isso estar explícito — era o destino do scaffold E, via `root_url`/`root_path`, o destino placeholder real do fluxo de autenticação — então remover um "sem querer" quebraria o outro.

### Como foi encontrado

Ao planejar a remoção do scaffold, um `grep` por `root_path`/`root_url` antes de apagar a rota revelou os usos reais em `app/controllers/concerns/admin_panel/authentication.rb` e `app/controllers/admin_panel/two_factors_controller.rb`, além dos specs que já travavam esse redirect (`spec/requests/admin/sessions_spec.rb`, `two_factors_spec.rb`, `two_factor_authentications_spec.rb`) — a remoção só foi feita depois dessa verificação, evitando quebrar o fluxo de autenticação.

### Impacto

Se a rota `root` tivesse sido removida sem substituto, login bem-sucedido, verificação de 2FA bem-sucedida, e ativar/desativar 2FA passariam a redirecionar para uma rota inexistente (erro de roteamento) em vez de qualquer página — quebra em produção do fluxo de autenticação inteiro, não só a perda de uma página de exemplo sem uso.

### Correção

Removidos `app/controllers/inertia_example_controller.rb`, `app/frontend/pages/inertia_example/`, `app/frontend/test/pages/inertia_example/`, `spec/requests/inertia_example_spec.rb`, `spec/system/inertia_example_spec.rb`, e as duas rotas (`root "inertia_example#index"`, `get "inertia-example"`) em `config/routes.rb`. A rota `root` foi mantida (não removida), agora apontando pro único fluxo real que existe hoje: `root to: redirect("/admin/login")` — preserva o placeholder de pós-autenticação (`root_url`/`root_path` continuam resolvendo normalmente) sem depender do scaffold.

### Verificação

`bundle exec rspec` completo (135 exemplos) e os 3 specs que já travavam redirect pra `root_path`/`root_url` (sessions/2FA) continuam verdes sem alteração neles. Novo spec dedicado `spec/requests/root_spec.rb` trava o destino público (`GET /` redireciona pra `new_admin_session_path`) — confirmado vermelho trocando o destino de propósito pra uma URL diferente, verde depois de restaurado. `pnpm test`/`pnpm check`/`pnpm lint`, `bundle exec rubocop`, `bundle exec brakeman` e `vite build` confirmados limpos sem nenhuma referência remanescente ao scaffold.

## `namespace` com `as:` explícito prefixa "admin\_" *antes* do nome dado, quebrando o nome de helper esperado

- **Data:** 2026-11-07
- **Severidade:** alta
- **PR:** #39

### O que aconteceu

Trocando `resource :session, only: %i[new create destroy], path: "login"` por uma rota customizada (`get "login", to: "sessions#new", as: :new_session`) dentro do mesmo bloco `namespace :admin do`, o helper gerado saiu como `admin_new_session_path`, não `new_admin_session_path` como o `resource` original gerava — todo o código existente (controllers, concern de autenticação, specs) que já chamava `new_admin_session_path` quebraria.

### Causa raiz

Dentro de `namespace :admin`, o Rails prefixa `"admin_"` **na frente literal** de qualquer `as:` explícito dado a uma rota (`as: :new_session` vira `admin_new_session`). Isso é diferente de como o roteamento RESTful de `resource`/`resources` nomeia suas rotas internamente — ali, o prefixo `new_`/`edit_` é inserido *antes* do nome namespaced como um todo (`new_` + `admin_session` = `new_admin_session`), não depois dele. As duas convenções de nomenclatura não são intercambiáveis dentro do mesmo `namespace`.

### Como foi encontrado

Rodando `bin/rails routes -g admin` logo depois de trocar `resource :session` por rotas customizadas — o nome do helper apareceu como `admin_new_session`, não `new_admin_session`, antes mesmo de rodar a suíte de specs.

### Impacto

Se não detectado antes de commitar, quebraria em runtime qualquer chamada a `new_admin_session_path`/`new_admin_two_factor_authentication_path` espalhada pelo projeto (redirects do concern de autenticação, controllers, specs) com `NoMethodError: undefined method`.

### Correção

Rotas customizadas de login/2FA movidas pra um bloco `scope path: "admin", module: "admin_panel" do ... end` (sem `namespace`) — `scope` não prefixa nome nenhum sozinho, permitindo escrever o nome final exato via `as:` (`as: :new_admin_session`, `as: :admin_session`, etc.), idêntico ao que o `resource` original gerava. `resources :passwords`/`resource :two_factor` continuam dentro de `namespace :admin` normalmente, já que usam nomenclatura RESTful padrão, sem esse conflito.

### Verificação

`bin/rails routes -g admin` confirmando os nomes de helper exatos (`new_admin_session`, `admin_session`, `new_admin_two_factor_authentication`, `admin_two_factor_authentication`) antes de rodar a suíte; `bundle exec rspec` completo confirmando que nenhum call site existente quebrou. Spec dedicado em `spec/routing/admin_routes_spec.rb` trava tanto o nome do helper quanto a URL pública final (`new_admin_session_path` resolve pra `/admin/login`, não `/admin/login/new`) — confirmado revertendo pra `resource :session`/`resource :two_factor_authentication` de propósito e vendo 4 dos 6 exemplos falharem, antes de restaurar a correção.

## `usePage().props.flash` sempre retornava `undefined` — `flash` não é um prop compartilhado

- **Data:** 2026-11-07
- **Severidade:** alta
- **PR:** #39

### O que aconteceu

`AuthLayout` lia a mensagem de flash via `usePage().props.flash`, e a página inteira quebrava com `TypeError: Cannot read properties of undefined (reading 'notice')` ao carregar `/admin/login/new` direto (sem redirect anterior) no browser — tela em branco.

### Causa raiz

`flash` não é um prop compartilhado via `inertia_share` — é um campo próprio do objeto de página do Inertia, paralelo a `props`, não aninhado dentro dele (`{ component, props, flash, ... }`). O código assumia `usePage().props.flash`; o valor real está em `usePage().flash`. Confirmado inspecionando a resposta JSON real da requisição Inertia (`X-Inertia: true`) no browser: `props` nunca tem a chave `flash`, mesmo depois de um redirect com `alert:`/`notice:` — nesse caso `flash` aparece no nível raiz do payload.

### Como foi encontrado

Testando a página de login num browser real (não só os specs do Vitest, que mockavam `usePage()` com a estrutura errada e por isso nunca pegaram o problema) — a tela ficou em branco já no primeiro carregamento.

### Impacto

Qualquer página usando `AuthLayout` quebrava completamente ao carregar (tela em branco, erro no console) sempre que não houvesse flash pra mostrar — ou seja, na maioria dos acessos diretos (sem vir de um redirect de erro).

### Correção

`AuthLayout` passou a ler `usePage().flash` (não `usePage().props.flash`). `SharedProps` (`app/frontend/types/index.ts`) deixou de declarar `flash` (ele nunca pertenceu a `props`) — ficou vazio até existir um prop de verdade compartilhado via `inertia_share`. `FlashData`/`flashDataType` (que já tipava corretamente o campo `flash` de `usePage()`) permaneceram como estavam.

### Verificação

Reproduzido no browser (tela em branco com o bug, página renderizando normal depois da correção) e via teste automatizado: `AuthLayout.test.tsx` ganhou um caso específico mockando `usePage()` sem a chave `flash` (o cenário real que quebrava) — confirmado vermelho antes da correção, verde depois.

## Namespace `Admin::` colidia com o model `Admin`

- **Data:** 2026-11-04
- **Severidade:** média
- **PR:** #28

### O que aconteceu

Ao criar o primeiro controller do painel (`Admin::SessionsController`), definir `module Admin; class SessionsController; end; end` levantava `TypeError: Admin is not a module` — o Ruby não permite reabrir uma classe já existente (`class Admin < ApplicationRecord`, o model) como módulo de namespace.

### Causa raiz

`Admin` já existia como classe (o model), e Ruby trata `module`/`class` com o mesmo nome em escopos incompatíveis como erro de tipo — isso só aparece executando o código (carregando o arquivo do controller), não é detectável lendo a definição isoladamente.

### Como foi encontrado

Ao tentar criar o primeiro controller do painel administrativo sob o namespace `Admin::`, a aplicação falhava ao carregar com `TypeError: Admin is not a module`.

### Impacto

Bloqueava completamente a criação de qualquer controller/service sob o namespace `Admin::` enquanto o model `Admin` existisse — qualquer tentativa de seguir a convenção óbvia de nomenclatura (`Admin::SessionsController` pro painel do `Admin`) falhava.

### Correção

Controllers do painel passaram a usar o namespace Ruby `AdminPanel::` em vez de `Admin::`, mantendo a URL/route helper como `admin_session_path` etc. via `namespace :admin, module: "admin_panel"` em `routes.rb` — só a classe Ruby muda de nome, não a rota pública.

### Verificação

Confirmado que `AdminPanel::SessionsController` carrega e resolve normalmente, enquanto uma tentativa deliberada de usar `Admin::SessionsController` reproduz o `TypeError` original. Documentado em `CONTRIBUTING.md` como regra geral: nome de namespace de controller/service nunca pode colidir com o nome de um model já existente.

## `PanelLayout` não exibia nenhum flash de notice/alert

- **Data:** 2026-11-09
- **Severidade:** alta
- **PR:** #48

### O que aconteceu

Ao implementar o CRUD de "gerenciar admins", a primeira versão de `AdminsController#create`/`#update` usava `redirect_to ..., inertia: { errors: admin.errors }` (protocolo de erro por campo do Inertia Rails) nas falhas de validação, e o `PanelLayout` (layout de todas as páginas autenticadas do painel) nunca lia `usePage().flash` — só o `AuthLayout` (pré-autenticação) fazia isso. O resultado combinado: tanto o `notice` de sucesso quanto qualquer erro de validação do servidor ficavam completamente invisíveis em qualquer página dentro do `PanelLayout`.

### Causa raiz

Duas lacunas independentes se somando: (1) nenhum componente React do projeto consumia `usePage().props.errors` (o campo que `inertia: { errors: ... }` popula) nem chamava `setError` do React Hook Form com ele — o protocolo estava sendo usado no backend sem nenhum consumidor no frontend; (2) `PanelLayout` nunca foi cabeado pra renderizar `Banner` a partir de `usePage().flash`, diferente do `AuthLayout`, que já fazia isso desde a Fase 3.

### Como foi encontrado

Autorrevisão do próprio diff antes de abrir o PR: ao reler `AdminsController` por completo, ficou evidente que `inertia: { errors: ... }` não tinha nenhum consumidor no frontend. A ausência de flash no `PanelLayout` foi notada em seguida, ao verificar onde esse erro de fato apareceria pro usuário.

### Impacto

Um admin tentando criar outro admin com e-mail já cadastrado (ou atualizar um admin sem motivo de alteração) seria redirecionado de volta ao formulário sem nenhuma explicação visível — parecendo que a ação simplesmente não fez nada. O `notice` de sucesso ("Admin criado com sucesso") também nunca apareceria.

### Correção

`AdminsController#create`/`#update` passaram a usar `redirect_to ..., alert: admin.errors.full_messages.to_sentence` (mensagem localizada via `rails-i18n`/`activerecord.attributes`, mesmo padrão de `PasswordsController#update`). `PanelLayout` passou a renderizar `Banner` a partir de `usePage().flash` (notice/alert), reaproveitando o componente já existente desde o `AuthLayout` — nenhum componente novo foi criado.

### Verificação

`spec/requests/admin/admins_spec.rb` passou a verificar o conteúdo de `flash[:alert]` nos dois cenários de falha (e-mail duplicado, motivo de alteração em branco), não só o redirect. `PanelLayout.test.tsx` ganhou dois casos novos (flash de notice e de alert), confirmados vermelhos removendo a renderização do `Banner` antes de restaurar a correção.

## `Select` (Radix) avisava "changing from uncontrolled to controlled" por falta de `defaultValues`

- **Data:** 2026-11-09
- **Severidade:** baixa
- **PR:** #48

### O que aconteceu

Ao integrar o `Select` do Radix com React Hook Form no formulário de criação de admin (`useAdminsNewForm`), o console emitia o aviso do React "A component is changing an uncontrolled input to be controlled" ao escolher um papel.

### Causa raiz

`useForm()` não tinha `defaultValues`, então `role_id` começava como `undefined` — `Select.Root value={undefined}` inicializa "uncontrolled" e passa a "controlled" assim que `onValueChange` seta um valor de fato, no primeiro papel escolhido.

### Como foi encontrado

Aviso real do React apareceu no stderr ao rodar `New.test.tsx`.

### Impacto

Nenhum efeito funcional observado neste caso específico, mas é sinal real de um componente controlado que pode perder sincronização de estado em cenários mais complexos — ignorar o aviso generalizaria mal pra qualquer formulário futuro com `Select`.

### Correção

`useAdminsNewForm` passou a declarar `defaultValues` com string vazia pra todo campo (incluindo `role_id`), garantindo que o `Select` já nasce "controlled". Regra geral documentada em `docs/contributing/frontend-conventions.md`.

### Verificação

Aviso desapareceu do stderr do teste depois da correção; reproduzido de novo removendo `defaultValues` de propósito antes de restaurar.

## `request.get?` sozinho trata requisição HEAD como mutação

- **Data:** 2026-11-09
- **Severidade:** baixa
- **PR:** #51

### O que aconteceu

O concern `AdminPanel::RequireTwoFactor` (bloqueia mutação de admin sem 2FA ativo) usava só `request.get?` pra liberar visualização — `bundle exec brakeman` passou a sinalizar `VerbConfusion`: "`HEAD` is routed like `GET` but `request.get?` will return `false`".

### Causa raiz

Rails roteia `HEAD` pra qualquer rota `GET` automaticamente (mesmo handler, sem corpo na resposta), mas `request.get?` checa literalmente o método HTTP `GET` — uma requisição `HEAD` real passa pelo mesmo controller/action de uma página de visualização, mas `request.get?` retorna `false` pra ela.

### Como foi encontrado

`bundle exec brakeman` sinalizando `VerbConfusion` logo depois de escrever o concern, antes de qualquer teste manual com `HEAD`.

### Impacto

Uma requisição `HEAD` numa página de visualização qualquer (ex. o dashboard) seria tratada como mutação e bloqueada pro admin sem 2FA ativo — inofensivo na prática (navegador comum nunca manda `HEAD` pra uma página), mas incorreto e exatamente o tipo de inconsistência que detecção automatizada existe pra pegar antes de virar bug real em produção.

### Correção

`request.get? || request.head?` na guarda do concern.

### Verificação

`bundle exec brakeman` limpo (0 warnings) depois da correção; teste novo em `spec/requests/admin/require_two_factor_spec.rb` fazendo `head root_path` e confirmando `200 OK`.

## Remoção do scaffold padrão (PR #41) não incluiu os assets estáticos, só código/rota/página

- **Data:** 2026-11-09
- **Severidade:** baixa
- **PR:** #57

### O que aconteceu

A remoção do scaffold padrão do Inertia Rails (PR #41, entrada acima) removeu o controller, a página React e as rotas da página de exemplo, mas deixou passar quatro arquivos estáticos que só existiam pra essa mesma página: `app/frontend/assets/{react,rails,vite_ruby,inertia}.svg` (os logos exibidos na página de exemplo padrão do scaffold).

### Causa raiz

A verificação feita na PR #41 (`grep` por `root_path`/`root_url` e pelas referências ao controller/página) nunca checou especificamente se havia *asset estático* (imagem/SVG) só usado por aquela página — só código (`.rb`/`.tsx`) e rota.

### Como foi encontrado

Revisão deliberada comparando `app/assets/` (pipeline padrão do Rails/Sprockets, só um `.keep` vazio, sem relação com o scaffold) contra `app/frontend/assets/` (pasta de asset estático do Vite) — os dois existem por motivos diferentes e genuínos (dois pipelines de asset coexistindo num setup Rails + Vite, não duplicação), mas o conteúdo de `app/frontend/assets/` era só os 4 SVGs do scaffold já removido, confirmado via `grep` que nenhum arquivo do projeto referencia qualquer um dos quatro.

### Impacto

Baixo: nenhum comportamento quebrado (os arquivos nunca foram servidos nem importados por nada depois da remoção do scaffold), só código morto ocupando espaço no repositório desde a criação do projeto.

### Correção

Removidos os quatro arquivos (`app/frontend/assets/react.svg`, `rails.svg`, `vite_ruby.svg`, `inertia.svg`) — pasta `app/frontend/assets/` fica vazia (sem `.keep`, já que não há nenhum asset estático real ainda; recriar quando houver um).

### Verificação

`grep` confirmando zero referência a qualquer um dos quatro arquivos em `app/`/`config/` antes da remoção. `pnpm test`/`pnpm lint`/`pnpm check`/`pnpm format:check` limpos depois, sem nenhuma referência quebrada.

## Comentário ERB com tag de saída aninhada vazava texto cru pro HTML, quebrando o script de tema

- **Data:** 2026-11-10
- **Severidade:** alta
- **PR:** #62

### O que aconteceu

Um teste manual no browser (Playwright), feito numa sessão de desenvolvimento normal sem relação direta com nenhuma mudança recente, abriu o console e encontrou um erro de sintaxe JavaScript (`Unexpected identifier 'não'`) em toda página do admin. O snapshot de acessibilidade da página mostrava um bloco de texto em português solto no topo do `<body>`, visível inclusive pro usuário.

### Causa raiz

O comentário ERB (`<%# ... %>`) que documenta o `<script>` inline de tema, em `app/views/layouts/application.html.erb`, citava `<html lang="<%= I18n.locale %>">` como exemplo dentro do próprio texto do comentário. O parser do ERB fecha um comentário no primeiro `%>` que encontrar — inclusive o de uma tag `<%= ... %>` aninhada dentro do comentário — então tudo depois desse `%>` interno (o resto da prosa do comentário, incluindo a palavra `<script>` solta) virava HTML de saída normal. O navegador interpretava essa palavra solta como abertura real de uma tag `<script>`, cujo conteúdo (o resto do comentário em português) se fundia com o `<script>` de tema legítimo logo abaixo, formando um único bloco JavaScript inválido.

### Como foi encontrado

Teste manual no browser via Playwright MCP, abrindo a tela de login — nenhum spec de request pegaria isso, porque `response.body` é comparado como string/regex, nunca interpretado como DOM/JS por um motor de navegador real.

### Impacto

O `<script>` inline de tema (aplica a classe `.dark` antes do primeiro paint, pra evitar flash de tema errado — `docs/adr/0020`) nunca executava, silenciosamente, em toda página do projeto desde a introdução do `<html lang>` (PR #56) — sem nenhum erro do lado do servidor que indicasse o problema. Também expunha prosa interna de comentário (nomes de arquivo, referência a ADR) como texto visível na página renderizada.

### Correção

Reescrito o comentário em `app/views/layouts/application.html.erb` sem nenhuma tag ERB de saída dentro do texto. Gotcha generalizável documentado em `CONTRIBUTING.md` — nunca escrever `<%= ... %>` dentro de um comentário `<%# ... %>`, em nenhum `.erb` do projeto.

### Verificação

Teste de regressão novo em `spec/requests/admin/layout_spec.rb`, confirmado vermelho→verde restaurando o comentário quebrado de propósito. Confirmado também manualmente no browser: console sem erros, `<script>` de tema renderiza intacto.

## Tooltip do botão de recolher/expandir a sidebar ficava preso na tela, ou reabria sozinho num flash

- **Data:** 2026-11-22
- **Severidade:** média
- **PR:** #71

### O que aconteceu

Dois sintomas distintos, causados pela mesma área de código, encontrados em sequência: (1) recolher a sidebar e depois expandi-la de volta (ou vice-versa) com o mouse ainda sobre o botão de alternar podia deixar o tooltip do botão ("Recolher menu"/"Expandir menu") visualmente preso na tela, sobreposto ao conteúdo, em vez de fechar como ao mover o mouse pra fora normalmente; (2) depois de corrigido (1), passou a aparecer um flash rápido (bem menos de 1 segundo) do mesmo tooltip reabrindo sozinho, sem nenhum hover novo, exatamente no instante de expandir a sidebar com o mouse já sobre o botão.

### Causa raiz

Causa raiz do sintoma (1): `Sidebar` (botão de colapso) e `SidebarItem` (link de navegação recolhido) alternavam, via ternário de tipo, entre embrulhar o trigger (botão/link) num `Tooltip` — só quando `collapsed` era `true` — e renderizá-lo puro, sem nenhum wrapper, quando `collapsed` era `false`:

```tsx
{collapsed ? (
  <Tooltip content={toggleLabel} side="right">
    {toggle}
  </Tooltip>
) : (
  toggle
)}
```

Como `Tooltip` (que renderiza `RadixTooltip.Root`) e o botão puro são tipos de elemento diferentes na mesma posição da árvore, o React desmonta o subtree inteiro e monta um subtree novo a cada troca de `collapsed` — o botão nunca é só atualizado, ele é destruído e recriado. Se o ponteiro do mouse estava sobre o botão no instante do clique (o cenário normal: hover abre o tooltip, clique alterna o estado), o `Root` do Radix é desmontado enquanto o tooltip ainda está aberto. Esse unmount abrupto não passa pelo fechamento controlado do Radix (que normalmente remove o `Portal`/`Content` de forma coordenada) — o conteúdo renderizado em `document.body` via `Portal` fica para trás, órfão, sem o elemento que o controlava.

Causa raiz do sintoma (2), que só apareceu depois de corrigir (1): a correção de (1) manteve o `Root`/`Trigger` do Radix sempre montados, variando apenas se o `Content` é renderizado (`content` truthy ou não). Só que o rastreamento de hover do `Root` do Radix roda independentemente de o `Content` estar montado — um hover que começa enquanto `content` é vazio (ex. botão já mostrando o rótulo como texto normal, sem tooltip) ainda dispara `onOpenChange(true)` internamente depois do `delayDuration`, mesmo sem nada pra abrir. Com `open` não controlado (deixado pro Radix gerenciar), esse "quero abrir" ficava latente; assim que `content` passava a ter valor de novo (ex. o clique que recolhe a sidebar, trocando o botão de volta pra ícone+tooltip), o tooltip pipocava já aberto nesse instante, sem esperar um hover de verdade — e sumia pouco depois porque o cursor normalmente não estava mais sobre o gatilho menor/realocado.

### Como foi encontrado

Sintoma (1): reportado pelo mantenedor com captura de tela, usando o painel normalmente no navegador. Reproduzido de forma determinística automatizando um navegador real (Chrome DevTools, via MCP): logado como admin de teste, com o menu lateral recolhido e o cursor posicionado sobre o botão de alternar (disparando o tooltip via hover real), um clique no botão confirmou visualmente o tooltip preso na tela. Tentativas de reproduzir o mesmo sintoma em teste automatizado (jsdom/Testing Library, com `user.hover` + `user.click`) não reproduziram o problema de forma confiável — o timing de abertura/fechamento do Radix em jsdom não corresponde ao de um navegador real o suficiente pra expor a janela de corrida. A causa raiz foi confirmada por uma via mais direta e determinística: verificar que o nó DOM do botão muda de identidade (referência de objeto diferente) entre as duas trocas de `collapsed` — prova de que o elemento estava sendo desmontado e remontado, independente de qualquer timing de mouse.

Sintoma (2): reportado pelo mantenedor logo depois de aplicar a correção de (1), também por observação direta no navegador. Diferente de (1), esse sintoma foi reproduzido com sucesso em jsdom/Testing Library: bastou renderizar `Tooltip` com `content={null}`, simular hover real (`user.hover`) e esperar o `delayDuration` passar, depois trocar (`rerender`) pra `content="Dica"` — o tooltip aparecia sem nenhum hover novo, confirmando a causa raiz sem precisar de automação de navegador.

### Impacto

Visual apenas (nenhum dado ou permissão envolvidos). Sintoma (1): o tooltip preso cobria parte do conteúdo abaixo dele até a próxima interação que fizesse o React re-renderizar aquele ponto da árvore, exigindo recarregar a página ou interagir de novo com o botão pra "limpar" o estado. Sintoma (2): flash rápido e incômodo visualmente, mas sem persistir na tela.

### Correção

Para (1): `Tooltip` (`components/shared/tooltip/`) passou a embrulhar o trigger incondicionalmente; só o `Content` (dentro do `Portal`) é renderizado condicionalmente, conforme o `content` recebido seja truthy. `Sidebar` e `SidebarItem` foram ajustados para sempre passar o botão/link pelo mesmo `Tooltip`, variando apenas o `content` (`collapsed ? rótulo : null`) em vez de alternar a presença do wrapper. Gotcha generalizável documentado em `docs/contributing/frontend-conventions.md`: nenhum elemento controlado por um primitivo Radix de abrir/fechar deve alternar entre "com wrapper"/"sem wrapper" via ternário de tipo.

Para (2): `open` do `RadixTooltip.Root` passou a ser totalmente controlado por `Tooltip` (`useState` próprio), e todo pedido de abrir (`onOpenChange(true)`) vindo do Radix só é aceito quando há `content` disponível (`hasContent`) — fechar (`onOpenChange(false)`) continua sempre aceito. Isso elimina o "quero abrir" latente que o Radix guardava durante o hover sem conteúdo, impedindo que ele resurja quando `content` volta a ter valor.

### Verificação

Para (1): teste de regressão novo em `Sidebar.test.tsx` verifica que o nó do botão não muda de identidade (`toBe`, igualdade de referência) entre `collapsed=true` e `collapsed=false`. Confirmado vermelho restaurando a implementação anterior (o nó mudava) e verde com a correção aplicada. O sintoma visual em si foi reproduzido e confirmado corrigido manualmente no Chrome (automação de navegador via MCP), antes e depois da correção, já que não é capturável de forma confiável em jsdom.

Para (2): teste de regressão novo em `Tooltip.test.tsx` (hover real com `content={null}`, espera o delay, troca pra `content` preenchido, confirma que nenhum tooltip aparece sem hover novo) — confirmado vermelho com uma primeira tentativa de correção insuficiente (`useEffect` resetando `open` só na transição `hasContent: true → false`, que não cobre o caso em que `hasContent` já nasce `false`) e verde com a correção final (filtrar `onOpenChange` por `hasContent`). Também confirmado manualmente no Chrome via gravação quadro a quadro (`requestAnimationFrame`) de um clique real: o tooltip fecha uma vez e nunca reaparece durante toda a transição de largura da sidebar.

## Nav da sidebar desenhava uma barra de rolagem horizontal nativa por um instante ao expandir o menu

- **Data:** 2026-11-22
- **Severidade:** baixa
- **PR:** #71

### O que aconteceu

Ao expandir a sidebar recolhida (com o mouse em qualquer posição, sem relação com o tooltip do botão de alternar), aparecia por uma fração de segundo uma barra de rolagem horizontal nativa do navegador dentro do menu, bem acima do botão de recolher/expandir — sem nenhuma barra equivalente ao recolher.

### Causa raiz

O rótulo de texto de cada item de navegação (`SidebarNav`) volta a ficar visível no mesmo render em que `collapsed` passa a `false` — não há nenhuma animação própria nesse texto. A largura do `<aside>`/`<nav>`, por outro lado, anima via CSS (`transition-[width] duration-200`) ao longo de ~170ms. Durante essa janela, o conteúdo do `<nav>` (`scrollWidth`, já contando o rótulo inteiro) ficava mais largo que o próprio `<nav>` (`clientWidth`, ainda seguindo a largura intermediária da animação) — confirmado instrumentando o navegador real: por alguns frames, `scrollWidth` chegava a 155px enquanto `clientWidth` ainda estava entre 72px e 115px.

Isso por si só causaria overflow, mas não deveria desenhar scrollbar nenhuma no eixo X, já que `SidebarNav` só define `overflow-y-auto`, sem tocar em `overflow-x` (que fica no valor inicial `visible`). O problema é que a especificação de overflow do CSS não permite a combinação "um eixo `auto`/`scroll`, outro `visible`" — quando isso acontece, o navegador força o eixo `visible` a se comportar como `auto` também, pra não deixar o conteúdo escapar sem controle da caixa. Confirmado com `getComputedStyle(nav).overflowX` retornando `"auto"` mesmo sem nenhuma classe Tailwind pra isso. Esse `auto` "fantasma" é o que fazia o navegador desenhar a barra de rolagem horizontal nativa durante a janela de overflow momentâneo.

### Como foi encontrado

Reportado pelo mantenedor, inicialmente confundido com o tooltip (mesma região da tela, mesmo gatilho — expandir o menu). Como o sintoma não reproduzia em nenhuma tentativa de automação de navegador baseada em tooltip/DOM de alto nível, foi necessário instrumentar a página ao vivo via `evaluate_script` (Chrome DevTools MCP): um laço de amostragem a cada `requestAnimationFrame`, registrando `nav.scrollWidth`/`nav.clientWidth` durante um clique real no botão de expandir. Isso capturou objetivamente a janela de overflow (~50ms, 3-4 frames) e o `overflow-x` computado como `"auto"`, confirmando a causa raiz sem depender de interpretação visual de screenshot/vídeo.

### Impacto

Visual apenas, cosmético: nenhum dado, navegação ou permissão envolvidos — só uma barra de rolagem nativa aparecendo e desaparecendo rápido demais pra interagir com ela, mas perceptível o suficiente pra ser notada pelo mantenedor em uso normal do painel.

### Correção

`SidebarNav` passou a declarar `overflow-x-hidden` explicitamente (além do `overflow-y-auto` já existente), fixando o eixo X como sempre oculto — nunca mais computa como `auto`, então nenhuma barra de rolagem horizontal é desenhada, mesmo durante a janela de overflow momentâneo da transição (o conteúdo é só cortado, de forma imperceptível, já que a largura alcança o conteúdo antes dos ~200ms da transição terminarem). Gotcha generalizável documentado em `docs/contributing/frontend-conventions.md`: sempre declarar `overflow-x`/`overflow-y` juntos ao usar qualquer um dos dois, nunca confiar no valor inicial (`visible`) do outro eixo.

### Verificação

Teste de regressão novo em `Sidebar.test.tsx` (`describe("SidebarNav")`) verifica que o `<nav>` tem a classe `overflow-x-hidden` — confirmado vermelho antes da correção (classe ausente) e verde depois. jsdom não calcula layout real (`scrollWidth`/`clientWidth` sempre zero), então o teste automatizado trava a causa raiz (a classe que fixa o eixo) em vez do sintoma visual em si; o sintoma e sua ausência após a correção foram confirmados com dados reais de navegador (instrumentação por `requestAnimationFrame` descrita acima).

## `Avatar` com `delayMs` fixo fazia as iniciais demorarem pra aparecer sem foto

- **Data:** 2026-11-22
- **Severidade:** baixa
- **PR:** #68

### O que aconteceu

`Avatar` (Radix Avatar, usado no menu da conta e em listas de admin) aplicava `delayMs={300}` fixo no `Avatar.Fallback`, mesmo quando não havia nenhuma foto (`src`) pra carregar — as iniciais do nome, que deveriam aparecer de imediato, só apareciam depois de ~300ms.

### Causa raiz

`delayMs` no Radix Avatar existe pra evitar um flash do fallback durante o breve instante em que uma imagem real ainda está carregando — faz sentido só quando existe `src`. Aplicado incondicionalmente, o mesmo atraso passa a valer também no caso sem foto nenhuma, onde não há imagem carregando e portanto nenhum flash a evitar — só um atraso artificial sem propósito.

### Como foi encontrado

Durante a implementação do componente, verificado que as iniciais não apareciam de imediato ao renderizar `Avatar` sem `src`.

### Impacto

Em qualquer lista ou menu usando `Avatar` sem foto configurada (a maioria dos admins, que não têm avatar customizado), as iniciais do nome ficavam ausentes por ~300ms a cada render — perceptível como um "pisca" na interface, sem nenhum benefício de UX em troca.

### Correção

`delayMs` passou a ser condicional: `delayMs={src ? 300 : undefined}` — o atraso só se aplica quando há uma foto de fato carregando; sem `src`, o fallback (iniciais) renderiza de imediato.

### Verificação

Testes de `Avatar.test.tsx` ("mostra as iniciais quando não há foto" e "gera as iniciais a partir de um e-mail") confirmados vermelhos aplicando `delayMs={300}` incondicional de propósito (iniciais não apareciam no primeiro render), verdes depois da correção condicional.

## Linha divisória do drawer mobile parava antes do botão de fechar

- **Data:** 2026-11-22
- **Severidade:** baixa
- **PR:** #69

### O que aconteceu

No drawer de navegação mobile (`MobileNav`), a linha divisória sob o cabeçalho (marca da loja + botão de fechar) só cobria a largura da marca — parava antes do botão de fechar, em vez de atravessar o cabeçalho inteiro.

### Causa raiz

`SidebarBrand` tem uma variante `bordered` (usada por padrão na sidebar normal) que desenha a própria linha divisória na raiz do componente. No `MobileNav`, a marca é envolvida por um `<div className="flex-1">` ao lado do botão de fechar — a borda desenhada na raiz do `SidebarBrand` ficava restrita à largura desse wrapper (só a marca), nunca alcançando o botão ao lado.

### Como foi encontrado

Verificado visualmente durante a implementação do shell do painel (PR #69), comparando o drawer mobile com o comportamento esperado da sidebar normal.

### Impacto

Visual apenas: o cabeçalho do drawer mobile ficava com uma linha divisória incompleta, cortada no meio em vez de atravessar até a borda, perceptível em qualquer abertura do menu no mobile.

### Correção

O próprio `<div className="flex items-center border-b border-line">` que envolve a marca e o botão de fechar passou a desenhar a linha divisória; `SidebarBrand`, dentro dele, passou a receber `bordered={false}` — sem isso, a borda ficaria duplicada (uma vez no wrapper, cobrindo tudo, e de novo só sob a marca).

### Verificação

Teste novo em `MobileNav.test.tsx` ("desenha a linha divisória uma única vez, sob o cabeçalho inteiro") verifica que existe exatamente um elemento com as classes `border-b border-line` no drawer aberto, e que ele contém o botão de fechar — confirmado vermelho restaurando `bordered` (sem `={false}`) de propósito (a asserção de quantidade falhava, 2 elementos com a classe em vez de 1), verde com a correção restaurada.

## Nome/sobrenome do admin logado nunca chegavam ao menu da conta nem ao avatar

- **Data:** 2026-11-24
- **Severidade:** média
- **PR:** #80

### O que aconteceu

A PR que adicionou `first_name`/`last_name` ao `Admin` (#79) atualizou a listagem/formulários de Admins, mas não `AdminPanel::BaseController#current_admin_json` — a identidade do admin logado, compartilhada em toda página pro menu da conta (`UserMenu`) e pro avatar do topo. O menu continuava mostrando só e-mail e papel, e o `Avatar` continuava gerando as iniciais a partir do e-mail, nunca do nome de verdade.

### Causa raiz

`current_admin_json` (identidade do admin logado) e `admin_json` (serialização de um admin na tela de Admins) são dois pontos de serialização separados e nunca foram tratados como a mesma mudança — a PR #79 atualizou só o segundo.

### Como foi encontrado

Reportado pelo mantenedor ao abrir o menu da conta no navegador: o nome não aparecia em lugar nenhum, e o avatar mostrava iniciais derivadas do e-mail em vez do nome real.

### Impacto

Admin logado não via o próprio nome em lugar nenhum da interface, e o avatar não refletia a identidade real.

### Correção

`current_admin_json` passou a incluir `first_name`/`last_name`; `SharedProps`, `PanelLayout` e `UserMenu` (nova prop `name`, usada também no `Avatar`) atualizados.

### Verificação

`spec/requests/admin/dashboards_spec.rb` e os testes de `UserMenu` confirmados vermelhos removendo os campos novos de `current_admin_json` e do componente de propósito, verdes com a correção restaurada.

## Ordenação por nome (duas colunas) só aplicava a direção na segunda coluna

- **Data:** 2026-11-24
- **Severidade:** média
- **PR:** #81

### O que aconteceu

`Admins::Search`/`Roles::Search` (query objects de busca/ordenação/paginação da Fase B) mapeiam a chave de ordenação "name" pra duas colunas (`first_name`, `last_name`), já que nome completo é composto. Pedir ordenação descendente devolvia a lista praticamente na mesma ordem ascendente — só a segunda coluna (`last_name`) de fato invertia.

### Causa raiz

A direção era concatenada no fim da expressão SQL inteira (`"admins.first_name, admins.last_name DESC"`), e `ORDER BY col1, col2 DESC` em SQL aplica a direção só à última coluna listada — `col1` continua implicitamente `ASC`. Com a maioria dos nomes de teste começando com letras diferentes, `first_name` (sempre ascendente) dominava o resultado, mascarando que `last_name` de fato invertia.

### Como foi encontrado

Teste novo (`spec/services/admins/search_spec.rb`, "inverte a direção quando pedido") falhou ao escrever a spec, antes de qualquer tentativa de correção — a ordem esperada (`Bruno, Ana`) não batia com a devolvida (`Ana, Bruno`).

### Impacto

Clicar pra ordenar por nome em ordem decrescente, na tela de Admins (Fase B), não invertia a lista de forma confiável — o usuário via uma ordem quase idêntica à ascendente, parecendo que o clique não tinha feito efeito nenhum.

### Correção

A direção passou a ser aplicada a cada coluna da ordenação, não à expressão inteira: `SORT_COLUMNS` guarda um array de nomes de coluna, e a cláusula `ORDER BY` é montada concatenando `"coluna direção"` pra cada uma (`"admins.first_name DESC, admins.last_name DESC"`).

### Verificação

`spec/services/admins/search_spec.rb` ("inverte a direção quando pedido") confirmado vermelho antes da correção (ordem errada), verde depois.

## Drawer de detalhe (DataTable, mobile) repetia a primeira coluna como título e na lista

- **Data:** 2026-11-24
- **Severidade:** baixa
- **PR:** #81

### O que aconteceu

O Drawer de detalhe de linha (`DataTable`, mobile) usa a primeira coluna declarada como título do painel (ex. nome + e-mail do admin) — mas também listava todas as colunas, incluindo essa mesma primeira, na lista de rótulo/valor logo abaixo, mostrando a mesma informação duas vezes.

### Como foi encontrado

Reportado pelo mantenedor testando o Drawer no navegador.

### Impacto

Visual apenas: o painel de detalhe parecia ter um erro de duplicação de dado, por mostrar nome e e-mail duas vezes seguidas, confundindo a leitura do restante das informações.

### Correção

A lista de rótulo/valor do Drawer passou a excluir a coluna que já é o título (`columns.filter((column) => column.key !== primaryColumn.key)`), mostrando só as colunas restantes.

### Verificação

Teste novo em `DataTable.test.tsx` ("não repete a 1ª coluna... na lista de detalhe do Drawer") confirma que o rótulo da primeira coluna não aparece na lista quando o Drawer está aberto.

## Cartão mobile da DataTable aninhava `<div>` dentro de `<p>` (HTML inválido)

- **Data:** 2026-11-24
- **Severidade:** baixa
- **PR:** #81

### O que aconteceu

O cartão de cada linha, no layout mobile da `DataTable`, envolvia o conteúdo renderizado da 1ª/2ª coluna (`column.render(row)`) num `<p>` — mas `render()` pode devolver qualquer `ReactNode`, incluindo elementos de bloco (ex. um `<div>` com `Avatar` + texto, ou um grupo de `Badge` de permissão). `<div>` dentro de `<p>` é HTML inválido; o navegador fecha o `<p>` no primeiro elemento de bloco encontrado, quebrando a estrutura esperada pelo CSS (`truncate`, layout flex do cartão).

### Como foi encontrado

Notado ao montar a coluna de permissões da tela de Papéis (chips de `Badge` dentro de um `<div className="flex flex-wrap">`), antes de qualquer teste manual no navegador — a mesma coluna já usada pra Admins (`Avatar` + nome) tinha o problema, só não percebido antes por `Avatar` ser visualmente inline o bastante pra não quebrar perceptivelmente o layout.

### Impacto

Estrutura de DOM diferente da esperada pelo CSS em qualquer coluna cuja `render()` devolvesse um elemento de bloco — risco real de layout quebrado silenciosamente (sem erro, só HTML reestruturado pelo parser do navegador).

### Correção

Os dois wrappers (`primaryColumn`/`secondaryColumn`, cartão mobile) passaram de `<p>` pra `<div>` — conteúdo de bloco aninha sem violar a especificação HTML, mesmo efeito visual (`truncate` funciona igual num `<div>`).

### Verificação

Teste novo e específico pra esse bug (revisão de 2026-11-25 encontrou que a verificação original só reexecutava a suíte existente, que não tinha nenhuma asserção de estrutura de nó — não cobria a regressão de fato): coluna de teste cujo `render()` devolve um `<div>` aninhado, confirmando via `parentElement?.tagName` que o wrapper do cartão mobile nunca é `<p>`. Confirmado vermelho trocando a tag de volta pra `<p>`, verde restaurando o `<div>`.

## Convenção afirmava que `PanelLayout`/`AuthLayout` persistem entre navegações, mas eles remontam a cada página

- **Data:** 2026-11-29
- **Severidade:** média
- **PR:** #107

### O que aconteceu

`docs/contributing/frontend-conventions.md` afirmava que `PanelLayout`/`AuthLayout` "persistem entre navegações do Inertia (não remontam a cada página)". O hook de foco pós-navegação (`useFocusOnPageChange`), escrito sobre essa premissa, guardava o último componente de página num `useRef` do layout e escutava `router.on("navigate")`: passou em todos os testes de unidade, mas no app real o foco continuava caindo no `body` depois de navegar — nunca ia ao `<main>`.

### Causa raiz

Cada página renderiza o próprio `<PanelLayout>` (não há layout persistente via `Page.layout`). Trocar o componente de página faz o React desmontar a árvore inteira, layout incluído, e montar uma nova: a instância nova do hook já nascia com o componente novo no `useRef` e ignorava o evento, e a instância antiga, que veria a diferença, já tinha sido desmontada. A convenção descrevia um comportamento que o código nunca teve.

### Como foi encontrado

Validando no navegador real (Capybara + Chromium) o foco depois de clicar num item da sidebar, durante a sub-etapa de teclado e foco da Fase F. Confirmado marcando os nós do DOM de `<aside>`/`<main>` antes de navegar: depois, os dois eram nós novos.

### Impacto

Sem a correção, o recurso de acessibilidade seria entregue sem funcionar, com testes verdes. A convenção errada também já tinha gerado lógica desnecessária no layout (ex. reset explícito do aviso de 2FA a cada troca de página, que o remount já faz sozinho) e pode ter induzido outras decisões baseadas em estado "que sobrevive" à navegação.

### Correção

`useFocusOnPageChange` guarda o último componente visto em estado de módulo (sobrevive à remontagem) e, ao montar com um componente diferente, foca o `<main>` — sem depender de evento do router. A convenção foi corrigida em `frontend-conventions.md`, e a lição de teste registrada em `testing.md`.

### Verificação

`spec/system/admin_keyboard_navigation_spec.rb` (Chromium real) cobre troca de página, voltar no histórico, link de pular e a busca mantendo o foco. Com a versão antiga do hook de volta, 2 dos 4 exemplos falham (troca de página e histórico); com a correção, os 4 passam.

## E-mail longo no feed de atividade estourava a largura do Painel no celular

- **Data:** 2026-11-29
- **Severidade:** média
- **PR:** #115

### O que aconteceu

No feed de "Atividade recente" do Painel, a descrição de um evento com um e-mail longo e sem espaço (ex. `funcionario.com.email.longo@empresa.com.br alterou as configurações da loja`) não quebrava linha: o texto vazava pra fora do cartão e deixava a página inteira com 403px de largura numa tela de 320px, com rolagem horizontal.

### Causa raiz

O contêiner do texto tinha `min-w-0` (pode encolher dentro do flex), mas o parágrafo usava a quebra de linha padrão, que só quebra em espaço. Uma palavra sem espaço maior que a largura disponível — e-mail, URL — não tinha onde quebrar e transbordava.

### Como foi encontrado

Levantamento de responsividade da Fase F: todas as telas do painel em 6 larguras (320 a 1920px) e 2 temas, com dados longos de propósito (nomes, e-mails e papéis compridos), medindo `scrollWidth > clientWidth` em cada combinação. O Painel a 320 e 375px foi a única ocorrência. Com os dados curtos da conta de desenvolvimento, nunca aparecia.

### Impacto

Visual, só no celular, e só com dado real longo: rolagem horizontal na página inteira do Painel e texto cortado fora do cartão — a primeira tela depois do login.

### Correção

O parágrafo da descrição ganhou `wrap-anywhere` (`overflow-wrap: anywhere`), que permite quebrar no meio de uma palavra longa e entra no cálculo de largura mínima do item flex. Convenção registrada em `docs/contributing/frontend-conventions.md`.

### Verificação

`spec/system/admin_responsive_layout_spec.rb` percorre 10 telas a 320px com dados longos e falha se alguma tiver rolagem horizontal — vermelho com o código antigo, verde com a correção. O levantamento completo depois da correção: 0 ocorrências em 78 combinações de tela e largura.

## Busca da DataTable fazia uma requisição e empilhava uma entrada de histórico por tecla

- **Data:** 2026-11-29
- **Severidade:** média
- **PR:** #116

### O que aconteceu

Na busca das listas de Admins, Papéis e Auditoria, cada tecla digitada disparava uma requisição ao servidor e criava uma entrada nova no histórico do navegador. Digitar "maria" gerava 5 requisições e 5 entradas; o "voltar" desfazia a busca letra por letra (`?search=mari`, `?search=mar`, ...) em vez de sair dela.

### Causa raiz

`useDataTable#changeSearch` chamava `router.reload` direto a cada mudança do campo, sem nenhum intervalo de espera, e com o comportamento padrão de visita do Inertia, que empilha uma entrada de histórico por visita.

### Como foi encontrado

Testando foco e histórico no navegador real durante a Fase F (o "voltar" depois de uma busca não saía da página), e confirmado no levantamento de responsividade lendo o `useDataTable`.

### Impacto

Uma requisição ao servidor por tecla nas três listas do painel (carga desnecessária, e respostas fora de ordem possíveis em conexão lenta), e o botão "voltar" do navegador praticamente inútil depois de qualquer busca.

### Correção

`useDataTable` espera 300ms sem digitação antes de buscar (`SEARCH_DEBOUNCE_MS`) — o campo continua atualizando na hora — e a requisição de busca usa `replace: true` (opção de visita do Inertia v3), substituindo a entrada atual do histórico. Ordenação, página e filtros continuam empilhando. Qualquer recarga cancela uma busca ainda pendente, pra uma troca de página logo depois de digitar não ser desfeita pela busca atrasada; desmontar também cancela.

### Verificação

Testes de unidade com relógio simulado (uma requisição com o texto final; `replace` só na busca; troca de página com busca pendente; desmontar), vermelhos com o código antigo. No navegador real, digitando "maria" na lista de Admins: antes, 5 requisições e 5 entradas no histórico, e o "voltar" ia pra `?search=mari`; depois, 1 requisição, 0 entradas novas, e o "voltar" sai da busca.

## Barra de rolagem temática só valia em quatro contêineres e tinha regras mortas no Chromium

- **Data:** 2026-11-30
- **Severidade:** baixa
- **PR:** #128

### O que aconteceu

A página e a maioria das áreas roláveis do painel mostravam a barra de rolagem padrão do sistema operacional, clara e grossa no tema escuro. Só o popover, o campo de hora e a seleção múltipla tinham a barra temática, e nem nesses ela tinha o desenho previsto: a espessura e o formato do `::-webkit-scrollbar` não apareciam.

### Causa raiz

O utilitário `themed-scrollbar` (em `tokens.css`) declarava `scrollbar-width` e `scrollbar-color` junto com `::-webkit-scrollbar` no mesmo elemento. No Chromium atual (a partir da versão 121), declarar `scrollbar-width` ou `scrollbar-color` desliga o estilo `::-webkit-scrollbar`, então metade das regras era morta. Além disso, o utilitário era uma classe opcional: cada contêiner com `overflow` precisava lembrar de usá-la, e a página (o `html`) nunca usou.

### Como foi encontrado

Na revisão visual do protótipo do redesenho, medindo a largura da barra no navegador: com só `::-webkit-scrollbar { width: 12px }` a barra tinha 12px; somando `scrollbar-width: thin`, caía para 10px e o estilo do WebKit era ignorado.

### Impacto

Barra nativa destoando do tema escuro na página e na maior parte das áreas com rolagem, e uma barra temática inconsistente nos quatro lugares em que a classe estava aplicada.

### Correção

`styles/scrollbar.css` aplica a barra à árvore inteira: `::-webkit-scrollbar` (12px, polegar arredondado com 3px de respiro, sem trilho nem botões) dentro de `@supports selector(::-webkit-scrollbar)`, e `scrollbar-width: thin` com `scrollbar-color` apenas em `@supports not selector(::-webkit-scrollbar)` (Firefox). As cores vêm dos tokens `--scrollbar-thumb`, `--scrollbar-thumb-hover` e `--scrollbar-thumb-active` nos dois temas. O utilitário `themed-scrollbar` e as quatro classes que o usavam foram removidos.

### Verificação

Teste de CSS (`test/styles/scrollbar.test.ts`): as duas formas ficam em ramos de `@supports` excludentes, nenhum outro arquivo do frontend declara `scrollbar-width`, `scrollbar-color`, `::-webkit-scrollbar` ou `themed-scrollbar`, e o polegar tem contraste de 3:1 contra o fundo nos dois temas. Vermelho ao misturar `scrollbar-width` no ramo do WebKit e ao reduzir a opacidade do polegar escuro; verde depois de restaurar. No navegador real, a barra da página mede 12px nos dois temas, com o polegar arredondado e o respiro de 3px.

## Id de entrada da galeria de design colidia com `#boot-screen` e cobria a página inteira

- **Data:** 2026-11-30
- **Severidade:** baixa
- **PR:** #132

### O que aconteceu

Ao adicionar a entrada "Tela de carregamento inicial" à galeria de design, a página `/admin/design-system` inteira ficou desfocada e coberta, sem conseguir interagir com nada além do cartão da própria entrada.

### Causa raiz

Cada entrada da galeria usa o id do registro como id do elemento do DOM (`id="boot-screen"`), e esse mesmo id é o da tela de carregamento inicial, cujo CSS (`#boot-screen`) é `position: fixed; inset: 0` com `backdrop-filter`. O seletor de id passou a valer para o cartão da galeria, que ocupou a viewport toda.

### Como foi encontrado

Na verificação visual do PR: a captura mostrou toda a galeria desfocada em volta da prévia. Confirmado inspecionando o DOM (`document.getElementById("boot-screen")` devolvia o cartão da galeria).

### Impacto

Só a galeria de design, e só nesse ponto do desenvolvimento; mas qualquer entrada futura cujo id coincidisse com um seletor de id do app teria o mesmo efeito.

### Correção

O id e os âncoras da galeria passam por `entryAnchor` (`pages/Admin/DesignSystem/entryAnchor.ts`), que acrescenta o prefixo `gallery-`: o cartão vira `gallery-boot-screen`, e o menu da galeria aponta para esse âncora.

### Verificação

`test/pages/Admin/DesignSystem/entryAnchors.test.tsx` confere que nenhum elemento da galeria usa o id solto de uma entrada (nem `boot-screen`) e que todos têm o âncora com prefixo; vermelho sem o prefixo e verde com ele. No navegador, `#boot-screen` deixa de existir na galeria e a prévia aparece contida no cartão.

## Cartões do tema escuro usavam a sombra do tema claro

- **Data:** 2026-12-01
- **Severidade:** baixa
- **PR:** #146

### O que aconteceu

Na comparação com o protótipo, os cartões de vidro do tema escuro ficavam sem o filete claro interno no topo e com uma sombra bem mais fraca do que a especificada (`DESIGN.md`, seção 6). O valor computado de `box-shadow` num cartão com a classe `dark` ativa era o do tema claro.

### Causa raiz

`--shadow-card` e `--shadow-popover` estavam declarados em `@theme` (valor do claro) e redefinidos em `.dark`. O Tailwind v4 analisa o valor de sombra do `@theme` e o embute no utilitário (`shadow-card`) na compilação, para poder injetar a cor da sombra; por isso a sobrescrita da variável no `.dark` nunca chegava ao utilitário. A variável tinha o valor certo (conferido em `getComputedStyle(document.documentElement)`), mas a classe não lia a variável.

### Como foi encontrado

Medindo os estilos computados do cartão no app e no protótipo, lado a lado: fundo, desfoque, borda e raio batiam; só a sombra diferia, e o token e o valor aplicado discordavam entre si.

### Impacto

Todo cartão e popover no tema escuro (23 usos de `shadow-card`/`shadow-popover`), sem erro e sem quebrar nenhum teste: só uma diferença visual sutil.

### Correção

Os dois tokens saíram do `@theme` e vivem em `:root`/`.dark`; `styles/glass.css` define os utilitários `shadow-card` e `shadow-popover` lendo `var(--shadow-card)`/`var(--shadow-popover)`. Os nomes das classes não mudaram, então nenhum componente foi tocado.

### Verificação

`test/styles/glass.test.ts` (grupo "elevação") confere que os tokens não estão em `@theme`, que têm valores diferentes no claro e no escuro e que o utilitário lê a variável; fica vermelho se `--shadow-card` voltar para o `@theme`. No navegador, o `box-shadow` computado do cartão no escuro passou a ser `0 1px 0 rgba(255,255,255,.03) inset, 0 8px 24px -12px rgba(0,0,0,.6)`, igual ao protótipo.

## Calendário do campo de data mudava de altura entre meses e o popover pulava de lado

- **Data:** 2026-12-07
- **Severidade:** baixa
- **PR:** #162

### O que aconteceu

Ao avançar os meses no calendário do campo de data do filtro de atividade, em alguns meses o popover subia ou descia (virava para o outro lado do campo), em vez de ficar parado.

### Causa raiz

A altura do calendário variava com o número de semanas do mês (4 a 6), e o Radix reposiciona o popover (colisão com a borda da tela) quando a altura muda. `fixedWeeks` do `react-day-picker` gera a 6ª linha, mas com células vazias sem botão, e uma célula sem conteúdo não tem altura: o calendário continuou variando.

### Como foi encontrado

Pelo uso real no navegador. O primeiro conserto (`fixedWeeks`) passou num teste de unidade que só contava as linhas (`tbody tr` = 6), o que não prova altura; a captura de tela mostrou só 5 linhas visíveis em dezembro de 2026.

### Impacto

Painel do filtro de atividade recente: o calendário mudava de lugar a cada mês, atrapalhando a escolha do dia.

### Correção

Célula do dia com `h-9` em `dayPickerClassNames`, somada a `fixedWeeks`: toda linha, vazia ou não, tem a mesma altura.

### Verificação

System spec "o calendário tem a mesma altura em todos os meses" mede a altura da tabela em 4 meses seguidos no Chromium real: vermelho sem o `h-9`, verde com ele. A altura é lida com `offsetHeight`, não `getBoundingClientRect`: este inclui o `transform` da animação de abertura do popover e, na suíte completa, a leitura caía numa escala intermediária (falso vermelho que barrou o `pre-push`).

## Tooltip não animava a saída e sumia de repente

- **Data:** 2026-12-07
- **Severidade:** baixa
- **PR:** #164

### O que aconteceu

O tooltip aparecia com animação, mas ao sair sumia de uma vez, sem o efeito de saída.

### Causa raiz

O `Portal` do Radix não tinha `forceMount`: ao fechar, o Radix desmontava o conteúdo no mesmo instante, antes de o `AnimatePresence` (Motion) rodar a saída.

### Como foi encontrado

Pelo uso real: o mantenedor percebeu que a entrada estava boa e a saída não. Amostrando a opacidade quadro a quadro no navegador, ela ficava em 1 até o elemento desaparecer.

### Impacto

Todo tooltip do painel (e, por tabela, o menu de itens, que tinha o mesmo desenho).

### Correção

`Portal forceMount` dentro do `AnimatePresence`, e a saída redesenhada (`BlurPop`). O `DropdownMenu` passou a guardar o estado de aberto num contexto para o conteúdo saber que fechou.

### Verificação

Teste "ao sair o tooltip continua na tela enquanto a animação de saída roda, e depois some": vermelho sem o `forceMount`, verde com ele.

## Ctrl+K era ignorado durante a animação de saída do diálogo

- **Data:** 2026-12-07
- **Severidade:** baixa
- **PR:** #164

### O que aconteceu

Apertar Ctrl+K logo depois de fechar a paleta de comandos não abria nada; o system spec da paleta falhava de forma intermitente, só quando rodava depois de outro spec.

### Causa raiz

`isModalOpen` procurava qualquer `[role=dialog]` no DOM, e o diálogo que acabou de fechar continua lá (com `data-state="closed"`) durante a animação de saída. O atalho entendia que ainda havia modal aberto.

### Como foi encontrado

Pelo spec da paleta, que reproduzia a corrida (Esc e depois Ctrl+K sem pausa). Um registro dos eventos de teclado mostrou o diálogo ainda no DOM no instante da tecla.

### Impacto

Janela de ~200ms em que o atalho global de busca e os atalhos de navegação eram engolidos após fechar um diálogo.

### Correção

`isModalOpen` ignora elementos com `data-state="closed"`.

### Verificação

Teste de unidade "diálogo já fechando (só pela animação de saída) não conta como aberto": vermelho sem o filtro, verde com ele. O spec da paleta passou 3 vezes seguidas após o conserto.

## Formulário de editar admin ficava "não salvo" depois de Descartar

- **Data:** 2026-12-07
- **Severidade:** baixa
- **PR:** #168

### O que aconteceu

Na barra de salvar do editar admin, depois de alterar um campo e clicar em Descartar, os campos voltavam ao que estava salvo, mas a barra continuava dizendo "Alterações não salvas" e o botão de salvar seguia habilitado.

### Causa raiz

`change_reason` não tinha valor padrão no formulário (`undefined`), e o campo registrado começa com `""`. Para o React Hook Form `undefined` e `""` são valores diferentes, então o campo contava como alterado e `isDirty` voltava a `true` logo depois do `reset()`.

### Como foi encontrado

Pelo teste do fluxo de descartar, que esperava "Nenhuma alteração pendente". Um registro de `isDirty` e `dirtyFields` a cada renderização mostrou `change_reason` como alterado sem ninguém ter tocado nele.

### Impacto

A barra de salvar do editar admin não voltava ao estado limpo depois de descartar.

### Correção

`change_reason: ""` nos `defaultValues` de `useAdminsEditForm`.

### Verificação

Teste "mostra alterações não salvas e descartar volta ao que estava salvo": vermelho sem o valor padrão, verde com ele. O system spec do editar repete o fluxo no Chromium real.

## Lista de papéis do formulário abria atrás dos cartões

- **Data:** 2026-12-07
- **Severidade:** média
- **PR:** #169

### O que aconteceu

Ao abrir a lista de papéis em novo admin e editar admin, as opções apareciam atrás do cartão da seção, parcialmente cobertas, no tema escuro principalmente.

### Causa raiz

O conteúdo do `Select` (Radix) renderiza num portal, mas o Radix copia o `z-index` do conteúdo para o elemento que o posiciona (`data-radix-popper-content-wrapper`). O conteúdo não declarava `z-index`, então o wrapper ficava com `auto`, e o contêiner do layout do painel (`relative z-10`) empilhava os cartões de vidro por cima dele.

### Como foi encontrado

Pelo mantenedor, ao usar a tela. Uma captura em tema escuro reproduziu; o primeiro teste de sistema (`elementFromPoint` sobre a opção) não pegava o defeito, então foi trocado por uma comparação do `z-index` do wrapper com o do layout.

### Impacto

Opções de papel parcialmente ilegíveis e difíceis de clicar nos formulários de admin.

### Correção

`z-50` no `selectContent` (`Select.variants.ts`), igual aos demais conteúdos flutuantes.

### Verificação

System spec "a lista de papéis abre acima do layout": vermelho sem o `z-50` (o wrapper vinha sem `z-index`), verde com ele.

## Abrir um rascunho o regravava na hora, podendo chegar depois de Descartar

- **Data:** 2026-12-07
- **Severidade:** média
- **PR:** #169

### O que aconteceu

Ao abrir um formulário de admin com rascunho, o autosave gravava o mesmo conteúdo de volta 1,5 s depois, sem ninguém ter digitado. Se a pessoa clicasse em "Descartar rascunho" perto desse instante, a gravação atrasada podia chegar ao servidor depois do descarte e falhar (o rascunho já não existia), derrubando a tela. Só apareceu no CI, sob carga, num system spec do fluxo de descartar.

### Causa raiz

Aplicar o rascunho com `setValue(..., { shouldDirty: true })` deixa o formulário alterado, e o hook de autosave comparava os valores com "nada enviado ainda" (`null`). Qualquer rascunho aberto parecia conteúdo novo a gravar.

### Como foi encontrado

Pelo CI: `admin_drafts_spec` esperava o campo voltar ao valor salvo depois de descartar e não via. Localmente passava sempre, porque a janela de 1,5 s raramente coincidia com o clique.

### Impacto

Gravação desnecessária a cada rascunho aberto e, em condição de corrida, erro depois de descartar.

### Correção

`useDraftAutosave` recebe um `baseline` (o que o servidor já tem: o rascunho aplicado sobre o padrão, via `mergeDraftValues`) e só grava quando os valores diferem dele.

### Verificação

Teste "abrir um rascunho não o regrava sozinho": vermelho sem o `baseline`, verde com ele. Teste de unidade do hook com `baseline` igual aos valores.

## Lista de papéis estourava a largura a 320px

- **Data:** 2026-12-07
- **Severidade:** baixa
- **PR:** #170

### O que aconteceu

Na nova lista de papéis em mestre-detalhe, a tela ganhava 22px de rolagem horizontal a 320px quando um papel tinha nome comprido ("Suporte ao cliente nível dois").

### Causa raiz

A coluna da lista era um item de `grid` sem `min-w-0`. Um item de grid tem largura mínima igual ao conteúdo (`min-width: auto`), então o nome, mesmo com `truncate`, empurrava a coluna além da tela.

### Como foi encontrado

Pelo spec de responsividade existente (`admin_responsive_layout_spec`), que visita todas as telas a 320px com dados longos; reprovou no `pre-push`.

### Impacto

Rolagem horizontal no celular na tela de papéis (ainda não lançada).

### Correção

`min-w-0` na coluna da lista e `grid-cols-1` explícito no contêiner.

### Verificação

O mesmo spec de responsividade: vermelho sem o `min-w-0` (22px), verde com ele.

## Rascunho gravado pelo autosave era reaplicado por cima do Descartar

- **Data:** 2026-12-07
- **Severidade:** média
- **PR:** #170

### O que aconteceu

No editar admin, alterar um campo, esperar o autosave gravar e clicar em Descartar podia deixar o campo com o valor digitado em vez de voltar ao salvo. Só aparecia no CI, sob carga, quando a gravação do rascunho terminava perto do clique.

### Causa raiz

O formulário aplicava o rascunho assim que a prop `draft` deixava de ser nula. Mas a prop também passa a existir quando é o próprio autosave que cria o rascunho (resposta do `POST`): esse rascunho chegava depois do `reset()` do Descartar e era aplicado de novo por cima, restaurando o valor digitado.

### Como foi encontrado

Pelo CI: `admin_admins_forms_spec` ("alterar mostra 'não salvas' e descartar volta ao que estava salvo") esperava "Carla" e via "Carolina". Localmente passava sempre, porque o autosave (1,5 s) raramente terminava antes do clique.

### Impacto

Descartar não descartava em condição de corrida, e o formulário seguia "não salvo".

### Correção

Os hooks `useAdminsEditForm` e `useAdminsNewForm` guardam o rascunho presente na abertura (`useRef`) e aplicam só esse; um rascunho que chega depois (resposta do autosave) não é aplicado.

### Verificação

Teste "um rascunho que chega depois de aberto não desfaz o Descartar": vermelho com a aplicação reativa à prop, verde com a correção. (A primeira versão do teste, com Descartar depois do rascunho tardio, passava mesmo com o bug; a ordem foi invertida para reproduzir a corrida.)
