require "rails_helper"

RSpec.describe "Rotas da galeria de design", type: :routing do
  it "mapeia /admin/design-system para a galeria" do
    expect(admin_design_system_path).to eq("/admin/design-system")
    expect(get: "/admin/design-system").to route_to("admin_panel/design_systems#show")
  end

  it "só aceita GET" do
    expect(post: "/admin/design-system").not_to be_routable
    expect(delete: "/admin/design-system").not_to be_routable
  end
end
