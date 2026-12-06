module AdminPanel
  # Páginas de erro do painel (docs/adr/0058): 404 e 403 renderizadas como
  # páginas do Inertia, dentro do layout do painel (menu e barra), com o status
  # HTTP de verdade. A página nunca traz detalhe técnico; o 403 só diz qual
  # permissão a tela exige, e a checagem de permissão roda antes de qualquer
  # busca de registro, então a resposta não revela se um registro existe.
  module ErrorPages
    extend ActiveSupport::Concern

    included do
      rescue_from ActiveRecord::RecordNotFound, with: :render_not_found_page
    end

    private

    def render_not_found_page
      render inertia: "Admin/Errors/NotFound", status: :not_found
    end

    def render_forbidden_page(permission)
      render inertia: "Admin/Errors/Forbidden", props: { permission: permission.to_s }, status: :forbidden
    end
  end
end
