# Helpers de request spec para páginas do Inertia: lê o componente e as props
# da resposta HTML (o Inertia 3 embute a página como JSON num
# `<script data-page="app" type="application/json">`), sem depender de o spec
# pedir o JSON do Inertia com cabeçalhos.
module InertiaHelpers
  def inertia_page
    node = Nokogiri::HTML(response.body).at_css("script[data-page]")
    raise "a resposta não é uma página do Inertia" unless node

    JSON.parse(node.text)
  end

  # A página 403 do painel (docs/adr/0058): status 403, o componente de erro e a
  # chave da permissão que a tela exige.
  def expect_forbidden_page(permission)
    expect(response).to have_http_status(:forbidden)
    expect(inertia_page).to include("component" => "Admin/Errors/Forbidden", "props" => include("permission" => permission.to_s))
  end

  def expect_not_found_page
    expect(response).to have_http_status(:not_found)
    expect(inertia_page).to include("component" => "Admin/Errors/NotFound")
  end
end
