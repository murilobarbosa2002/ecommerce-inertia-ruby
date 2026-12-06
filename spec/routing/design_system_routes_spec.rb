require "rails_helper"

RSpec.describe "Rotas da galeria de design", type: :routing do
  it "mapeia /admin/design-system para a galeria" do
    expect(admin_design_system_path).to eq("/admin/design-system")
    expect(get: "/admin/design-system").to route_to("admin_panel/design_systems#show")
  end

  it "só aceita GET: os outros métodos caem na página 404 do painel" do
    expect(post: "/admin/design-system").to route_to(controller: "admin_panel/errors", action: "not_found", unmatched: "design-system")
    expect(delete: "/admin/design-system").to route_to(controller: "admin_panel/errors", action: "not_found", unmatched: "design-system")
  end
end
