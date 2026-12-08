# Reformulação do painel admin: funcionalidades pendentes

Lista de tudo que o desenho da reformulação do painel admin mostra mas que **ainda não tem implementação** (ou que existe no produto e precisa ser religado ao novo layout). Serve como backlog: cada item deve virar uma mudança própria, com plano, testes e entrada em `docs/changelog/unreleased.md`.

Legenda da coluna **Hoje**:

- **Não existe**: nenhum código nem dado sustenta o item. Exige backend novo (ou decisão de produto) antes do frontend.
- **Dado existe**: o dado já está no banco; falta consulta, endpoint e interface.
- **Existe**: o comportamento já existe no painel atual; a reformulação só religa a interface nova ao backend existente.
- **Manter, pendente**: o item faz parte do desenho aprovado, mas não tem dado nem backend hoje. Nenhuma tela real exibe o item antes de existir dado real por trás dele.
- **Decidir**: ponto em aberto que ainda depende de decisão de produto ou de arquitetura.

## Critérios para implementar qualquer item

- Ler `docs/contributing/` da área tocada, `docs/bugs/README.md` e os ADRs relevantes antes de começar.
- Todo comportamento novo tem teste automatizado; bug encontrado no caminho ganha teste de regressão e entrada em `docs/bugs/`.
- Texto sempre pelo I18n (`docs/contributing/i18n.md`); nenhuma string solta no componente.
- Acessibilidade como linha de base (`docs/adr/0028`): foco, teclado, nome acessível, `prefers-reduced-motion`, contraste calculado sobre o fundo composto (vidro sobre o fundo animado), não sobre o token isolado.
- Toda ação sensível respeita a permissão correspondente no backend (`docs/adr/0021`); a interface só esconde ou desabilita, nunca é a única guarda.
- Animação e efeito sempre como primitivo reutilizável em `components/motion/`, nunca escrito direto numa página (`docs/adr/0017`).
- Toda tela ou componente novo segue a hierarquia de arquivos de `docs/adr/0019` e `docs/adr/0025`.
- Cor nova só entra por token e com contraste medido nos dois temas: 4,5:1 para texto, 3:1 para borda de campo e indicador de interface (`docs/adr/0031`). Valores definidos em `DESIGN.md`.
- Barra de rolagem segue o estilo do painel (`DESIGN.md`); nunca deixar a barra nativa aparecer em área nova.

## 1. Dados e métricas que não existem

| Item | Onde aparece | Hoje | O que falta |
| --- | --- | --- | --- |
| Seletor de período (7d / 30d / 90d) | Cabeçalho do dashboard | Não existe | Parâmetro de período no controller do dashboard, consultas com janela de tempo, estado na URL, testes. Decidir quais métricas respeitam o período. |
| Card "Logins com falha" | Dashboard | Dado existe | Contagem de `AuditEvent` do tipo `login_failed` na janela, com teste. Decidir se entra no catálogo do dashboard. |
| Tendência (mini-gráfico) nos cards de métrica | Dashboard | Não existe | Série temporal diária por métrica. Eventos de auditoria têm `created_at`; a tendência de "total de admins" exigiria histórico (hoje só `created_at` do admin). |
| Variação ("+1 esta semana") | Cards de métrica | Dado existe | Comparação com a janela anterior; definir regra para métricas sem histórico. |
| Disponibilidade (99,98%) | Cabeçalho do dashboard | Manter, pendente | Nada mede disponibilidade. Exige uma fonte do dado (monitor de disponibilidade externo ou health check próprio) e a definição da janela de cálculo. |
| Sessões ativas | Cabeçalho do dashboard | Dado existe | Contagem de `AdminSession` não expiradas (`docs/adr/0039`); definir se é global ou só da própria pessoa. |
| "Sistema saudável" / "Ao vivo" | Cabeçalho e barra superior | Manter, pendente | Não há health check nem fonte de verdade para "saudável". Definir o que significa (banco, fila, e-mail) e expor por um endpoint de saúde. |
| "Atualizado há X min" com botão de recarregar | Cabeçalho do dashboard e das listas | Não existe | Carimbo de geração dos dados na resposta e `router.reload` no botão. Simples, mas precisa de decisão de onde aparece. |
| Coluna "Último acesso" na lista de admins | Lista de admins e drawer | Existe | Implementada (`docs/adr/0059`): último `login_succeeded` por admin, em uma consulta agrupada para a página. Atenção a consulta N+1 e índice (`audit_events` já indexa `admin_id` e `created_at`). |
| Coluna "2FA" e selo "Bloqueada" na lista de admins | Lista de admins | Existe | Implementada (`docs/adr/0059`): `two_factor_enabled` e `locked` nas props da lista. |
| Contadores no menu lateral (admins, papéis) | Sidebar | Dado existe | Props compartilhadas respeitando permissão (nunca revelar contagem de algo que a pessoa não pode ver). |
| Contagem de admins por papel | Tela de papéis | Dado existe | Contagem agregada na listagem de papéis. |
| Saudação "Bom dia, {nome}" | Cabeçalho do dashboard | Existe | Implementada: usa `first_name` e a hora do navegador (o servidor não tem fuso configurado), com as chaves de I18n manhã, tarde e noite. A data por extenso do eyebrow segue a mesma regra. |

## 2. Ações que não existem

| Item | Onde aparece | Hoje | O que falta |
| --- | --- | --- | --- |
| Exportar | Cabeçalho das listas e do dashboard | Não existe | Formato (CSV?), permissão própria, evento de auditoria da exportação, limite de linhas, proteção de dado pessoal (celular é criptografado em repouso, `docs/adr/0010`). |
| Menu "mais ações" (⋯) | Cabeçalho das listas | Manter, pendente | Definir quais ações vão nele (candidatas: exportar, copiar link do filtro, ver auditoria do filtro); cada ação segue a sua permissão. |
| Paleta de comandos (⌘K) | Sidebar e atalho global | Existe | Implementada (`docs/adr/0056`): páginas, ações, troca de tema e busca de admins e papéis no servidor, com a permissão de cada tipo verificada no backend (`CommandPalette::Search`), no máximo 5 resultados por tipo, só os campos que a lista já mostra e 60 buscas por minuto por IP. |
| Atalhos de teclado em sequência (`G` + tecla navega, `N` + tecla cria) | Global | Existe | Implementado: teclas e páginas por conta (`docs/adr/0055`), dica da sequência por 1,6s e selo da tecla nos botões. Nunca dispara em campo de texto, com diálogo aberto ou com modificador, e a conta pode desligar tudo (WCAG 2.1.4). |
| Passos do formulário de novo admin (Identidade, Acesso, Revisão) | Novo admin | Manter, pendente | O formulário atual é de uma etapa só. Implementar a navegação entre etapas preservando a validação Zod por etapa, o foco e o estado ao voltar. |
| Selo "Rascunho" e rascunhos de admin | Novo admin, editar admin, lista de admins | Existe (PR-22C, `docs/adr/0060`) | Rascunho salvo no servidor, sem a senha, com autosave depois de parar de digitar. Quem tem `manage_admins` continua ou descarta; no editar, "Descartar rascunho" volta aos dados salvos. Os rascunhos aparecem na lista, com selo e aba "Rascunhos". O selo só aparece quando existir rascunho de verdade (`PageHeader` já aceita `badge`). |
| Mostrar a chave da permissão como selo ("Requer manage_admins") | Eyebrow dos cabeçalhos | Manter, pendente | A chave vem do mapa de permissões da tela; exibir a chave técnica ou o nome amigável traduzido (I18n). |
| Rótulo de ambiente ("Produção") no topo da sidebar | Topo da sidebar | Manter, pendente | A instância é única (`docs/adr/0002`), então não há troca de loja. O rótulo mostra o ambiente (`Rails.env`) e a regra de quando aparece precisa ser definida. |

## 3. Já existe no painel atual (religar à interface nova)

| Item | Onde aparece | O que fazer |
| --- | --- | --- |
| Criar admin (nome, sobrenome, e-mail, celular, papel, senha com confirmação e gerador de senha, motivo) | Novo admin | Reaproveitar `useAdminsNewForm`, schema e `PasswordGenerator`; só a casca visual muda. |
| Editar admin (mesmos campos sem senha, motivo obrigatório) | Editar admin | Reaproveitar `useAdminsEditForm` e o schema. |
| Resetar 2FA com confirmação (permissão `reset_two_factor`, nunca na própria conta) | Editar admin e drawer | Reaproveitar `ResetTwoFactorButton` e a regra de permissão. |
| Excluir admin (permissão `delete_admin`, nunca a própria conta, nunca o último `owner`, senha e motivo) | Editar admin | Reaproveitar `DeleteAdminDialog` e as guardas do `AdminsController#destroy` (`docs/adr/0041`). |
| Criar, editar e excluir papel, atribuir permissões | Papéis | Feito no mestre-detalhe (PR-23B, `docs/adr/0061`): editor inline com interruptores, motivo, Descartar, aviso ao sair com alterações e exclusão com motivo (bloqueada enquanto houver admins com o papel). Rascunhos de papel feitos no PR-23C (`docs/adr/0062`): autosave no servidor, aviso no editor, selo e aba "Rascunhos" na lista. |
| `owner` com todas as permissões e imutável | Papéis | Regra de backend (`docs/adr/0042`) e agora também recusa no servidor edição e exclusão (`docs/adr/0061`); a interface o mostra somente leitura. |
| Filtros da auditoria (tipo de evento, usuário, período) | Auditoria | Existem em `AuditEventFilters`; religar ao popover novo. |
| Filtro de período da atividade recente | Dashboard | Existe: chip de filtros com popover (Hoje, Ontem, 1 semana, 1 mês, datas personalizadas com `DateField` e tipo de evento em seleção múltipla; 6 eventos por página com paginação), enviado ao servidor com o fuso do navegador (`ActivityFilter`). |
| Busca, ordenação e paginação das listas | Admins, papéis, auditoria | Existem em `useDataTable`; manter o debounce e o `replace` no histórico. |
| Configurações da loja (nome, logo) | Configurações | Reaproveitar o formulário e o `FileDropzone` (`docs/adr/0030`). |
| Toasts de sucesso e erro | Global | Reaproveitar `Toast` e o fluxo de flash. |
| Filtros combinados com abas (Todos, Ativos, Bloqueados, Sem 2FA) | Lista de admins | Hoje não existem abas; implementar como parâmetros de consulta no servidor, sem filtrar só no cliente. |
| Configurar atalhos do dashboard (engrenagem, diálogo com caixas de seleção, lista filtrada por permissão, estado vazio) | Card "Atalhos" | Existe em `QuickActions` (`PATCH admin_quick_actions_path`); religar à interface nova. O catálogo é definido em código (`config/quickActions.ts`: hoje 3 entradas), então "adicionar um atalho novo ao catálogo" é mudança de código, não de interface. |
| Fixar qualquer tela do painel como atalho | Card "Atalhos" | Existe: qualquer página do catálogo (`config/quickActions.ts`) pode ser fixada, guardada por conta em `quick_action_keys`, com a permissão da página (`docs/adr/0055`). |
| Login, verificação em duas etapas, esqueci minha senha e nova senha | Telas de acesso | Existem (`Session/New`, `TwoFactorAuthentication/New`, `Password/New`, `Password/Edit`); trocar apenas a casca visual (`AuthLayout`), mantendo campos, validação Zod, limites de tentativa e mensagens genéricas. |
| Configurar 2FA (QR code, chave manual, código de confirmação) e códigos de recuperação (copiar, baixar .txt, salvar como imagem) | Perfil | Existem (`TwoFactor/New`, `TwoFactor/RecoveryCodes`); reaproveitar `downloadTextFile` e `downloadRecoveryCodesImage`. |
| Perfil com abas "Dois fatores" e "Trocar senha" (ativar, desativar com senha atual) | Perfil | Existe (`Profile/Show`); só muda a apresentação. |

## 4. Interação e navegação novas

| Item | Onde aparece | Hoje | O que falta |
| --- | --- | --- | --- |
| Drawer de detalhe ao clicar na linha | Admins e auditoria | Não existe | Substitui a navegação para a página de edição; precisa de foco preso, Esc, retorno de foco e URL sincronizada. |
| Detalhe de evento de auditoria (navegador, IP, diff) | Auditoria | Existe | Implementado (`docs/adr/0063`): painel ao lado e Drawer, `?audit_open=`, diff das mudanças de registro vindo do PaperTrail; celular só como "alterado". Evento de negócio mostra IP, navegador e `metadata`. |
| Cabeçalho condensado ao rolar | Todas as telas | Não existe | Ação principal migra para a barra superior; observador de interseção, sem quebrar o foco. |
| Barra de salvar fixa | Formulários | Não existe | Não pode cobrir o último campo; reservar espaço no fim da página. |
| Abas com indicador deslizante | Cabeçalho das listas | Não existe | Padrão de abas acessível (`Tabs` já existe em `components/shared/`). |

## 5. Efeitos e infraestrutura visual

| Item | Hoje | O que falta |
| --- | --- | --- |
| Fundo 3D em WebGL2 (objetos de vidro iridescente) | Não existe | Componente isolado, shader em arquivo próprio, fallback sem WebGL2, pausa com a aba oculta, quadro estático com `prefers-reduced-motion`, intensidade como token, resolução reduzida, orçamento de desempenho e medição em GPU real. Teste de fallback e de movimento reduzido. |
| Cursor personalizado (ponto e anel) | Existe | Implementado só no painel, com ponteiro fino, cursor nativo de texto sobre campos, desligado em `forced-colors` e sem impacto na navegação por teclado. Sem opção de desativar, por decisão: respeita `pointer: fine` e `forced-colors`. |
| Vidro translúcido (blur) em sidebar, cards e formulários | Não existe | Cor sólida de fallback quando não há `backdrop-filter`; teste de contraste calculado sobre o pior caso do fundo. |
| Fitas de luz no cabeçalho | Não existe | Primitivo de movimento; pausar fora da tela; tema claro com contraste próprio. |
| Inclinação 3D, brilho que segue o cursor, borda acesa, botão magnético | Não existe | Primitivos em `components/motion/`, sem efeito em listas longas, desligados em `prefers-reduced-motion`. |
| Contador estilo odômetro e gráficos que se desenham | Não existe | Primitivo reutilizável; valor final acessível para leitor de tela (sem anunciar cada dígito). |
| Fonte Geist e Geist Mono | Não existe | Hospedar localmente (`docs/contributing/frontend-conventions.md` exige fonte própria, nunca dependência de CDN) e registrar a troca em ADR. |
| Tokens de design novos (superfícies em níveis, hairlines, estados) | Não existe | Atualizar `tokens.css` e o teste de contraste (`docs/adr/0031`); decisão arquitetural em ADR novo. |

## 6. Telas de acesso do painel: escopo e decisões

As telas de login, verificação em duas etapas, esqueci minha senha e nova senha pertencem **somente ao painel administrativo** (`/admin/...`). O acesso dos clientes da loja será um fluxo separado, com identidade visual e regras próprias, quando a parte de produto começar. Consequências para a implementação:

- Os componentes de acesso do painel (`AuthLayout` e páginas em `pages/Admin/`) não são reaproveitados para o cliente da loja; o cliente ganha layout e páginas próprios, com rotas fora de `/admin`.
- A tela deve deixar claro que é o acesso administrativo (etiqueta "Painel administrativo" e aviso de acesso restrito).
- Nenhum dado do cliente da loja (conta, pedido) aparece no painel por causa dessa separação.

| Item | Hoje | O que falta ou decidir |
| --- | --- | --- |
| Marca da loja (logo e nome) acima do formulário de acesso | Existe | Implementada (`docs/adr/0057`): nome e logo de `StoreSetting` acima do cartão, com a inicial no lugar de um logo ausente ou que falhou. O dado já chegava às telas de acesso pela prop compartilhada `store`. |
| Fundo animado em WebGL nas telas de acesso | Existe | As telas de acesso usam o fundo 3D, com os fallbacks do ADR 0047 (sem WebGL2, movimento reduzido, perda de contexto). Decidido em `docs/adr/0057`. |
| Botão de mostrar/ocultar senha | Existe | Já existia no `FormField` ("Mostrar senha" / "Ocultar senha", com o estado anunciado) e entra no visual novo. |
| Aviso do "Lembrar de mim" que muda conforme a marcação (24 horas ou 30 dias) | Existe | Implementado no login (`aria-live`, ligado à caixa por `aria-describedby`), com os textos do `docs/adr/0039`. |
| Botão de copiar a chave manual do 2FA e passos numerados (1, 2, 3) no passo de configuração | Não existe | Detalhe de interface; não altera o fluxo. |
| Campo de usuário oculto (`autocomplete="username"`) nos formulários de senha | Decidido não fazer na nova senha | O campo exigiria o e-mail da conta na página; nenhuma tela de acesso expõe o e-mail (`docs/adr/0057`). Segue possível no perfil (trocar senha, PR-26), onde a pessoa já está autenticada. |

## Telas de erro

| Item | Hoje | O que falta |
| --- | --- | --- |
| Erro 404 (página não encontrada), com sugestões de telas | Existe | Implementado (`docs/adr/0058`): registro inexistente e qualquer `/admin/*` desconhecido, dentro do layout do painel, com as telas que a permissão da conta abre; quem não está logado vai ao login. |
| Erro 403 (sem permissão), com a permissão necessária | Existe | Implementado (`docs/adr/0058`): `require_permission` renderiza a página com a chave da permissão e status 403; a checagem vem antes de buscar o registro, então nunca revela se ele existe. |
| Erro 500, com código do erro copiável | Existe | Implementado (`docs/adr/0058`): `config.exceptions_app` leva o `/500` a `ErrorsController`, que renderiza a página em tela cheia com o `request_id` como código copiável; o mesmo identificador vai no log. |
| Sessão expirada (419/expiração), com retorno ao login | Existe | Implementado (`docs/adr/0058`): o token CSRF vencido mostra a página 419 em tela cheia e "Entrar de novo" leva ao login, com o destino guardado só se for um caminho do painel. O cookie de sessão vencido segue redirecionando ao login (`docs/adr/0039`). |
| Teste de cada página de erro | Não existe | System spec que provoca cada erro e confere conteúdo, foco no título e ausência de vazamento de detalhe técnico em produção. |

## 7. Carregamento e troca de tema

| Item | Hoje | O que falta |
| --- | --- | --- |
| Transição de troca de tema por revelação circular | Não existe | `useTheme.toggleTheme` recebe a origem e envolve `applyTheme` em `document.startViewTransition`; `ThemeToggle` passa a origem do clique; fallback direto sem a API e em movimento reduzido; ignorar novo clique enquanto a transição corre; teste do fallback e do estado final. |
| Barra de progresso de navegação própria | Não existe | Hoje vale a barra padrão do Inertia. Desligar `progress` no `createInertiaApp` e criar o componente ligado aos eventos `start` e `finish` do roteador, com atraso mínimo para não piscar. |
| Skeleton com varredura de luz | Existe | O componente `Skeleton` já é usado pela `DataTable`; ganha a varredura e o `aria-busy` no contêiner, e a regra de usar skeleton em carga previsível. |
| Spinner em anel gradiente | Não existe | Componente em `components/shared/` com tamanho por variante e texto associado. |
| Botão em carregamento (largura fixa, spinner, gerúndio) | Existe em parte | O `Button` já desabilita no envio; falta o spinner, manter a largura e o `aria-busy`. |
| Tela de carregamento da primeira carga | Não existe | HTML e CSS puros no layout do Rails, exibidos antes do bundle; some quando a página hidrata; sem dependência de JavaScript para animar. |
| Tratamento de perda de contexto WebGL | Não existe | Requisito do `SceneBackground` (`docs/adr/0047`): cancelar `webglcontextlost`, cair no fundo em CSS e recriar o programa em `webglcontextrestored`, com teste usando `WEBGL_lose_context`. |

## 8. Galeria de design

| Item | Hoje | O que falta |
| --- | --- | --- |
| Tela de galeria com tokens, componentes, efeitos e estados reais | Não existe | Criar a rota própria (`docs/adr/0049`, disponível em produção por `docs/adr/0050`), o registro tipado de entradas e a tela, e fazer cada PR de componente ou efeito adicionar a sua entrada. |
| Contraste dos tokens calculado e exibido na própria galeria | Não existe | Ler o `tokens.css` e calcular a razão de cada par, reaproveitando o helper de contraste dos testes. |
| Teste de fumaça do registro e rota ausente em produção | Não existe | Vitest renderizando cada entrada e system spec da rota nos ambientes. |

## Itens ainda em aberto (Decidir)

Os itens marcados como **Decidir** neste documento dependem de decisão de produto ou de arquitetura e ficam fora de qualquer implementação até serem resolvidos. Os itens **Manter, pendente** estão aprovados no desenho: cada um vira uma mudança própria, com plano, e a interface só passa a exibi-los quando houver dado real.
