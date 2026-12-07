require "rails_helper"

RSpec.describe RoleDrafts::Search do
  it "lista os mais recentes primeiro" do
    old = create(:role_draft, name: "antigo", updated_at: 2.days.ago)
    recent = create(:role_draft, name: "recente")

    expect(described_class.call.drafts).to eq([ recent, old ])
  end

  it "busca pelo nome do rascunho de papel novo e pelo nome do papel editado" do
    novo = create(:role_draft, name: "gerencia-nova")
    editado = create(:role_draft, role: create(:role, name: "gerencia-antiga"), name: nil)
    create(:role_draft, name: "outro")

    expect(described_class.call(query: "gerencia").drafts).to contain_exactly(novo, editado)
  end

  it "pagina e informa o total" do
    create_list(:role_draft, 3)

    result = described_class.call(page: 2, per_page: 2)

    expect(result).to have_attributes(total_count: 3, total_pages: 2, page: 2)
    expect(result.drafts.size).to eq(1)
  end
end
