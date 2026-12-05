module AdminPanel
  # Busca de registros da paleta de comandos (docs/adr/0056). Sem
  # require_permission de propósito: a permissão é por tipo de registro e fica
  # em CommandPalette::Search, que devolve vazio o que a conta não pode ver.
  class SearchesController < AdminPanel::BaseController
    def show
      result = CommandPalette::Search.call(admin: Current.admin, query: params[:q])

      render json: {
        admins: result.admins.map { |admin| admin_json(admin) },
        roles: result.roles.map { |role| role_json(role) }
      }
    end

    private

    def admin_json(admin)
      {
        id: admin.id,
        first_name: admin.first_name,
        last_name: admin.last_name,
        email_address: admin.email_address,
        role_name: admin.role.name
      }
    end

    def role_json(role)
      { id: role.id, name: role.name }
    end
  end
end
