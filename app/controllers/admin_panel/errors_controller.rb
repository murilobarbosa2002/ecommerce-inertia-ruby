module AdminPanel
  # Endereço desconhecido dentro de /admin: a rota que captura tudo
  # (config/routes.rb) cai aqui. Herda a autenticação do painel, então quem não
  # está logado vai para o login e nunca vê o 404 (docs/adr/0058).
  class ErrorsController < AdminPanel::BaseController
    def not_found
      render_not_found_page
    end
  end
end
