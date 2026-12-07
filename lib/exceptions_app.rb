# Aplicação de exceções do Rack (config.exceptions_app, docs/adr/0058): o erro
# 500 vai para a página própria em tela cheia (ErrorsController); os demais
# status que o Rails trata antes de chegar a um controller continuam na página
# estática de public/.
class ExceptionsApp
  INTERNAL_SERVER_ERROR_PATH = "/500".freeze

  def initialize(routes: Rails.application.routes, fallback: ActionDispatch::PublicExceptions.new(Rails.public_path))
    @routes = routes
    @fallback = fallback
  end

  def call(env)
    target = env["PATH_INFO"] == INTERNAL_SERVER_ERROR_PATH ? @routes : @fallback
    target.call(env)
  end
end
