module AdminPanel
  # Páginas de erro do painel (docs/adr/0058): 404 e 403 renderizadas como
  # páginas do Inertia, dentro do layout do painel (menu e barra), com o status
  # HTTP de verdade. A página nunca traz detalhe técnico; o 403 só diz qual
  # permissão a tela exige, e a checagem de permissão roda antes de qualquer
  # busca de registro, então a resposta não revela se um registro existe. O
  # token CSRF vencido vira a página de sessão expirada em tela cheia, que
  # guarda a tela de origem para o login levar de volta (docs/adr/0058).
  module ErrorPages
    extend ActiveSupport::Concern

    included do
      rescue_from ActiveRecord::RecordNotFound, with: :render_not_found_page
      rescue_from ActionController::InvalidAuthenticityToken, with: :render_session_expired_page
    end

    SESSION_EXPIRED_STATUS = 419
    SIGN_IN_PATHS = %w[/admin/login /admin/two-factor].freeze

    private

    def render_not_found_page
      render inertia: "Admin/Errors/NotFound", status: :not_found
    end

    def render_forbidden_page(permission)
      render inertia: "Admin/Errors/Forbidden", props: { permission: permission.to_s }, status: :forbidden
    end

    def render_session_expired_page
      remember_destination_from_referer
      render inertia: "Admin/Errors/SessionExpired", status: SESSION_EXPIRED_STATUS
    end

    # Só um caminho do próprio painel vira destino: o Referer é um cabeçalho do
    # cliente, então outro host, endereço sem barra inicial, `//` (relativo ao
    # protocolo), barra invertida ou as telas de login nunca entram.
    def remember_destination_from_referer
      destination = panel_destination(request.referer)
      session[:admin_return_to_after_authenticating] = destination if destination
    end

    def panel_destination(referer)
      uri = URI.parse(referer.to_s)
      path = uri.path.to_s
      return unless uri.host == request.host && path.start_with?("/") && !path.start_with?("//")
      return if path.include?("\\") || SIGN_IN_PATHS.include?(path)

      uri.request_uri
    rescue URI::InvalidURIError
      nil
    end
  end
end
