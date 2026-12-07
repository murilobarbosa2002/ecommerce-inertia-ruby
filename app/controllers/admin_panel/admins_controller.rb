module AdminPanel
  class AdminsController < AdminPanel::BaseController
    require_permission :manage_admins
    require_permission :reset_two_factor, only: :reset_two_factor
    require_permission :delete_admin, only: :destroy

    RECENT_ACTIVITY_LIMIT = 5

    def index
      return index_drafts if params[:admins_status] == "draft"

      result = Admins::Search.call(
        query: params[:admins_search],
        sort: params[:admins_sort],
        direction: params[:admins_direction],
        page: params[:admins_page],
        role_ids: csv_param(:admins_roles),
        two_factor: csv_param(:admins_two_factor),
        status: params[:admins_status]
      )
      opened = opened_admin
      drafted_ids = AdminDraft.where(admin_id: result.admins.map(&:id)).pluck(:admin_id).to_set

      render inertia: "Admin/Admins/Index", props: {
        admins: {
          kind: "admins",
          records: result.admins.map { |admin| admin_list_json(admin, result.last_login_at, drafted_ids) },
          page: result.page,
          total_pages: result.total_pages,
          total_count: result.total_count
        },
        counts: result.counts,
        roles: roles_json,
        open_admin_id: opened&.id,
        activity: opened_activity(opened)
      }
    end

    def new
      render inertia: "Admin/Admins/New", props: { roles: roles_json, draft: draft_json(new_admin_draft) }
    end

    def create
      admin = Admin.new(admin_create_params)

      if admin.save
        publish_draft(AdminDraft.for_new_admin.find_by(id: params[:draft_id]))
        redirect_to admin_admins_path, notice: I18n.t("admin.admins.create.success")
      else
        # alert genérico, não erro por campo (inertia: { errors: ... }) — o
        # frontend não lê usePage().props.errors em lugar nenhum ainda
        # (mesmo padrão já usado em AdminPanel::PasswordsController#update).
        # Zod já valida tudo que o cliente consegue saber sozinho; o único
        # caso que só o servidor pode rejeitar aqui é e-mail duplicado.
        redirect_to new_admin_admin_path, alert: admin.errors.full_messages.to_sentence
      end
    end

    def edit
      admin = Admin.find(params[:id])
      render inertia: "Admin/Admins/Edit", props: {
        admin: edit_admin_json(admin),
        roles: roles_json,
        draft: draft_json(AdminDraft.find_by(admin_id: admin.id))
      }
    end

    def update
      admin = Admin.find(params[:id])

      if admin.update(admin_update_params)
        publish_draft(AdminDraft.find_by(admin_id: admin.id))
        redirect_to admin_admins_path, notice: I18n.t("admin.admins.update.success")
      else
        redirect_to edit_admin_admin_path(admin), alert: admin.errors.full_messages.to_sentence
      end
    end

    def reset_two_factor
      target = Admin.find(params[:id])

      if target == Current.admin
        # Resetar o próprio 2FA por essa rota pularia o fluxo normal de
        # autodesativação (AdminPanel::TwoFactorsController#destroy, que
        # exige reautenticar com a senha) — reset_two_factor é pra agir
        # sobre OUTRO admin, nunca sobre si mesmo.
        redirect_to edit_admin_admin_path(target), alert: I18n.t("admin.admins.reset_two_factor.cannot_reset_self")
        return
      end

      unless target.otp_required_for_login?
        # Mesma guarda já existente em bin/rails admin:disable_two_factor
        # (lib/tasks/admin.rake) — sem ela, clicar resetar num admin que já
        # está sem 2FA "funcionava" silenciosamente (AdminTwoFactor::
        # DisableTwoFactor não valida isso, só zera campos já zerados) e
        # ainda gerava um AuditEvent de reset que nunca aconteceu de fato.
        redirect_to edit_admin_admin_path(target), alert: I18n.t("admin.admins.reset_two_factor.not_enabled")
        return
      end

      AdminTwoFactor::DisableTwoFactor.call(admin: target, request: request, event_type: :two_factor_reset_by_admin)
      redirect_to edit_admin_admin_path(target), notice: I18n.t("admin.admins.reset_two_factor.success")
    end

    def destroy
      target = Admin.find(params[:id])

      if target == Current.admin
        redirect_to edit_admin_admin_path(target), alert: I18n.t("admin.admins.destroy.cannot_delete_self")
        return
      end

      if last_owner?(target)
        redirect_to edit_admin_admin_path(target), alert: I18n.t("admin.admins.destroy.cannot_delete_last_owner")
        return
      end

      unless Current.admin.authenticate(params[:password])
        AdminAuthentication::RecordFailedLoginAttempt.call(
          admin: Current.admin, request: request, event_type: :reauthentication_failed
        )
        redirect_to edit_admin_admin_path(target), alert: I18n.t("admin.admins.destroy.invalid_password")
        return
      end

      destroyed = false
      Admin.transaction do
        # Registrado ANTES do destroy, na mesma transação: admin_id (deste
        # e de todo evento histórico do alvo) vira nulo logo depois, via
        # on_delete: :nullify (docs/adr/0041) — metadata é o único jeito de
        # a auditoria continuar identificando quem foi excluído. Inserir
        # depois do destroy não dá: a FK não existiria mais pra apontar.
        # Envolto na mesma transação do destroy pra nenhum evento sobrar
        # registrado caso o destroy aborte (ex. change_reason em branco).
        AuditEvents::RecordAuditEvent.call(
          event_type: :admin_deleted,
          admin: target,
          request: request,
          metadata: { deleted_admin_email: target.email_address, deleted_admin_role_name: target.role.name }
        )
        target.change_reason = params[:change_reason]
        destroyed = target.destroy
        raise ActiveRecord::Rollback unless destroyed
      end

      if destroyed
        redirect_to admin_admins_path, notice: I18n.t("admin.admins.destroy.success")
      else
        redirect_to edit_admin_admin_path(target), alert: target.errors.full_messages.to_sentence
      end
    end

    private

    def last_owner?(target)
      target.role.name == "owner" && Admin.joins(:role).where(roles: { name: "owner" }).count <= 1
    end

    # Além dos campos do formulário, o que a seção "Segurança" precisa para
    # desabilitar as ações com o motivo certo (as mesmas guardas que o
    # backend aplica em reset_two_factor e destroy).
    def edit_admin_json(admin)
      admin_json(admin).merge(
        two_factor_enabled: admin.otp_required_for_login?,
        is_self: admin == Current.admin,
        last_owner: last_owner?(admin)
      )
    end

    def admin_json(admin)
      {
        id: admin.id,
        email_address: admin.email_address,
        first_name: admin.first_name,
        last_name: admin.last_name,
        phone: admin.phone,
        role_id: admin.role_id,
        role_name: admin.role.name
      }
    end

    # Mesmo racional de activity_event_types_param em DashboardsController:
    # lista separada por vírgula, não array (o qs do Inertia descarta array
    # vazio, indistinguível de "nenhum filtro").
    def csv_param(key)
      params[key].to_s.split(",")
    end

    def admin_list_json(admin, last_login_at, drafted_ids)
      admin_json(admin).merge(
        two_factor_enabled: admin.otp_required_for_login,
        locked: admin.locked_now?,
        has_draft: drafted_ids.include?(admin.id),
        last_login_at: last_login_at[admin.id]&.iso8601
      )
    end

    # Aba "Rascunhos": as linhas são rascunhos, não admins (docs/adr/0060).
    def index_drafts
      result = AdminDrafts::Search.call(query: params[:admins_search], page: params[:admins_page])

      render inertia: "Admin/Admins/Index", props: {
        admins: {
          kind: "drafts",
          records: result.drafts.map { |draft| draft_list_json(draft) },
          page: result.page,
          total_pages: result.total_pages,
          total_count: result.total_count
        },
        counts: Admins::Search.counts,
        roles: roles_json,
        open_admin_id: nil,
        activity: nil
      }
    end

    def draft_list_json(draft)
      draft_json(draft).merge(
        role_name: draft.role&.name,
        admin_email: draft.admin&.email_address
      )
    end

    # Rascunho de "novo admin" a mostrar: o pedido por ?draft=ID (continuar o de
    # outra pessoa, vindo da lista) ou, sem isso, o do próprio admin logado.
    def new_admin_draft
      scope = AdminDraft.for_new_admin
      return scope.find_by(id: params[:draft]) if params[:draft].present?

      scope.find_by(author_id: Current.admin.id)
    end

    def draft_json(draft)
      return nil unless draft

      {
        id: draft.id,
        kind: draft.kind,
        admin_id: draft.admin_id,
        first_name: draft.first_name,
        last_name: draft.last_name,
        email_address: draft.email_address,
        phone: draft.phone,
        role_id: draft.role_id,
        change_reason: draft.change_reason,
        author_name: draft.author&.then { |author| "#{author.first_name} #{author.last_name}".strip },
        updated_at: draft.updated_at.iso8601
      }
    end

    def publish_draft(draft)
      AdminDrafts::Remove.call(draft: draft, reason: :published, request: request) if draft
    end

    # Detalhe aberto pela URL (?admins_open=ID): a atividade só sai para
    # quem já pode ver a Auditoria (view_audit_log), pra o drawer não abrir
    # dado de auditoria a quem não tem a permissão.
    def opened_admin
      Admin.find_by(id: params[:admins_open]) if params[:admins_open].present?
    end

    def opened_activity(opened)
      return nil unless opened && Current.admin.role.permission?("view_audit_log")

      AuditEvent.where(admin_id: opened.id).order(created_at: :desc, id: :desc).limit(RECENT_ACTIVITY_LIMIT)
        .map { |event| { id: event.id, event_type: event.event_type, happened_at: event.created_at.iso8601 } }
    end

    def roles_json
      Role.order(:name).map { |role| { id: role.id, name: role.name } }
    end

    def admin_create_params
      params.permit(
        :email_address, :password, :password_confirmation, :first_name, :last_name, :phone, :role_id, :change_reason
      )
    end

    def admin_update_params
      params.permit(:email_address, :first_name, :last_name, :phone, :role_id, :change_reason)
    end
  end
end
