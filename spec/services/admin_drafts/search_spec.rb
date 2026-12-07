require "rails_helper"

RSpec.describe AdminDrafts::Search do
  it "lista os mais recentes primeiro" do
    antigo = create(:admin_draft, updated_at: 2.days.ago)
    recente = create(:admin_draft, updated_at: 1.hour.ago)

    expect(described_class.call.drafts.to_a).to eq([ recente, antigo ])
  end

  it "busca por nome e e-mail, sem diferenciar maiúsculas" do
    ana = create(:admin_draft, first_name: "Ana", email_address: "ana@example.com")
    create(:admin_draft, first_name: "Bruno", email_address: "bruno@example.com")

    expect(described_class.call(query: "ANA").drafts).to eq([ ana ])
    expect(described_class.call(query: "bruno@").drafts.map(&:first_name)).to eq([ "Bruno" ])
  end

  it "trata % e _ da busca como texto, não como curinga" do
    create(:admin_draft, first_name: "Ana")

    expect(described_class.call(query: "%").drafts).to be_empty
  end

  it "pagina" do
    3.times { create(:admin_draft) }

    result = described_class.call(per_page: 2, page: 2)

    expect(result.drafts.size).to eq(1)
    expect(result).to have_attributes(total_count: 3, total_pages: 2, page: 2)
  end
end
