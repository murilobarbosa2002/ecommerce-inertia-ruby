# Página do erro 500 em tela cheia (docs/adr/0058). Chamado só pelo
# config.exceptions_app, depois de uma exceção não tratada; por isso herda de
# ActionController::Base, sem autenticação, sem sessão do painel e sem consulta
# ao banco: o erro pode ter vindo justamente deles. Nunca devolve detalhe
# técnico: a página só leva o request_id, o mesmo do log, para a pessoa
# informar ao suporte.
class ErrorsController < ActionController::Base
  layout "application"
  skip_forgery_protection
  before_action :require_exception

  def internal_server_error
    Rails.logger.error("[500] request_id=#{request.request_id} #{exception.class}")
    render inertia: "Admin/Errors/InternalServerError",
           props: { request_id: request.request_id },
           status: :internal_server_error
  end

  private

  def exception
    request.env["action_dispatch.exception"]
  end

  def require_exception
    head :not_found unless exception
  end
end
