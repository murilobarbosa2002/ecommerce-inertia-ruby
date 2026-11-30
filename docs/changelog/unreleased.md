# Não lançado

Entradas acumuladas aqui até a primeira versão (`v0.1.0`) ser fechada, quando este conteúdo migra para `docs/changelog/v0.1.0.md`. Ver `CHANGELOG.md` para o índice de versões e `docs/adr/0016-changelog-root-index-with-release-files.md` para o porquê deste formato.

## Adicionado

- Link "Pular para o conteúdo" no painel admin: primeiro item ao navegar por teclado, leva direto ao conteúdo da página sem passar pelo menu lateral e pela barra superior.
- Ao trocar de página no painel, o foco vai para o conteúdo da nova página, pra quem navega por teclado ou leitor de tela perceber a mudança (busca, filtros e paginação na mesma página não tiram o foco do campo).
- Conta de admin login-only, sem rota de autocadastro público: criada via CLI (`bin/rails admin:create`, senha digitada por prompt mascarado, nunca como argumento de linha de comando) ou por um admin já autenticado.
- Senha de admin armazenada com hash (`has_secure_password`/bcrypt), nunca em texto puro.
- Sessão de admin nativa do Rails, com login e logout.
- Rate limiting no login por IP e por e-mail, pra dificultar força bruta.
- Bloqueio de conta depois de 5 tentativas de senha erradas, com expiração automática em 15 minutos.
- Mensagem de erro genérica (senha errada / conta bloqueada) pra nunca revelar a um atacante se uma conta específica existe ou está bloqueada.
- Log de auditoria de eventos de negócio não ligados a mudança de registro: login, logout, bloqueio e desbloqueio de conta, habilitar/desabilitar 2FA, verificação de 2FA, uso de código de recuperação, solicitação e conclusão de reset de senha.
- Reset de senha de admin via link assinado enviado por e-mail, expirando em 15 minutos; mensagem de "e-mail enviado" genérica independente de a conta existir, pra não revelar existência de conta.
- Rate limiting também no endpoint de solicitar reset de senha, pra evitar spam de e-mail/enumeração de contas.
- Autenticação de dois fatores (TOTP) obrigatória: QR code pra configurar um app autenticador (Google Authenticator, Authy, ou qualquer app compatível com TOTP), com 10 códigos de recuperação de uso único gerados na ativação.
- Ativar 2FA exige confirmar um código válido do app autenticador antes de se tornar obrigatório; desativar 2FA exige reautenticação com a senha atual.
- Locale padrão `pt-BR`, incluindo as mensagens de validação que o próprio framework gera (via `rails-i18n`); conteúdo de produto e conteúdo de ferramentas internas de linha de comando organizados em arquivos de I18n separados.
- Log de auditoria de mudança de registro (CRUD): toda alteração ou exclusão do e-mail de um admin exige um motivo explícito, guardado junto da versão; histórico de versões permite reverter o registro pro estado anterior.
- Telas de login, verificação de dois fatores e reset de senha do admin (primeiras páginas reais do painel), com validação de formulário (Zod + React Hook Form) e mensagens traduzidas (pt-BR via i18next).
- Controle de acesso por papel (RBAC): cada admin tem um papel (`Role`) com um conjunto de permissões configurável, em vez de acesso irrestrito pra qualquer admin autenticado. `bin/rails admin:create` passa a exigir que o banco já tenha sido inicializado (`bin/rails db:seed`) antes de criar o primeiro admin.
- Primeira tela do painel autenticado (dashboard), com navegação própria (marca, alternância de tema, sair) — a raiz do site (`/`) passa a mostrar essa tela pro admin logado, em vez de só redirecionar pro login.
- Tela de gerenciar admins (listar, criar e editar), restrita a quem tem a permissão correspondente no papel — criar um admin pede motivo da criação (auditável) e tem um gerador de senha aleatória configurável (maiúsculas, números, caracteres especiais, quantidade de caracteres), com botão de copiar.
- Telas de configurar o 2FA (QR code + confirmação do app autenticador) e de códigos de recuperação, e tela de perfil do admin (trocar a senha, ver status do 2FA e desativá-lo). Os códigos de recuperação podem ser baixados como `.txt` ou como imagem, além de aparecerem na tela.
- Tela de gerenciar papéis (listar, criar e editar), restrita a quem tem a permissão correspondente — cada papel tem um nome e um conjunto de permissões configurável por checkbox; criar ou editar um papel pede motivo da alteração (auditável), inclusive quando só a lista de permissões muda, sem renomear o papel.
- Resetar o 2FA de outro admin (tela de gerenciar admins), restrito a quem tem a permissão `reset_two_factor` — fluxo de recuperação pra quando um admin perde o autenticador e os códigos de recuperação ao mesmo tempo; nunca permite resetar o próprio 2FA por essa tela. `bin/rails admin:disable_two_factor[email]` existe como último recurso (acesso de shell) pro caso em que nem isso resolve.
- Tela de configurações da loja (nome e logo), restrita a quem tem a permissão `manage_store_settings` — qualquer alteração (nome e/ou logo) pede motivo e gera evento de auditoria.
- Dashboard com números gerais (total de admins, quantos estão sem 2FA ativo, quantas contas estão bloqueadas no momento), feed de atividade recente (bloqueio/desbloqueio de conta, alteração de configurações da loja) restrito a quem tem a permissão `view_audit_log`, com filtro por tipo de evento e por intervalo de data/hora, e paginação.
- Atalhos personalizáveis no dashboard ("novo admin", "novo papel", "configurações da loja") — cada admin escolhe quais ver, filtrado sempre pelas permissões que tem no momento.
- Conta de admin passa a ter nome e sobrenome (obrigatórios) e celular (opcional) — exibidos na lista de admins e editáveis nas telas de criar/editar, com o mesmo rastro de auditoria (motivo + histórico de versões) já existente pra e-mail e papel.
- Busca (por nome, e-mail ou papel, no caso de Admins; por nome, no caso de Papéis) e ordenação por coluna nas telas de gerenciar Admins e Papéis.
- Tela de log de auditoria completo (todo evento, não só o resumo do dashboard), restrita a quem tem a permissão `view_audit_log` — busca por e-mail, filtro por tipo de evento (múltiplo, com busca) e por usuário (múltiplo, com busca), período, ordenação por data e paginação. A coluna de usuário mostra o papel junto do e-mail, e, quando não há usuário identificado (ex. tentativa de login com e-mail inexistente), mostra o IP de quem tentou; o evento de login falhado mostra quantas tentativas faltam antes do bloqueio da conta.
- Galeria de design no painel (menu lateral, seção "Referência"): tela que mostra as cores dos dois temas com o contraste de cada uma, a tipografia, os raios, as sombras e os componentes básicos com suas variantes e estados, os componentes interativos (diálogos, gaveta, menu suspenso, popover, tooltip, toast, seleção múltipla, campo de hora, intervalo de datas, gerador de senha, área de arquivo e tabela de dados), além de controles para alternar o tema e simular movimento reduzido.
- Efeitos de movimento do painel na galeria de design: brilho e borda acesa que seguem o cursor, inclinação 3D da superfície, botão magnético e brilho varrendo o botão. Todos somem com a preferência de movimento reduzido do sistema, mantendo o conteúdo completo.
- Mais efeitos de movimento do painel na galeria de design: odômetro (número que rola dígito a dígito), mini-gráfico que se revela com o ponto final pulsando, fitas de luz do cabeçalho que se curvam na direção do cursor e entrada escalonada com desfoque. Com movimento reduzido, o número e o gráfico aparecem prontos e os efeitos decorativos somem; o valor continua legível por leitor de tela.
- Estados de carregamento do painel com o mesmo visual do resto da interface: barra de progresso no topo durante a troca de página (só aparece se a navegação demorar), skeleton com varredura de luz, spinner em anel, botão em carregamento que mantém a largura e a tela de carregamento inicial, exibida antes de o painel carregar. Com movimento reduzido, o spinner gira mais devagar e as demais animações param.
- Troca entre tema claro e escuro com uma revelação circular a partir do botão de tema, acompanhada de um anel de luz do acento. Com movimento reduzido ou num navegador sem a API de transições, a troca é direta; um clique durante a transição é ignorado.
- Controles do painel com o visual novo: botão primário com filete claro, sombra de acento e brilho que varre ao passar o mouse (botão pressionado encolhe um pouco), alturas de 32 px nos botões e 34 px nos campos (40 px no botão das telas de acesso), campo com foco em borda de acento, tag em pílula de 20 px sempre com ponto ou ícone, caixa de seleção de 16 px e um interruptor novo. Erros de campo agora têm ícone e são lidos por leitor de tela junto do campo.
- Abas com um traço que desliza até a aba ativa e contagem em pílula, e um controle segmentado novo (para períodos e modos) com um polegar que desliza até a opção marcada; os dois se movem por setas do teclado e não animam com movimento reduzido.
- Cartões, popovers, menus, diálogos e a gaveta com superfície de vidro: translúcida, com desfoque do que está atrás e a cor sólida de antes onde o navegador não suporta o efeito. O fundo desfocado também aparece atrás de diálogos e da gaveta.

## Corrigido

- `bin/rails -T` mostra a descrição das tasks `admin:create` e `admin:disable_two_factor` em português, em vez de "Translation missing".
- Painel no celular não ganha mais rolagem horizontal quando um evento recente traz um e-mail longo: o texto quebra dentro do cartão.
- Atualização do servidor de aplicação Puma para `8.0.4`, corrigindo duas vulnerabilidades da `8.0.3` (esgotamento de memória em conexões SSL e parser que permitia alterar o caminho e a query string da requisição, contornando regras de proxy).
- Atualização do Ruby para `4.0.10`, corrigindo uma vulnerabilidade crítica de execução remota de código (CVE-2026-132825) presente na `4.0.9`, do `net-ssh` (dependência do Kamal) para `7.3.10`, corrigindo duas vulnerabilidades (validação de host key revogada e verificação de certificado TLS desligada em proxy HTTPS), e do Brakeman para `8.1.1` (o scan de segurança do CI exige sempre a versão mais recente).
- Um comentário mal-formado no layout fazia texto interno de documentação vazar pra página renderizada e impedia o tema escuro de ser aplicado antes do primeiro paint (causava um flash do tema claro).
- Logout do admin passou a gerar evento de auditoria (antes não era registrado).
- Verificação de 2FA no login passou a respeitar o bloqueio de conta (antes, um código correto contornava o bloqueio mesmo com a conta bloqueada).
- Desativar 2FA com a senha atual errada passou a contar para o limite de 5 tentativas da conta (antes era ilimitado).
- Revisitar a tela de configuração do 2FA deixou de sobrescrever o secret já ativo, o que podia travar o login do próprio admin.
- Unicidade de e-mail do admin passou a ignorar diferença de maiúsculas/minúsculas.
- Atualização do Rails para `8.1.4.1`, corrigindo múltiplos CVEs (um crítico, de leitura/escrita arbitrária de arquivo) divulgados após o lançamento do `8.1.4`.
- Trocar o papel de um admin passou a exigir motivo explícito e gerar versão no histórico, igual à troca de e-mail (antes não deixava nenhum registro).
- O tooltip do botão de recolher/expandir o menu lateral (e dos itens de navegação recolhidos) podia ficar preso na tela ou reaparecer num flash rápido ao alternar o menu com o mouse ainda em cima do botão, em vez de fechar normalmente.
- Uma barra de rolagem horizontal aparecia por um instante dentro do menu lateral ao expandi-lo.
- As animações de entrada do dashboard e de abrir/fechar de popover e modal passam a respeitar a preferência de movimento reduzido do sistema operacional.
- O menu da conta (topo do painel) passa a mostrar o nome do admin logado, além do e-mail e do papel; o avatar usa as iniciais do nome, não mais do e-mail. Nome e e-mail truncados (muito longos) mostram o texto completo num tooltip ao passar o mouse.
- Tooltips (ex. os da sidebar recolhida) passam a ter animação de entrada/saída, igual a popover e modal.
- Confirmar a senha ou desbloquear a própria conta (etapas intermediárias do login) passam a registrar o próprio admin como quem realizou a ação no log de auditoria (antes ficava sempre em branco, mesmo sendo sempre auto-serviço).
- Um admin sem a autenticação de dois fatores ativa deixa de conseguir ver qualquer tela do painel além do dashboard e do próprio perfil (antes, só não conseguia fazer ações — a visualização de outras telas, com dado real, não era bloqueada).
- Borda dos campos de formulário (texto, seleção, caixa de seleção, horário, múltipla escolha e envio de arquivo) agora atinge o contraste mínimo de 3:1 nos temas claro e escuro, ficando visível para quem tem baixa visão.
- Barra de rolagem do painel unificada: fina, arredondada e sem trilho, nos dois temas, em toda área rolável (página, popovers, listas e seletores), com o acento ao passar o mouse e ao arrastar. Antes, só alguns contêineres tinham a barra temática, e a página usava a do sistema.

## Alterado

- Busca das listas do painel (Admins, Papéis, Auditoria) espera você parar de digitar antes de buscar, e o botão "voltar" do navegador sai da busca de uma vez, em vez de desfazer letra por letra.
- Ações com texto no painel (gerar e copiar senha, desativar 2FA, resetar 2FA de outro admin) agora aparecem como botões com contorno, em vez de parecerem texto solto.
- No celular, o caminho no topo do painel mostra só a página atual, e o campo de seleção (ex. papel) mostra nomes longos numa linha só, com reticências.
- Gerador de senha e formulários de papéis passam a seguir as cores do tema (claro e escuro) como o resto do painel, em vez de tons de cinza fixos.
- Painel admin com novo layout: menu lateral (recolhível pra só ícones, preferência lembrada no navegador) agrupado por seção, com o item da página atual destacado e só os itens que o papel do admin permite; barra superior com breadcrumb, alternância de tema e menu da conta (e-mail, papel, perfil e sair); no celular o menu abre como gaveta lateral. O nome e o logo da loja aparecem na marca do menu. A navegação entre telas deixou de recarregar a página inteira.
- Botões do painel admin ganharam novo visual (cor de marca violeta-índigo, cantos e altura revisados, anel de foco mais visível) e novas variantes (secundário, contorno, perigo), tamanhos e estado de carregamento. Botões de envio de formulário continuam ocupando a largura toda.
- O issuer mostrado no app autenticador ao configurar o 2FA passa a usar o nome configurado da loja, em vez do host da requisição (ex. `localhost` em desenvolvimento).
- Eventos de auditoria de login foram divididos em `password_verified`/`login_succeeded`/`reauthentication_failed` para maior precisão (antes, contextos diferentes — senha certa mas 2FA pendente, reautenticação pra desativar 2FA — compartilhavam o mesmo `event_type` que outra situação já usava).
- A raiz do site (`/`) deixou de exibir a página de exemplo padrão do Inertia Rails e passou a redirecionar para o login do admin, único fluxo real disponível até a loja/painel existirem.
- A obrigatoriedade do 2FA pra conta admin passa a ter efeito de verdade: criar conta/logar continuam funcionando sem o 2FA ativo, mas qualquer outra ação no painel fica bloqueada até ativar — um aviso aparece assim que o admin loga, explicando o motivo e levando direto pra tela de configurar. Trocar a senha pela tela de perfil desloga todas as sessões ativas da conta, igual ao fluxo de redefinir senha por e-mail.
- As permissões `reset_two_factor` e `view_audit_log` passam a vir no papel `owner` por padrão, desde o bootstrap — antes, `reset_two_factor` exigia concessão manual pela tela de papéis.
- Telas de gerenciar Admins e Papéis ganharam um cabeçalho de destaque (nome da tela, quantos registros existem, ação de criar) e a lista passou a ser paginada em vez de mostrar todos os registros de uma vez; no celular, cada linha vira um cartão que abre um painel com o detalhe completo e as ações (editar, resetar 2FA quando aplicável), em vez de uma tabela apertada — pode ser fechado arrastando pra baixo, além de Esc/clique fora/botão.
- O painel de filtros (Atividade recente e Log de auditoria) passa a abrir como um painel deslizante vindo de baixo no celular (com botão de fechar e arrastar pra baixo pra descartar), em vez do popover ancorado no botão "Filtros", que ficava posicionado de forma estranha em telas estreitas.
- Campos de formulário (texto, seleção, checkbox, rótulo e mensagem de erro) passam a usar os mesmos tokens de cor do resto do painel, em vez de cores fixas — consolida o visual (inclusive no tema escuro) com o restante do design system.
- Mensagens de sucesso/erro do painel autenticado (ex. "Admin criado com sucesso") passam a aparecer como notificação no canto da tela (toast), que fecha sozinha ou manualmente, em vez de um bloco fixo no topo do conteúdo. Na tela de login/verificação de 2FA/reset de senha (antes do painel) continuam como estavam.
- Resetar o 2FA de outro admin passa a pedir confirmação por uma janela de diálogo do próprio painel, em vez do alerta nativo do navegador.
- Tela de perfil ganhou o mesmo cabeçalho de destaque das demais telas e organiza dois fatores/trocar senha em abas, em vez de duas seções seguidas na mesma página.
- Tela de configurações da loja ganhou o mesmo cabeçalho de destaque das demais telas; a troca do logo passa a ser por arrastar-e-soltar (ou clicar para selecionar), com preview da imagem escolhida antes de salvar, em vez do seletor de arquivo nativo do navegador.
- Logo da loja deixa de aceitar WebP — passa a aceitar só PNG, JPEG e SVG (os únicos formatos do novo seletor de arquivo), ainda até 2MB.
- Ícones de alerta/sucesso (banner e notificação), seta do seletor e alternância de tema passam a usar o mesmo traço do restante dos ícones do painel, em vez do desenho preenchido original.
- Telas de login, verificação de dois fatores e redefinição de senha ganham um painel de marca (logo e nome da loja) ao lado do formulário em telas largas; no celular continuam só com o formulário, como antes. As cores fixas dessas telas também passam a usar os tokens do design system.
- Todo campo de senha ganha um botão de olho dentro do campo pra mostrar/ocultar a senha digitada.
- Sessão de admin deixa de durar indefinidamente: passa a expirar em 24h a partir do login, ou em 30 dias se marcar a nova opção "Lembrar de mim" na tela de login (com aviso explicando a duração).
- Tela de códigos de recuperação do 2FA ganha um botão de copiar os códigos (além de baixar .txt/imagem, que já existiam) e cabeçalho de destaque, visual de cartão e entrada animada, igual ao resto do painel.
- Tela de configurar o 2FA (QR code) ganha cabeçalho de destaque, layout em duas colunas e um aviso sobre os códigos de recuperação que vêm a seguir.
- Linhas das telas de listagem (Admins, Papéis, Log de auditoria) ganham entrada animada em cascata, tanto na tabela (telas largas) quanto nos cartões (celular).
- Tela de gerenciar admins ganha a opção de excluir a conta de outro admin, restrita a quem tem a permissão `delete_admin` — exige reautenticar com a senha atual e informar o motivo, nunca permite excluir a própria conta nem o último admin com o papel owner. O histórico de auditoria da conta excluída continua existindo, sem a conta associada.
- O papel owner passa a ter sempre toda permissão existente, automaticamente, incluindo as que antes exigiam concessão manual pela tela de papéis (configurar a loja, excluir admin).
- Telas de criar/editar admin e criar/editar papel ganham o mesmo cabeçalho de destaque, visual de cartão e entrada animada do resto do painel.
- Números gerais e atalhos do dashboard, e a barra de busca/filtros da tela de auditoria completa, ganham entrada animada.
- Tela de perfil (abas de 2FA/trocar senha) e tela de configurações da loja ganham entrada animada.
- Paleta do painel admin renovada: tema escuro quase preto e tema claro neutro, com um único acento violeta; contraste de texto e de bordas de campo conferido por teste nos dois temas. Raios e sombras dos cartões e das janelas foram atualizados e as cores de sucesso, alerta e perigo do tema claro ficaram mais escuras para manter a legibilidade.
- Tipografia do painel trocada para Geist (interface) e Geist Mono (identificadores, números e rótulos técnicos), hospedadas pelo próprio projeto, sem depender de fonte do sistema nem de serviço externo.
