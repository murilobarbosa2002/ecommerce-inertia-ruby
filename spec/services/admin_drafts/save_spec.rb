require "rails_helper"

RSpec.describe AdminDrafts::Save do
  let(:author) { create(:admin) }

  def call(draft, attributes)
    described_class.call(draft: draft, attributes: attributes, author: author)
  end

  it "cria o rascunho com o autor e registra o evento de criação" do
    draft = nil

    expect { draft = call(AdminDraft.new, first_name: "Ana", email_address: "ana@example.com") }
      .to change(AdminDraft, :count).by(1)
      .and change { AuditEvent.admin_draft_created.count }.by(1)

    expect(draft.author).to eq(author)
    expect(AuditEvent.admin_draft_created.last.metadata).to include("draft_id" => draft.id, "kind" => "new")
  end

  it "não cria rascunho de formulário em branco" do
    expect { call(AdminDraft.new, first_name: "", last_name: "", email_address: "") }
      .not_to change(AdminDraft, :count)
  end

  it "atualizar não gera outro evento (o autosave não pode poluir a auditoria)" do
    draft = call(AdminDraft.new, first_name: "Ana")

    expect { call(draft, first_name: "Ana Maria") }.not_to change(AuditEvent, :count)
    expect(draft.reload.first_name).to eq("Ana Maria")
  end

  it "mantém o autor original quando outra pessoa continua o rascunho" do
    draft = call(AdminDraft.new, first_name: "Ana")
    other = create(:admin)

    described_class.call(draft: draft, attributes: { last_name: "Silva" }, author: other)

    expect(draft.reload.author).to eq(author)
  end

  it "um rascunho de edição guarda o admin alvo no evento" do
    target = create(:admin)

    call(AdminDraft.new(admin: target), first_name: "Novo nome")

    expect(AuditEvent.admin_draft_created.last).to have_attributes(admin_id: target.id)
  end

  it "devolve o rascunho com erro, sem salvar, quando um campo é inválido" do
    draft = call(AdminDraft.new, first_name: "a" * 101)

    expect(draft).not_to be_persisted
    expect(draft.errors[:first_name]).to be_present
  end
end
