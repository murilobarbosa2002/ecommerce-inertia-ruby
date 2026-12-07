require "rails_helper"

RSpec.describe RoleDrafts::Save do
  let(:author) { create(:admin) }

  def call(draft, attributes)
    described_class.call(draft: draft, attributes: attributes, author: author)
  end

  it "cria o rascunho com o autor e registra o evento de criação" do
    draft = nil

    expect { draft = call(RoleDraft.new, name: "gerente", permission_ids: [ 1 ]) }
      .to change(RoleDraft, :count).by(1)
      .and change { AuditEvent.role_draft_created.count }.by(1)

    expect(draft.author).to eq(author)
    expect(AuditEvent.role_draft_created.last.metadata)
      .to include("draft_id" => draft.id, "kind" => "new", "role_name" => "gerente")
  end

  it "não cria rascunho de editor em branco" do
    expect { call(RoleDraft.new, name: "", change_reason: "", permission_ids: []) }
      .not_to change(RoleDraft, :count)
  end

  it "atualizar não gera outro evento (o autosave não pode poluir a auditoria)" do
    draft = call(RoleDraft.new, name: "gerente")

    expect { call(draft, name: "gerente-2") }.not_to change(AuditEvent, :count)
    expect(draft.reload.name).to eq("gerente-2")
  end

  it "mantém o autor original quando outra pessoa continua o rascunho" do
    draft = call(RoleDraft.new, name: "gerente")

    described_class.call(draft: draft, attributes: { change_reason: "x" }, author: create(:admin))

    expect(draft.reload.author).to eq(author)
  end

  it "guarda a lista de permissões vazia (desmarcou todas) diferente de nunca ter mexido" do
    draft = call(RoleDraft.new, name: "gerente")
    expect(draft.reload.permission_ids).to be_nil

    call(draft, permission_ids: [])

    expect(draft.reload.permission_ids).to eq([])
  end
end
