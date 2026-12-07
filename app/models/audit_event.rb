class AuditEvent < ApplicationRecord
  belongs_to :admin, optional: true
  # Distinto de admin: admin é de quem é o evento (ex. quem perdeu o 2FA);
  # performed_by_admin é quem agiu (ex. quem resetou o 2FA de outro admin).
  # Pra ação de auto-serviço os dois apontam pro mesmo registro — não é
  # redundância incorreta, é consistência: todo evento tem os dois campos
  # preenchidos do mesmo jeito, sem precisar de caso especial pra saber se
  # foi auto-serviço ou não (basta comparar os dois ids).
  belongs_to :performed_by_admin, class_name: "Admin", optional: true

  enum :event_type, {
    login_succeeded: 0,
    login_failed: 1,
    account_locked: 2,
    account_unlocked: 3,
    logout: 4,
    two_factor_enabled: 5,
    two_factor_disabled: 6,
    two_factor_verified: 7,
    two_factor_failed: 8,
    recovery_code_used: 9,
    password_reset_requested: 10,
    password_reset_completed: 11,
    # Senha correta é uma etapa, não o login completo quando 2FA está ativo
    # (login_succeeded fica reservado pro momento em que uma AdminSession
    # de verdade é criada) — separado de propósito pra não misturar "senha
    # bateu" com "logou de fato" no audit log.
    password_verified: 12,
    # Reautenticação (senha de novo) pra confirmar uma ação sensível já
    # autenticada (ex. desativar 2FA) — distinto de login_failed, que é
    # especificamente sobre a tela de login.
    reauthentication_failed: 13,
    # Troca de senha autenticada (tela de perfil, senha atual + nova) —
    # distinto de password_reset_completed (fluxo por token/e-mail, admin
    # nem precisa estar logado), nunca reaproveitado entre os dois.
    password_changed: 14,
    # Admin com a permissão reset_two_factor desativando o 2FA de OUTRO
    # admin (fluxo de recuperação de conta) — distinto de
    # two_factor_disabled (o próprio dono da conta desativando o próprio
    # 2FA), nunca reaproveitado entre os dois mesmo o efeito final sendo
    # idêntico (AdminTwoFactor::DisableTwoFactor).
    two_factor_reset_by_admin: 15,
    # Configuração da loja (nome, logo) alterada — não é sobre a conta de
    # nenhum admin específico (admin fica nil), só performed_by_admin. Um
    # evento só, sempre, independente de qual campo mudou (name e/ou logo)
    # — logo não é atributo rastreado por object_changes do PaperTrail
    # (não é coluna), então este é o único rastro estruturado que diz QUAL
    # campo mudou.
    store_settings_updated: 16,
    # Admin com a permissão delete_admin excluindo a conta de OUTRO admin
    # (docs/adr/0041) — admin aponta pra quem foi excluído, mas vira nulo
    # (on_delete: :nullify) logo depois do destroy, inclusive neste evento;
    # metadata guarda e-mail/papel de quem foi excluído, único jeito de a
    # tela de auditoria continuar identificando o alvo depois disso.
    admin_deleted: 17,
    # Rascunho de admin (docs/adr/0060): criado na primeira gravação, descartado
    # por alguém, ou publicado quando o admin foi salvo de verdade. O autosave
    # não gera evento. metadata guarda draft_id e se era "new" ou "edit".
    admin_draft_created: 18,
    admin_draft_discarded: 19,
    admin_draft_published: 20,
    # Rascunho de papel (docs/adr/0062): mesmas regras do rascunho de admin.
    # metadata guarda draft_id, "new" ou "edit" e o nome do papel.
    role_draft_created: 21,
    role_draft_discarded: 22,
    role_draft_published: 23
  }

  validates :event_type, presence: true
end
