// Organizado por página, igual ao backend (docs/adr/0014). `as const`
// preserva o tipo literal usado por app/frontend/types/i18next.d.ts pra
// validar toda chave passada a `t("...")` em compile-time.
export const ptBR = {
  shared: {
    pageHeader: {
      back: "Voltar",
      requires: "Requer {{permission}}",
    },
    errorPage: {
      back: "Voltar",
      goToDashboard: "Ir para o painel",
    },
    authLayout: {
      badge: "Painel administrativo",
      restricted: "Acesso restrito a administradores da loja.",
    },
    commandPalette: {
      label: "Paleta de comandos",
      placeholder: "Digite um comando ou busque…",
      empty: "Nenhum resultado",
      results_one: "{{count}} resultado",
      results_other: "{{count}} resultados",
      toggleTheme: "Alternar tema",
      searching: "Buscando…",
      searchError: "Não foi possível buscar admins e papéis agora.",
      groups: {
        go: "Ir para",
        actions: "Ações",
        admins: "Admins",
        roles: "Papéis",
      },
    },
    themeToggle: {
      switchToLight: "Ativar tema claro",
      switchToDark: "Ativar tema escuro",
    },
    formField: {
      showPassword: "Mostrar senha",
      hidePassword: "Ocultar senha",
    },
    panelLayout: {
      brand: "Ecommerce Inertia Ruby",
      signOut: "Sair",
      profile: "Perfil",
      breadcrumbs: "Você está em",
      version: "Versão {{version}}",
      sections: {
        general: "Geral",
        administration: "Administração",
        development: "Referência",
      },
      nav: {
        dashboard: "Painel",
        admins: "Admins",
        roles: "Papéis",
        storeSettings: "Configurações da loja",
        auditEvents: "Auditoria",
        designSystem: "Design system",
      },
      sidebar: {
        navLabel: "Navegação principal",
        collapse: "Recolher menu",
        expand: "Expandir menu",
        search: "Buscar",
        searchShortcut: "⌘K",
        environment: {
          production: "Produção",
          development: "Desenvolvimento",
          test: "Teste",
        },
      },
      mobileNav: {
        open: "Abrir menu",
        close: "Fechar menu",
        title: "Menu de navegação",
      },
      userMenu: {
        label: "Menu da conta",
      },
      twoFactorRequiredTitle: "Autenticação de dois fatores obrigatória",
      twoFactorRequiredDescription:
        "Por segurança, toda conta admin precisa ter a autenticação de dois fatores ativa. Configure agora pra continuar usando o painel.",
      twoFactorRequiredButton: "Configurar agora",
    },
    dataTable: {
      detailColumn: "Abrir detalhes",
    },
    timeline: {
      today: "Hoje",
      yesterday: "Ontem",
    },
    dialog: {
      close: "Fechar",
    },
    confirmDialog: {
      cancel: "Cancelar",
    },
    toast: {
      close: "Fechar",
    },
    skipLink: {
      label: "Pular para o conteúdo",
    },
    pagination: {
      previous: "Anterior",
      next: "Próxima",
      pageOf: "Página {{page}} de {{totalPages}}",
    },
    passwordGenerator: {
      optionsLabel: "Opções de geração de senha",
      includeUppercase: "Maiúsculas",
      includeNumbers: "Números",
      includeSpecialCharacters: "Caracteres especiais",
      length: "Quantidade de caracteres",
      generate: "Gerar senha",
      copy: "Copiar",
      copied: "Copiado!",
    },
  },
  admin: {
    errors: {
      notFound: {
        title: "Página não encontrada",
        text: "O endereço não existe ou foi movido. Confira o link ou volte para uma tela conhecida.",
        suggestions: "Talvez você procure:",
      },
      forbidden: {
        title: "Você não tem acesso a esta tela",
        text: "A sua conta não tem a permissão necessária. Peça a um owner para ajustar o seu papel.",
        permission: "Permissão necessária",
      },
      internalServerError: {
        title: "Algo deu errado do nosso lado",
        text: "Não foi possível concluir o que você pediu. Tente de novo; se continuar, informe o código abaixo ao suporte.",
        code: "Código do erro",
        copy: "Copiar código do erro",
        copied: "Código copiado",
        retry: "Tentar de novo",
      },
      sessionExpired: {
        title: "Sua sessão expirou",
        text: "Por segurança, a página ficou aberta por tempo demais e a sua ação não foi enviada. Entre de novo para continuar de onde parou.",
        signIn: "Entrar de novo",
      },
    },
    dashboard: {
      show: {
        title: "Painel",
        description: "Visão geral da operação e atalhos mais usados.",
        greeting: {
          morning: "Bom dia, {{name}}",
          afternoon: "Boa tarde, {{name}}",
          evening: "Boa noite, {{name}}",
        },
        descriptionAllClear: "Visão operacional da loja. Tudo sob controle.",
        descriptionFailedLogins_one:
          "Visão operacional da loja. {{count}} login com falha nos últimos 7 dias para revisar.",
        descriptionFailedLogins_other:
          "Visão operacional da loja. {{count}} logins com falha nos últimos 7 dias para revisar.",
        newAdminAction: "Novo admin",
        stats: {
          totalAdmins: "Total de admins",
          adminsWithoutTwoFactor: "Sem 2FA ativo",
          lockedAdmins: "Contas bloqueadas",
        },
        activity: {
          title: "Atividade recente",
          emptyTitle: "Nenhum evento recente",
          emptyDescription:
            "Eventos de segurança (login, bloqueio de conta, etc.) aparecem aqui.",
          filteredEmptyTitle: "Nenhuma atividade com esses filtros",
          filteredEmptyDescription: "Tente outro período ou tipo de evento.",
          filters: {
            period: "Período",
            today: "Hoje",
            yesterday: "Ontem",
            week: "1 semana",
            month: "1 mês",
            customRange: "Período personalizado",
            datePlaceholder: "dd/mm/aaaa",
            clear: "Limpar",
          },
        },
        quickActions: {
          title: "Atalhos",
          configure: "Configurar atalhos",
          newAdmin: "Novo admin",
          newRole: "Novo papel",
          storeSettings: "Configurações da loja",
          profile: "Meu perfil",
          keyboardEnabled: "Atalhos de teclado",
          keyboardEnabledHint:
            "G mais uma tecla leva à página; N mais uma tecla cria algo. Cada página fixada tem a sua tecla, e tirar a página tira a tecla.",
          keyFor: "Tecla do atalho de {{name}}",
          keyConflict:
            "Duas páginas estão com a mesma tecla. Troque uma delas.",
          emptyTitle: "Nenhum atalho disponível",
          emptyDescription:
            "Configure quais atalhos você quer ver aqui, ou peça a permissão de alguma ação.",
          dialogTitle: "Configurar atalhos",
          dialogDescription: "Escolha quais atalhos aparecem no seu dashboard.",
          save: "Salvar",
          saving: "Salvando...",
          cancel: "Cancelar",
        },
      },
    },
    permissions: {
      groups: {
        admins: "Admins",
        roles: "Papéis",
        audit: "Auditoria",
        store: "Loja",
        other: "Outras",
      },
    },
    auditEvents: {
      // Compartilhado entre o feed resumido do dashboard e a tela de
      // auditoria completa — nenhum dos dois duplica tradução de tipo de
      // evento (lib/audit-events/).
      detail: {
        panelLabel: "Detalhe do registro",
        selectHint: "Escolha um registro para ver o detalhe e o que mudou.",
        when: "Quando",
        actor: "Quem fez",
        noActor: "O sistema (sem uma conta logada)",
        subject: "Conta afetada",
        reason: "Motivo",
        ip: "Endereço IP",
        userAgent: "Navegador",
        unknown: "Não informado",
        changesTitle: "O que mudou",
        noChanges: "Nenhum campo mudou.",
        metadataTitle: "Dados do evento",
      },
      diff: {
        before: "Antes",
        after: "Depois",
        empty: "vazio",
        masked: {
          added: "Adicionado (o valor fica oculto)",
          changed: "Alterado (o valor fica oculto)",
          removed: "Removido (o valor fica oculto)",
        },
      },
      fields: {
        email_address: "E-mail",
        first_name: "Nome",
        last_name: "Sobrenome",
        phone: "Celular",
        role: "Papel",
        permission: "Permissão",
        name: "Nome",
      },
      filters: {
        trigger: "Filtros",
        searchPlaceholder: "Buscar tipo...",
        eventTypesLabel: "Tipo de evento",
        allTypes: "Todos os tipos",
        noneSelected: "Nenhum tipo selecionado",
        selectedCount: "{{count}} selecionados",
        fromLabel: "De",
        toLabel: "Até",
        fromTimeLabel: "Hora de",
        toTimeLabel: "Hora até",
        clear: "Limpar filtros",
        actorLabel: "Usuário",
        actorSearchPlaceholder: "Buscar usuário...",
        allActors: "Todos os usuários",
      },
      types: {
        login_succeeded: "Login bem-sucedido",
        login_failed: "Login falhou",
        account_locked: "Conta bloqueada",
        account_unlocked: "Conta desbloqueada",
        logout: "Logout",
        two_factor_enabled: "2FA ativado",
        two_factor_disabled: "2FA desativado",
        two_factor_verified: "2FA verificado",
        two_factor_failed: "2FA falhou",
        recovery_code_used: "Código de recuperação usado",
        password_reset_requested: "Reset de senha solicitado",
        password_reset_completed: "Reset de senha concluído",
        password_verified: "Senha verificada",
        reauthentication_failed: "Reautenticação falhou",
        password_changed: "Senha alterada",
        two_factor_reset_by_admin: "2FA resetado por outro admin",
        store_settings_updated: "Configurações da loja alteradas",
        admin_deleted: "Admin excluído",
        admin_draft_created: "Rascunho de admin criado",
        admin_draft_discarded: "Rascunho de admin descartado",
        admin_draft_published: "Rascunho de admin publicado",
        role_draft_created: "Rascunho de papel criado",
        role_draft_discarded: "Rascunho de papel descartado",
        role_draft_published: "Rascunho de papel publicado",
        record_created: "Registro criado",
        record_updated: "Registro alterado",
        record_destroyed: "Registro excluído",
      },
      descriptions: {
        loginSucceeded: "{{email}} fez login",
        loginFailed: "Tentativa de login falhou para {{email}}",
        loginFailedWithAttempts:
          "Tentativa de login falhou para {{email}} ({{attempt}}ª de {{maxAttempts}} antes do bloqueio)",
        accountLocked:
          "{{email}} teve a conta bloqueada por tentativas de login inválidas",
        accountUnlocked: "{{email}} teve a conta desbloqueada",
        logout: "{{email}} saiu",
        twoFactorEnabled: "{{email}} ativou o 2FA",
        twoFactorDisabled: "{{email}} desativou o 2FA",
        twoFactorVerified: "{{email}} verificou o código do 2FA",
        twoFactorFailed: "{{email}} errou o código do 2FA",
        recoveryCodeUsed: "{{email}} usou um código de recuperação do 2FA",
        passwordResetRequested: "{{email}} solicitou redefinição de senha",
        passwordResetCompleted: "{{email}} redefiniu a senha",
        passwordVerified: "{{email}} confirmou a senha",
        reauthenticationFailed: "{{email}} errou a senha ao reautenticar",
        passwordChanged: "{{email}} trocou a senha",
        twoFactorResetByAdmin: "{{actorEmail}} resetou o 2FA de {{email}}",
        storeSettingsUpdated: "{{actorEmail}} alterou as configurações da loja",
        adminDeleted: "{{actorEmail}} excluiu a conta de {{email}}",
        adminDraftCreatedNew:
          "{{actorEmail}} começou um rascunho de novo admin",
        adminDraftCreatedEdit:
          "{{actorEmail}} começou um rascunho de edição de {{email}}",
        adminDraftDiscardedNew:
          "{{actorEmail}} descartou um rascunho de novo admin",
        adminDraftDiscardedEdit:
          "{{actorEmail}} descartou o rascunho de edição de {{email}}",
        adminDraftPublishedNew:
          "{{actorEmail}} salvou um rascunho como novo admin",
        adminDraftPublishedEdit:
          "{{actorEmail}} salvou o rascunho de edição de {{email}}",
        roleDraftCreatedNew:
          "{{actorEmail}} começou um rascunho de papel novo ({{role}})",
        roleDraftCreatedEdit:
          "{{actorEmail}} começou um rascunho de edição do papel {{role}}",
        roleDraftDiscardedNew:
          "{{actorEmail}} descartou um rascunho de papel novo ({{role}})",
        roleDraftDiscardedEdit:
          "{{actorEmail}} descartou o rascunho de edição do papel {{role}}",
        roleDraftPublishedNew:
          "{{actorEmail}} salvou um rascunho como papel novo ({{role}})",
        roleDraftPublishedEdit:
          "{{actorEmail}} salvou o rascunho de edição do papel {{role}}",
        systemActor: "O sistema",
        record: {
          admin: {
            created: "{{actor}} criou o admin {{label}}",
            updated: "{{actor}} alterou o admin {{label}}",
            deleted: "{{actor}} excluiu o admin {{label}}",
          },
          role: {
            created: "{{actor}} criou o papel {{label}}",
            updated: "{{actor}} alterou o papel {{label}}",
            deleted: "{{actor}} excluiu o papel {{label}}",
          },
          role_permission: {
            created:
              "{{actor}} concedeu a permissão {{label}} ao papel {{secondary}}",
            updated:
              "{{actor}} alterou a permissão {{label}} do papel {{secondary}}",
            deleted:
              "{{actor}} revogou a permissão {{label}} do papel {{secondary}}",
          },
          store_setting: {
            created: "{{actor}} criou as configurações da loja ({{label}})",
            updated: "{{actor}} alterou as configurações da loja ({{label}})",
            deleted: "{{actor}} excluiu as configurações da loja ({{label}})",
          },
        },
      },
      index: {
        title: "Log de auditoria",
        description_one: "{{count}} evento no total",
        description_other: "{{count}} eventos no total",
        searchPlaceholder: "Buscar por e-mail...",
        typeColumn: "Tipo",
        descriptionColumn: "Descrição",
        actorColumn: "Usuário",
        happenedAtColumn: "Quando",
        emptyTitle: "Nenhum evento encontrado",
        emptyDescription: "Tente outra busca ou outro filtro.",
      },
    },
    admins: {
      index: {
        title: "Admins",
        description:
          "Quem acessa o painel, com qual papel e se a conta tem verificação em duas etapas.",
        newButtonLabel: "Novo admin",
        searchPlaceholder: "Buscar por nome, e-mail ou papel...",
        nameColumn: "Nome",
        emailColumn: "E-mail",
        roleColumn: "Papel",
        phoneColumn: "Celular",
        twoFactorColumn: "2FA",
        twoFactorOn: "Ativo",
        twoFactorOff: "Pendente",
        lastAccessColumn: "Último acesso",
        neverAccessed: "Nunca",
        accountColumn: "Conta",
        accountActive: "Ativa",
        accountBlocked: "Bloqueada",
        blocked: "Bloqueada",
        metricTotal: "total",
        metricTwoFactor: "com 2FA",
        metricBlocked: "bloqueados",
        tabsLabel: "Situação dos admins",
        tabs: {
          all: "Todos",
          active: "Ativos",
          blocked: "Bloqueados",
          no_two_factor: "Sem 2FA",
          draft: "Rascunhos",
        },
        shownOfTotal: "{{shown}} de {{total}}",
        activityTitle: "Atividade",
        activityEmpty: "Nenhuma atividade registrada.",
        editLink: "Editar",
        emptyTitle: "Nenhum admin encontrado",
        emptyDescription: "Tente outra busca ou crie um admin novo.",
      },
      lastAccess: {
        now: "agora",
        minutes_one: "há {{count}} min",
        minutes_other: "há {{count}} min",
        hours_one: "há {{count}} h",
        hours_other: "há {{count}} h",
        yesterday: "ontem",
        days_one: "há {{count}} dia",
        days_other: "há {{count}} dias",
        weeks_one: "há {{count}} semana",
        weeks_other: "há {{count}} semanas",
        months_one: "há {{count}} mês",
        months_other: "há {{count}} meses",
      },
      filters: {
        role: "Papel",
        twoFactor: "2FA",
        clear: "Limpar",
        clearAll: "Limpar filtros",
        noRoles: "Nenhuma opção disponível",
      },
      draft: {
        badge: "Rascunho",
        saving: "Salvando rascunho…",
        saved: "Rascunho salvo",
        bannerTitle: "Rascunho não salvo",
        bannerDetail: "{{author}} · {{when}}",
        authorUnknown: "Conta removida",
        bannerHint:
          "O que está na tela vem do rascunho; só vale depois de salvar.",
        discard: "Descartar rascunho",
        kindNew: "Novo admin",
        kindEdit: "Edição",
        untitled: "Sem nome",
        authorColumn: "Autor",
        updatedColumn: "Atualizado",
        continue: "Continuar",
        discardConfirmTitle: "Descartar este rascunho?",
        discardConfirmDescription:
          "O que foi digitado nele será perdido. Se for a edição de um admin, os dados salvos continuam como estão.",
        discardConfirmButton: "Descartar",
        cancel: "Cancelar",
        emptyTitle: "Nenhum rascunho",
        emptyDescription:
          "Os formulários de admin salvam o que você digita sozinhos; o que não for salvo de vez aparece aqui.",
      },
      new: {
        title: "Novo admin",
        firstNameLabel: "Nome",
        firstNameRequired: "Informe o nome",
        lastNameLabel: "Sobrenome",
        lastNameRequired: "Informe o sobrenome",
        phoneLabel: "Celular (opcional)",
        phoneInvalid: "Informe um celular válido (DDD + 9 dígitos)",
        emailLabel: "E-mail",
        emailRequired: "Informe o e-mail",
        passwordLabel: "Senha",
        passwordRequired: "Informe a senha",
        passwordConfirmationLabel: "Confirme a senha",
        passwordConfirmationRequired: "A confirmação de senha é obrigatória",
        passwordMismatch: "As senhas não coincidem",
        roleLabel: "Papel",
        rolePlaceholder: "Selecione um papel",
        roleRequired: "O papel é obrigatório",
        changeReasonLabel: "Motivo da criação",
        changeReasonRequired: "Informe o motivo da criação",
        submit: "Criar admin",
        submitting: "Criando...",
        backToList: "Voltar pra lista",
        description:
          "Crie o acesso, escolha o papel e defina uma senha inicial. A pessoa pode trocá-la depois.",
        identityTitle: "Identidade",
        identityHint: "Como a pessoa aparece no painel e na auditoria.",
        phoneHint: "DDD + 9 + 8 dígitos, só números. Armazenado criptografado.",
        accessTitle: "Acesso",
        accessHint: "O papel define o que a pessoa pode fazer no painel.",
        reasonTitle: "Motivo",
        reasonHint:
          "Obrigatório. Fica registrado na auditoria junto com quem fez a alteração.",
        saveBarLabel: "Criar admin",
        dirtyLabel: "Novo admin ainda não criado",
        cleanLabel: "Todos os campos, exceto celular, são obrigatórios",
        discard: "Limpar",
      },
      edit: {
        title: "Editar admin",
        firstNameLabel: "Nome",
        firstNameRequired: "Informe o nome",
        lastNameLabel: "Sobrenome",
        lastNameRequired: "Informe o sobrenome",
        phoneLabel: "Celular (opcional)",
        phoneInvalid: "Informe um celular válido (DDD + 9 dígitos)",
        emailLabel: "E-mail",
        emailRequired: "Informe o e-mail",
        roleLabel: "Papel",
        rolePlaceholder: "Selecione um papel",
        roleRequired: "O papel é obrigatório",
        changeReasonLabel: "Motivo da alteração",
        changeReasonRequired: "Informe o motivo da alteração",
        submit: "Salvar alterações",
        submitting: "Salvando...",
        resetTwoFactorButton: "Resetar 2FA",
        resetTwoFactorConfirmTitle: "Resetar 2FA desse admin?",
        resetTwoFactorConfirm:
          "Isso desativa o 2FA desse admin agora, forçando reconfiguração no próximo login. Continuar?",
        backToList: "Voltar pra lista",
        selfNote: "esta é a sua conta",
        identityTitle: "Identidade",
        identityHint: "Como a pessoa aparece no painel e na auditoria.",
        phoneHint: "DDD + 9 + 8 dígitos, só números. Armazenado criptografado.",
        accessTitle: "Acesso",
        accessHint: "O papel define o que a pessoa pode fazer no painel.",
        reasonTitle: "Motivo",
        reasonHint:
          "Obrigatório. Fica registrado na auditoria junto com quem fez a alteração.",
        saveBarLabel: "Salvar alterações",
        dirtyLabel: "Alterações não salvas",
        cleanLabel: "Nenhuma alteração pendente",
        discard: "Descartar",
        securityTitle: "Segurança",
        securityHint:
          "Ações sobre o acesso desta pessoa. Todas ficam registradas na auditoria.",
        resetTwoFactorTitle: "Resetar 2FA",
        resetTwoFactorHint:
          "Desativa a verificação em duas etapas para que {{name}} configure de novo.",
        resetBlockedSelf: "Você não pode resetar o 2FA da própria conta.",
        resetBlockedPending: "O 2FA desta conta já está pendente.",
        deleteTitle: "Excluir admin",
        deleteHint:
          "Remove o acesso de forma permanente. O histórico de auditoria é mantido.",
        deleteBlockedSelf: "Você não pode excluir a própria conta.",
        deleteBlockedLastOwner:
          "Este é o último owner: o painel não pode ficar sem uma conta owner.",
      },
      destroy: {
        deleteButton: "Excluir",
        dialogTitle: "Excluir esse admin?",
        dialogDescription:
          "Isso exclui a conta permanentemente. O histórico de auditoria continua existindo, sem a conta associada. Confirme com a senha atual e o motivo.",
        passwordLabel: "Sua senha atual",
        passwordRequired: "Informe a senha atual",
        changeReasonLabel: "Motivo da exclusão",
        changeReasonRequired: "Informe o motivo da exclusão",
        submit: "Excluir admin",
        submitting: "Excluindo...",
      },
    },
    roles: {
      index: {
        title: "Papéis",
        description:
          "O que cada papel pode fazer no painel e quantas pessoas o têm.",
        metricRoles: "papéis",
        metricPermissions: "permissões",
        newButtonLabel: "Novo papel",
        searchPlaceholder: "Buscar por nome...",
        listLabel: "Papéis",
        tabsLabel: "Papéis e rascunhos",
        tabs: { all: "Papéis", draft: "Rascunhos" },
        permissionsCount_one: "{{count}} permissão",
        permissionsCount_other: "{{count}} permissões",
        adminsCount_one: "{{count}} admin",
        adminsCount_other: "{{count}} admins",
        emptyTitle: "Nenhum papel encontrado",
        emptyDescription: "Tente outra busca ou crie um papel novo.",
      },
      detail: {
        panelLabel: "Detalhe do papel",
        selectHint: "Escolha um papel para ver o que ele pode fazer.",
        immutable: "Imutável",
        ownerNote:
          "O papel owner sempre tem toda permissão existente e não pode ser alterado.",
        permissionsTitle: "Permissões",
        granted: "Concedida",
        notGranted: "Não concedida",
        adminsTitle: "Admins com este papel",
        adminsEmpty: "Nenhum admin tem este papel.",
        adminsCountOnly_one: "{{count}} admin tem este papel.",
        adminsCountOnly_other: "{{count}} admins têm este papel.",
      },
      draft: {
        badge: "Rascunho",
        saving: "Salvando rascunho…",
        saved: "Rascunho salvo",
        bannerTitle: "Rascunho não salvo",
        bannerDetail: "{{author}} · {{when}}",
        bannerHint:
          "O que está na tela vem do rascunho; só vale depois de salvar.",
        authorUnknown: "Conta removida",
        discard: "Descartar rascunho",
        untitled: "Papel sem nome",
        kindNew: "Papel novo",
        kindEdit: "Edição",
        continue: "Continuar",
        listLabel: "Rascunhos de papel",
        emptyTitle: "Nenhum rascunho",
        emptyDescription:
          "O que for digitado no editor de papel e não for salvo aparece aqui.",
        discardConfirmTitle: "Descartar este rascunho?",
        discardConfirmDescription:
          "O que foi digitado será apagado. O papel salvo não muda.",
        discardConfirmButton: "Descartar",
        cancel: "Cancelar",
      },
      editor: {
        newTitle: "Novo papel",
        nameLabel: "Nome",
        nameRequired: "Informe o nome do papel",
        permissionsLabel: "Permissões",
        changeReasonLabel: "Motivo da alteração",
        createReasonLabel: "Motivo da criação",
        changeReasonRequired: "Informe o motivo",
        saveBarLabel: "Salvar papel",
        dirtyLabel: "Alterações não salvas",
        cleanLabel: "Nenhuma alteração pendente",
        submit: "Salvar alterações",
        submitNew: "Criar papel",
        submitting: "Salvando...",
        discard: "Descartar",
        leaveConfirm:
          "Há alterações não salvas neste papel. Sair mesmo assim e perdê-las?",
      },
      destroy: {
        sectionTitle: "Excluir papel",
        sectionHint:
          "Exclui o papel de vez. Só é possível quando nenhum admin o tem.",
        blockedByAdmins_one:
          "{{count}} admin ainda tem este papel. Troque o papel dele antes de excluir.",
        blockedByAdmins_other:
          "{{count}} admins ainda têm este papel. Troque o papel deles antes de excluir.",
        button: "Excluir papel",
        dialogTitle: "Excluir o papel {{name}}?",
        dialogDescription:
          "Esta ação não pode ser desfeita. Informe o motivo para ficar registrado na auditoria.",
        changeReasonLabel: "Motivo da exclusão",
        changeReasonRequired: "Informe o motivo da exclusão",
        submit: "Excluir papel",
        submitting: "Excluindo...",
      },
    },
    session: {
      new: {
        title: "Entrar",
        description: "Acesse o painel administrativo da loja.",
        emailLabel: "E-mail",
        passwordLabel: "Senha",
        emailRequired: "Informe o e-mail",
        passwordRequired: "Informe a senha",
        rememberMeLabel: "Lembrar de mim",
        rememberMeShort: "Sem marcar, a sessão dura 24 horas.",
        rememberMeLong:
          "Mantém você conectado por 30 dias neste dispositivo, não recomendado em computadores compartilhados.",
        submit: "Entrar",
        submitting: "Entrando...",
        forgotPassword: "Esqueci minha senha",
      },
    },
    password: {
      new: {
        title: "Esqueci minha senha",
        description:
          "Informe o e-mail da sua conta e enviaremos as instruções para criar uma nova senha.",
        emailLabel: "E-mail",
        emailRequired: "Informe o e-mail",
        submit: "Enviar instruções",
        submitting: "Enviando...",
        backToLogin: "Voltar pro login",
      },
      edit: {
        title: "Nova senha",
        description:
          "Escolha uma senha nova para a sua conta de administrador.",
        passwordLabel: "Nova senha",
        passwordConfirmationLabel: "Confirme a nova senha",
        passwordRequired: "Informe a nova senha",
        passwordConfirmationRequired: "A confirmação de senha é obrigatória",
        passwordMismatch: "As senhas não coincidem",
        submit: "Redefinir senha",
        submitting: "Redefinindo...",
      },
    },
    twoFactorAuthentication: {
      new: {
        title: "Verificação em duas etapas",
        description:
          "Digite o código do seu aplicativo autenticador ou um código de recuperação.",
        codeLabel: "Código",
        codeHint: "6 dígitos do app, ou um código de recuperação.",
        codeRequired: "Informe o código",
        submit: "Verificar",
        submitting: "Verificando...",
      },
    },
    twoFactor: {
      new: {
        title: "Configurar autenticação de dois fatores",
        description:
          "Escaneie o QR code com seu aplicativo autenticador (Google Authenticator, Authy, etc.) e digite o código gerado pra confirmar.",
        qrCodeInstructions:
          "Não consegue escanear? Digite o código manualmente no app:",
        afterConfirmInfo:
          "Depois de confirmar, você recebe 10 códigos de recuperação de uso único — guarde-os num lugar seguro.",
        codeLabel: "Código de confirmação",
        codeRequired: "Informe o código",
        submit: "Ativar",
        submitting: "Ativando...",
      },
      recoveryCodes: {
        title: "Guarde seus códigos de recuperação",
        description:
          "Use um desses códigos pra entrar se você perder acesso ao seu aplicativo autenticador. Cada código só pode ser usado uma vez.",
        warning:
          "Esses códigos não aparecem de novo depois que você sair desta página.",
        copy: "Copiar",
        copied: "Copiado!",
        downloadTxt: "Baixar .txt",
        downloadImage: "Salvar como imagem",
        continueButton: "Continuar",
      },
    },
    profile: {
      title: "Perfil",
      description: "Segurança da sua conta e troca de senha.",
      tabs: {
        twoFactor: "Dois fatores",
        changePassword: "Trocar senha",
      },
      currentPasswordLabel: "Senha atual",
      currentPasswordRequired: "Informe a senha atual",
      passwordLabel: "Nova senha",
      passwordRequired: "Informe a nova senha",
      passwordConfirmationLabel: "Confirme a nova senha",
      passwordConfirmationRequired: "A confirmação de senha é obrigatória",
      passwordMismatch: "As senhas não coincidem",
      submit: "Trocar senha",
      submitting: "Trocando...",
      twoFactorEnabled: "Ativa",
      twoFactorDisabled: "Inativa",
      enableTwoFactorLink: "Ativar",
      disableTwoFactorPasswordLabel: "Senha atual pra desativar",
      disableTwoFactorPasswordRequired: "Informe a senha atual",
      disableTwoFactorSubmit: "Desativar",
      disableTwoFactorSubmitting: "Desativando...",
    },
    designSystem: {
      title: "Galeria de design",
      description:
        "Tokens, componentes e estados reais do painel, para ver e testar nos dois temas.",
      loading: "Carregando a galeria…",
      nav: "Seções da galeria",
      controls: {
        title: "Controles",
        theme: "Tema",
        reducedMotion: "Simular movimento reduzido",
        reducedMotionHint:
          "Desliga as animações de transformação do Motion dentro da galeria. Os efeitos que seguem a preferência do sistema dependem da configuração do sistema operacional.",
      },
      groups: {
        tokens: "Tokens",
        components: "Componentes",
        motion: "Movimento",
        loading: "Carregamento",
      },
      sections: {
        variants: "Variantes",
        sizes: "Tamanhos",
        states: "Estados",
      },
      states: {
        default: "Padrão",
        disabled: "Desabilitado",
        loading: "Carregando",
        invalid: "Com erro",
        checked: "Marcado",
        unchecked: "Desmarcado",
      },
      pageHeader: {
        hero: "Hero (dashboard)",
        list: "Lista, com métricas e abas",
        form: "Formulário, com botão voltar e selo",
        minimal: "Mínimo: só ícone e título",
      },
      demo: {
        commandPalette: {
          open: "Abrir a paleta de comandos",
          note: "Abre também por ⌘K ou Ctrl K em qualquer tela do painel e pelo botão de busca da barra lateral. Lista só as páginas e ações que a permissão da conta abre, filtra sem diferenciar acento e se usa só com o teclado (setas, Início, Fim, Enter e Esc).",
        },
        shortcuts: {
          button: "Novo admin",
          note: "As teclas vêm da conta (G leva a uma página, N cria algo) e a dica aparece por 1,6s depois do prefixo. Nunca dispara dentro de um campo de texto, com um diálogo aberto ou com os atalhos desligados.",
        },
        cursor: {
          normal: "Normal",
          clickable: "Sobre clicável",
          pressed: "Pressionado",
          pressedClickable: "Pressionado sobre clicável",
          text: "Sobre campo de texto",
          textValue: "Cursor nativo",
          note: "O cursor personalizado vale em todo o painel, só com ponteiro fino. Sobre campos de texto o cursor nativo volta, e com contraste forçado ou movimento reduzido ele não atrapalha (o anel acompanha sem inércia).",
        },
        headerHeroTitle: "Bom dia, Ana",
        headerHeroDescription: "Visão operacional da loja.",
        headerListTitle: "Admins",
        headerListDescription:
          "Quem acessa o painel, com qual papel e se a conta está protegida por 2FA.",
        headerFormTitle: "Novo admin",
        metricTotal: "total",
        metricProtected: "com 2FA",
        metricBlocked: "bloqueados",
        draft: "Rascunho",
        save: "Salvar",
        saving: "Salvando…",
        cancel: "Cancelar",
        remove: "Excluir",
        add: "Adicionar",
        name: "Nome",
        email: "E-mail",
        emailRequired: "Informe o e-mail",
        sample: "Texto de exemplo",
        numbers: "0123456789",
        longSample:
          "A rápida raposa marrom salta sobre o cão preguiçoso, e o vento leva cada palavra para longe.",
        placeholder: "Escolha uma opção",
        optionA: "Opção A",
        optionB: "Opção B",
        optionC: "Opção C",
        noticeMessage: "Alterações salvas com sucesso.",
        alertMessage: "Não foi possível salvar. Tente de novo.",
        cardTitle: "Título do cartão",
        cardBody: "Conteúdo do cartão com o texto de apoio.",
        emptyTitle: "Nada por aqui ainda",
        emptyDescription: "Quando houver itens, eles aparecem nesta lista.",
        linkLabel: "Link de exemplo",
        tabOne: "Geral",
        tabTwo: "Segurança",
        tabThree: "Avisos",
        tabOneContent: "Conteúdo da aba Geral.",
        tabTwoContent: "Conteúdo da aba Segurança.",
        tabThreeContent: "Conteúdo da aba Avisos.",
        separatorAbove: "Acima",
        separatorBelow: "Abaixo",
        avatarName: "Maria Souza",
        glowHint: "Passe o mouse: o brilho e a borda acesa seguem o cursor.",
        toggleLoading: "Alternar carregando e pronto",
        stable: "estável",
        simulateStart: "Simular navegação",
        simulateFinish: "Concluir navegação",
        bootLabel: "Carregando painel…",
        periodLabel: "Período",
        modeLabel: "Modo",
        update: "Atualizar",
        replay: "Repetir",
        sparklineLabel: "Tendência dos últimos sete dias",
        ribbonsHint:
          "Passe o mouse: as fitas de luz se curvam na direção do cursor.",
        tiltHint: "Passe o mouse: o cartão inclina na direção do cursor.",
        open: "Abrir",
        close: "Concluir",
        show: "Mostrar",
        hover: "Passe o mouse",
        search: "Buscar…",
        time: "00:00",
        role: "Papel",
        dialogTitle: "Título do diálogo",
        dialogDescription:
          "Descrição que o leitor de tela anuncia com o diálogo.",
        confirmTitle: "Confirmar ação",
        confirmDescription: "Esta ação não pode ser desfeita.",
        confirm: "Confirmar",
        drawerTitle: "Detalhe do item",
        drawerBody:
          "Conteúdo do painel lateral, que vira folha inferior no celular.",
        menuTrigger: "Ações do item",
        menuLabel: "Ações",
        menuEdit: "Editar",
        popoverBody: "Conteúdo do popover, ancorado ao gatilho.",
        tooltipText: "Texto de apoio do tooltip",
        multiLabel: "Opções",
        selectedCount_one: "{{count}} selecionada",
        selectedCount_other: "{{count}} selecionadas",
        generatedEmpty: "Nenhuma senha gerada ainda.",
        previewAlt: "Pré-visualização da imagem",
        dropzoneInstructions:
          "Arraste uma imagem ou clique para escolher (PNG ou JPEG, até 2 MB).",
        invalidType: "Tipo de arquivo não aceito.",
        tooLarge: "Arquivo maior que 2 MB.",
        person1: "Maria Souza",
        person2: "João Lima",
        person3: "Ana Costa",
        role1: "Proprietário",
        role2: "Suporte",
        statLabel: "Total de admins",
        statDelta: "+1 esta semana",
        statEmpty: "Sem dados",
        statError: "Não foi possível carregar",
        timelineLogin: "ana@example.com entrou no painel",
        timelineFailed: "Tentativa de login com senha incorreta",
        timelineLocked: "A conta de ana@example.com foi bloqueada",
        sectionIdentity: "Identidade",
        sectionIdentityHint: "Como o item aparece nas listas e nos registros.",
        sectionAccess: "Acesso",
        sectionAccessBody: "Seção sem explicação lateral: só os campos.",
        field_one: "Primeiro campo",
        field_two: "Segundo campo",
        field_three: "Terceiro campo",
        field_four: "Quarto campo",
        saveBarLabel: "Salvar alterações",
        unsavedChanges: "Alterações não salvas",
        allSaved: "Tudo salvo",
        discard: "Descartar",
        role3: "Financeiro",
        status: "Situação",
        clear: "Limpar",
        noOptions: "Nenhuma opção disponível",
        chipInactive: "inativo",
        chipActive: "ativo",
      },
      switchStates: {
        unchecked: "Desligado",
        checked: "Ligado",
        disabled: "Desabilitado",
        disabledChecked: "Desabilitado ligado",
      },
      colors: {
        light: "Tema claro",
        dark: "Tema escuro",
        token: "Token",
        value: "Valor",
        contrast: "Contraste sobre superfície",
        textLevel: "Texto (4,5:1)",
        interfaceLevel: "Interface (3:1)",
        decorative: "Decorativo",
        swatch: "Amostra",
      },
      typography: {
        families: "Famílias",
        scale: "Escala atual",
        weights: "Pesos",
        tabular: "Números tabulares",
        proportional: "Sem tabular",
        sans: "Geist (interface)",
        mono: "Geist Mono (técnico)",
      },
      glass: {
        over: "Cartão de vidro sobre um fundo colorido",
        title: "Texto principal sobre o vidro",
        muted: "Texto secundário, lido através do desfoque.",
        subtle: "Texto terciário, o de menor contraste.",
        worstCase: "pior caso do fundo",
        onGlass: "Sobre o vidro",
        onSolid: "Sobre a cor sólida",
      },
      radiiShadows: {
        radii: "Raios",
        shadows: "Sombras",
      },
      entries: {
        colors: {
          title: "Cores",
          description:
            "Tokens de cor dos dois temas, lidos do tokens.css, com a razão de contraste de cada um sobre a superfície.",
        },
        glass: {
          title: "Vidro",
          description:
            "Superfície translúcida com desfoque, com o contraste do texto medido sobre o pior caso do fundo e a cor sólida de fallback.",
        },
        typography: {
          title: "Tipografia",
          description:
            "Geist para a interface e Geist Mono para o que é técnico, com a escala e os pesos em uso.",
        },
        radiiShadows: {
          title: "Raios e sombras",
          description: "Raios e sombras definidos em tokens.",
        },
        button: {
          title: "Botão",
          description:
            "Intenções, tamanhos e estados. O estado de carregamento mantém a largura do botão.",
        },
        badge: {
          title: "Selo",
          description: "Tons e tamanhos para estado e categoria.",
        },
        banner: {
          title: "Aviso",
          description:
            "Mensagem de confirmação ou de erro, anunciada por leitor de tela.",
        },
        card: {
          title: "Cartão",
          description: "Contêiner de superfície para agrupar conteúdo.",
        },
        avatar: {
          title: "Avatar",
          description: "Iniciais como alternativa quando não há imagem.",
        },
        skeleton: {
          title: "Esqueleto",
          description: "Marcador de carregamento com a forma do conteúdo.",
        },
        separator: {
          title: "Separador",
          description: "Linha divisória horizontal ou vertical.",
        },
        emptyState: {
          title: "Estado vazio",
          description: "Título, orientação e a ação que resolve.",
        },
        link: {
          title: "Link",
          description: "Link de texto com o estilo padrão do painel.",
        },
        field: {
          title: "Campo",
          description:
            "Rótulo, campo e mensagem de erro, com a borda de controle do token field.",
        },
        filterPopover: {
          title: "Chip e popover de filtro",
          description:
            "Chip tracejado que, com opções marcadas, fica sólido com a contagem; abre um popover de opções marcáveis com Limpar, que vira gaveta no celular.",
        },
        formField: {
          title: "Campo de formulário",
          description:
            "O conjunto rótulo, campo e erro ligado ao React Hook Form.",
        },
        pageHeader: {
          title: "Cabeçalho de página",
          description:
            "Tile de ícone, eyebrow em mono, título em degradê, descrição, ações, faixa de métricas e abas; três variantes: hero, lista e formulário (com botão voltar e selo).",
        },
        formSection: {
          title: "Seção de formulário",
          description:
            "Cartão de vidro com título e explicação à esquerda e os campos à direita; uma coluna no celular.",
        },
        saveBar: {
          title: "Barra de salvar",
          description:
            "Barra no fim do formulário, grudada na base da área rolável, com o estado das alterações; nunca cobre o último campo.",
        },
        checkbox: {
          title: "Caixa de seleção",
          description: "Marcada, desmarcada e desabilitada.",
        },
        switch: {
          title: "Interruptor",
          description:
            "Liga e desliga uma opção; o trilho tem borda de campo e, ligado, o acento.",
        },
        select: {
          title: "Seleção",
          description: "Lista de opções com valor controlado.",
        },
        segmentedControl: {
          title: "Controle segmentado",
          description:
            "Escolha de um período ou modo, com polegar que desliza até a opção marcada.",
        },
        statCard: {
          title: "Cartão de métrica",
          description:
            "Rótulo, valor com odômetro, variação e mini-gráfico (só com dado real), com estados de vazio, carregando e erro; brilho e inclinação 3D ao passar o mouse.",
        },
        timeline: {
          title: "Linha do tempo",
          description:
            "Eventos agrupados por dia (Hoje, Ontem), com ícone por tipo, marca do tipo e horário em mono.",
        },
        tabs: {
          title: "Abas",
          description:
            "Navegação entre painéis, com teclado por setas, traço que desliza até a aba ativa e contagem em pílula.",
        },
        dialog: {
          title: "Diálogo",
          description:
            "Janela modal com título, descrição anunciada e foco preso.",
        },
        confirmDialog: {
          title: "Diálogo de confirmação",
          description: "Confirmação de ação, com variante destrutiva.",
        },
        drawer: {
          title: "Gaveta",
          description:
            "Painel lateral para detalhe, que vira folha inferior no celular.",
        },
        dropdownMenu: {
          title: "Menu suspenso",
          description:
            "Menu de ações com rótulo, itens e separador, navegável por teclado.",
        },
        popover: {
          title: "Popover",
          description: "Painel flutuante ancorado a um gatilho.",
        },
        tooltip: {
          title: "Tooltip",
          description:
            "Dica curta ao passar o mouse ou focar, nos quatro lados.",
        },
        toast: {
          title: "Toast",
          description: "Aviso temporário de sucesso ou erro, no canto da tela.",
        },
        multiSelect: {
          title: "Seleção múltipla",
          description: "Lista de opções com busca e resumo da escolha.",
        },
        timeInput: {
          title: "Campo de hora",
          description: "Escolha de horário em HH:mm.",
        },
        dateField: {
          title: "Campo de data",
          description:
            "Gatilho com a data escolhida que abre o calendário do painel; escolher a data marcada de novo a desmarca.",
        },
        dateRangePicker: {
          title: "Intervalo de datas",
          description: "Datas inicial e final, com hora opcional.",
        },
        passwordGenerator: {
          title: "Gerador de senha",
          description: "Senha aleatória configurável.",
        },
        fileDropzone: {
          title: "Área de arquivo",
          description:
            "Envio por arrastar ou clicar, com validação de tipo e tamanho.",
        },
        dataTable: {
          title: "Tabela de dados",
          description: "Ordenação, estado de carregamento e estado vazio.",
        },
        glowSurface: {
          title: "Brilho que segue o cursor",
          description:
            "Preenchimento e borda acesa que acompanham o ponteiro sobre a superfície.",
        },
        tiltSurface: {
          title: "Inclinação 3D",
          description:
            "A superfície inclina na direção do ponteiro e volta com uma mola leve.",
        },
        magnetic: {
          title: "Botão magnético",
          description: "O conteúdo é puxado levemente na direção do ponteiro.",
        },
        commandPalette: {
          title: "Paleta de comandos",
          description:
            "Diálogo com busca (⌘K) para ir a uma página ou executar uma ação, filtrado pela permissão da conta.",
        },
        keyboardShortcuts: {
          title: "Atalhos de teclado",
          description:
            "Dica da sequência (G e N) e selo da tecla no botão; as teclas e as páginas são escolhidas por conta.",
        },
        errorPage: {
          title: "Páginas de erro",
          description:
            "404 e 403 dentro do painel e 500 em tela cheia, com o numeral em gradiente atrás do texto, que acompanha o ponteiro; mostram as telas sugeridas, a permissão exigida ou o código do erro, que se copia.",
        },
        customCursor: {
          title: "Cursor personalizado",
          description:
            "Ponto com brilho de acento e anel que segue com inércia, em quatro estados; sobre campo de texto o cursor nativo volta.",
        },
        shineSweep: {
          title: "Brilho varrendo",
          description:
            "Faixa de luz que atravessa o botão ao passar o mouse ou focar.",
        },
        odometer: {
          title: "Odômetro",
          description:
            "Número que rola dígito a dígito até o valor final; o leitor de tela lê o valor, não a rolagem.",
        },
        sparkline: {
          title: "Mini-gráfico",
          description:
            "Linha e área que se revelam ao entrar na tela, com o ponto final pulsando.",
        },
        lightRibbons: {
          title: "Fitas de luz",
          description:
            "Fitas ondulantes só na metade direita do cabeçalho, que se curvam na direção do cursor.",
        },
        staggerBlur: {
          title: "Entrada escalonada",
          description:
            "Itens que entram em cascata, subindo, ganhando escala e saindo do desfoque.",
        },
        spinner: {
          title: "Spinner",
          description:
            "Anel em gradiente na cor corrente, em três tamanhos; com rótulo vira status para o leitor de tela.",
        },
        skeletonLayout: {
          title: "Skeleton em layout",
          description:
            "Blocos com a forma do conteúdo real e varredura de luz; o contêiner leva aria-busy até o conteúdo chegar.",
        },
        progressBar: {
          title: "Barra de progresso",
          description:
            "Barra fina no topo durante a troca de página; só aparece depois de um atraso mínimo.",
        },
        bootScreen: {
          title: "Tela de carregamento inicial",
          description:
            "Marca pulsando e anel orbitando, exibidos em HTML e CSS puros antes do JavaScript carregar.",
        },
      },
    },
    storeSettings: {
      edit: {
        title: "Configurações da loja",
        description: "Nome e logo exibidos pro cliente e no painel.",
        nameLabel: "Nome da loja",
        nameTooLong: "O nome não pode passar de 100 caracteres",
        logoLabel: "Logo",
        currentLogoAlt: "Logo atual da loja",
        logoInstructions:
          "Arraste uma imagem aqui ou clique para selecionar (PNG, JPEG ou SVG, até 2MB)",
        logoCancelSelection: "Cancelar seleção",
        logoInvalidType: "O arquivo precisa ser PNG, JPEG ou SVG",
        logoTooLarge: "O arquivo não pode passar de 2MB",
        changeReasonLabel: "Motivo da alteração",
        changeReasonRequired: "Informe o motivo da alteração",
        submit: "Salvar alterações",
        submitting: "Salvando...",
      },
    },
  },
} as const;
