require "rails_helper"

# A tela de carregamento inicial é HTML puro no layout do Rails, exibida antes
# do bundle de JavaScript (docs/adr/0046, DESIGN.md seção 9). Quem a remove é o
# front (app/frontend/lib/bootScreen.ts), então o servidor só precisa entregá-la.
RSpec.describe "Tela de carregamento inicial", type: :request do
  it "vem no HTML da primeira carga, anunciada como status, com o rótulo em pt-BR" do
    get new_admin_session_path

    expect(response).to have_http_status(:ok)
    expect(response.body).to include('id="boot-screen"')
    expect(response.body).to include('role="status"')
    expect(response.body).to include("Carregando painel…")
  end

  it "esconde da árvore de acessibilidade o que é só decoração" do
    get new_admin_session_path

    expect(response.body).to include('class="boot-ring" aria-hidden="true"')
    expect(response.body).to include('class="boot-bar" aria-hidden="true"')
  end
end
