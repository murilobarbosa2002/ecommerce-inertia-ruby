require "rails_helper"

RSpec.describe RoleDrafts::Remove do
  it "descartar apaga o rascunho e registra role_draft_discarded com o nome do papel" do
    role = create(:role, name: "suporte")
    draft = create(:role_draft, role: role)

    expect { described_class.call(draft: draft, reason: :discarded) }
      .to change(RoleDraft, :count).by(-1)
      .and change { AuditEvent.role_draft_discarded.count }.by(1)

    expect(AuditEvent.role_draft_discarded.last.metadata)
      .to include("draft_id" => draft.id, "kind" => "edit", "role_name" => "suporte")
  end

  it "publicar apaga o rascunho e registra role_draft_published" do
    draft = create(:role_draft, role: nil, name: "gerente")

    expect { described_class.call(draft: draft, reason: :published) }
      .to change { AuditEvent.role_draft_published.count }.by(1)

    expect(AuditEvent.role_draft_published.last.metadata).to include("kind" => "new", "role_name" => "gerente")
  end

  it "recusa um motivo desconhecido" do
    expect { described_class.call(draft: create(:role_draft), reason: :outro) }.to raise_error(KeyError)
  end
end
