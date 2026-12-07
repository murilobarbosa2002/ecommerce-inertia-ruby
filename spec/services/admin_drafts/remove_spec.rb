require "rails_helper"

RSpec.describe AdminDrafts::Remove do
  it "descartar apaga o rascunho e registra admin_draft_discarded" do
    draft = create(:admin_draft)

    expect { described_class.call(draft: draft, reason: :discarded) }
      .to change(AdminDraft, :count).by(-1)
      .and change { AuditEvent.admin_draft_discarded.count }.by(1)
  end

  it "publicar apaga o rascunho e registra admin_draft_published" do
    draft = create(:admin_draft, admin: create(:admin))

    expect { described_class.call(draft: draft, reason: :published) }
      .to change { AuditEvent.admin_draft_published.count }.by(1)

    expect(AuditEvent.admin_draft_published.last.metadata).to include("kind" => "edit")
  end

  it "rejeita um motivo desconhecido" do
    expect { described_class.call(draft: create(:admin_draft), reason: :whatever) }.to raise_error(KeyError)
  end
end
