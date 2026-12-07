module AdminPanel
  class RolesController < AdminPanel::BaseController
    require_permission :manage_roles

    OPEN_ROLE_ADMINS_LIMIT = 20

    def index
      result = Roles::Search.call(
        query: params[:roles_search],
        sort: params[:roles_sort],
        direction: params[:roles_direction],
        page: params[:roles_page]
      )

      opened = opened_role

      render inertia: "Admin/Roles/Index", props: {
        roles: {
          records: result.roles.map { |role| role_json(role).merge(admins_count: result.admins_count.fetch(role.id, 0)) },
          page: result.page,
          total_pages: result.total_pages,
          total_count: result.total_count
        },
        counts: { roles: Role.count, permissions: Permission.count },
        creating: params[:roles_open] == "new",
        permissions: permissions_json,
        open_role: opened_role_json(opened)
      }
    end

    def create
      role = Role.new(role_params)

      if role.save
        redirect_to admin_roles_path(roles_open: role.id), notice: I18n.t("admin.roles.create.success")
      else
        redirect_to admin_roles_path(roles_open: "new"), alert: role.errors.full_messages.to_sentence
      end
    end

    def update
      role = Role.find(params[:id])
      return reject_owner(role) if role.owner?

      if role.update(role_params)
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
