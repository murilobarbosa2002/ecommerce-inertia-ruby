module AdminPanel
  # Galeria de design (docs/adr/0050). Herda toda a proteção do painel: admin
  # autenticado e 2FA ativo. Não ganha permissão própria — é só leitura e não
  # expõe dado da aplicação.
  class DesignSystemsController < AdminPanel::BaseController
    def show
      render inertia: "Admin/DesignSystem/Show"
    end
  end
end
