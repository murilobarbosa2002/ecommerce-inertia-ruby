module AdminPanel
  class RolesController < AdminPanel::BaseController
    require_permission :manage_roles

    OPEN_ROLE_ADMINS_LIMIT = 20

    def index
      return index_drafts if params[:roles_status] == "draft"

      result = Roles::Search.call(
        query: params[:roles_search],
        sort: params[:roles_sort],
        direction: params[:roles_direction],
        page: params[:roles_page]
      )

      opened = opened_role
      drafted_ids = RoleDraft.where(role_id: result.roles.map(&:id)).pluck(:role_id).to_set
      creating = params[:roles_open] == "new"

      render inertia: "Admin/Roles/Index", props: {
        roles: {
          kind: "roles",
          records: result.roles.map { |role| role_list_json(role, result.admins_count, drafted_ids) },
          page: result.page,
          total_pages: result.total_pages,
          total_count: result.total_count
        },
        counts: counts_json,
        creating: creating,
        permissions: permissions_json,
        open_role: opened_role_json(opened),
        draft: draft_json(open_draft(opened, creating))
      }
    end

    def create
      role = Role.new(role_params)

      if role.save
        publish_draft(RoleDraft.for_new_role.find_by(id: params[:draft_id]))
        redirect_to admin_roles_path(roles_open: role.id), notice: I18n.t("admin.roles.create.success")
      else
        redirect_to admin_roles_path(roles_open: "new"), alert: role.errors.full_messages.to_sentence
      end
    end

    def update
      role = Role.find(params[:id])
      return reject_owner(role) if role.owner?

      if role.update(role_params)
        publish_draft(RoleDraft.find_by(role_id: role.id))
        redirect_to admin_roles_path(roles_open: role.id), notice: I18n.t("admin.roles.update.success")
      else
        redirect_to admin_roles_path(roles_open: role.id), alert: role.errors.full_messages.to_sentence
      end
    end

    def destroy
      role = Role.find(params[:id])
      return reject_owner(role) if role.owner?

      role.change_reason = params[:change_reason]
      if role.destroy
        redirect_to admin_roles_path, notice: I18n.t("admin.roles.destroy.success")
      else
        redirect_to admin_roles_path(roles_open: role.id), alert: role.errors.full_messages.to_sentence
      end
    end

    private

    def role_list_json(role, admins_count, drafted_ids)
      role_json(role).merge(admins_count: admins_count.fetch(role.id, 0), has_draft: drafted_ids.include?(role.id))
    end

    def counts_json
      { roles: Role.count, permissions: Permission.count, drafts: RoleDraft.count }
    end

    # Aba "Rascunhos": as linhas são rascunhos, não papéis (docs/adr/0062).
    def index_drafts
      result = RoleDrafts::Search.call(query: params[:roles_search], page: params[:roles_page])

      render inertia: "Admin/Roles/Index", props: {
        roles: {
          kind: "drafts",
          records: result.drafts.map { |draft| draft_json(draft) },
          page: result.page,
          total_pages: result.total_pages,
          total_count: result.total_count
        },
        counts: counts_json,
        creating: false,
        permissions: permissions_json,
        open_role: nil,
        draft: nil
      }
    end

    # Rascunho a mostrar no editor: o do papel aberto, ou, no papel novo, o
    # pedido por ?draft=ID (continuar o de outra pessoa, vindo da aba) ou o do
    # próprio admin logado.
    def open_draft(opened, creating)
      return RoleDraft.find_by(role_id: opened.id) if opened && !opened.owner?
      return nil unless creating

      scope = RoleDraft.for_new_role
      return scope.find_by(id: params[:draft]) if params[:draft].present?

      scope.find_by(author_id: Current.admin.id)
    end

    def draft_json(draft)
      return nil unless draft

      {
        id: draft.id,
        kind: draft.kind,
        role_id: draft.role_id,
        role_name: draft.role&.name,
        name: draft.name,
        permission_ids: draft.permission_ids,
        change_reason: draft.change_reason,
        author_name: draft.author&.then { |author| "#{author.first_name} #{author.last_name}".strip },
        updated_at: draft.updated_at.iso8601
      }
    end

    def publish_draft(draft)
      RoleDrafts::Remove.call(draft: draft, reason: :published, request: request) if draft
    end

    # O owner nunca é alterado nem excluído, nem por requisição direta
    # (docs/adr/0061): a interface esconde as ações, mas a regra é do servidor.
    def reject_owner(role)
      redirect_to admin_roles_path(roles_open: role.id), alert: I18n.t("admin.roles.owner_immutable")
    end

    # Detalhe aberto pela URL (?roles_open=ID). Os admins do papel só saem para
    # quem também pode gerenciar admins (manage_admins); sem a permissão vai só
    # a contagem, para o detalhe do papel não listar pessoas a quem não deveria.
    def opened_role
      Role.includes(:permissions).find_by(id: params[:roles_open]) if params[:roles_open].present?
    end

    def opened_role_json(role)
      return nil unless role

      role_json(role).merge(
        admins_count: role.admins.count,
        admins: opened_role_admins(role)
      )
    end

    def opened_role_admins(role)
      return nil unless Current.admin.role.permission?("manage_admins")

      role.admins.order(:first_name, :last_name).limit(OPEN_ROLE_ADMINS_LIMIT).map do |admin|
        { id: admin.id, name: "#{admin.first_name} #{admin.last_name}".strip, email_address: admin.email_address }
      end
    end

    def role_json(role)
      {
        id: role.id,
        name: role.name,
        permission_ids: role.permissions.map(&:id),
        permission_keys: role.permissions.map(&:key),
        immutable: role.owner?
      }
    end

    def permissions_json
      Permission.order(:key).map { |permission| { id: permission.id, key: permission.key, description: permission.description } }
    end

    def role_params
      params.permit(:name, :change_reason, permission_ids: [])
    end
  end
end
