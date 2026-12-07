require "rails_helper"

RSpec.describe AdminDraft, type: :model do
  describe "campos" do
    it "aceita um rascunho só com parte dos campos (a validação de verdade é ao salvar o admin)" do
      expect(build(:admin_draft, first_name: nil, last_name: nil, email_address: nil)).to be_valid
    end

    it "limita o tamanho dos campos de texto" do
      expect(build(:admin_draft, first_name: "a" * 101)).not_to be_valid
      expect(build(:admin_draft, email_address: "#{'a' * 250}@x.com")).not_to be_valid
      expect(build(:admin_draft, change_reason: "a" * 501)).not_to be_valid
    end

    it "normaliza e-mail (minúsculo, sem espaços) e celular (só dígitos)" do
      draft = create(:admin_draft, email_address: "  Ana@Example.COM ", phone: "(11) 98888-7777")

      expect(draft.email_address).to eq("ana@example.com")
      expect(draft.phone).to eq("11988887777")
    end

    it "guarda o celular criptografado em repouso" do
      draft = create(:admin_draft, phone: "11988887777")

      raw = described_class.connection.select_value("SELECT phone FROM admin_drafts WHERE id = #{draft.id}")

      expect(raw).not_to include("11988887777")
      expect(draft.reload.phone).to eq("11988887777")
    end
  end

  describe "unicidade" do
    it "permite só um rascunho por admin editado" do
      target = create(:admin)
      create(:admin_draft, admin: target)

      expect(build(:admin_draft, admin: target)).not_to be_valid
    end

    it "permite só um rascunho de novo admin por autor, mas um por autor diferente" do
      author = create(:admin)
      create(:admin_draft, author: author)

      expect(build(:admin_draft, author: author)).not_to be_valid
      expect(build(:admin_draft)).to be_valid
    end

    it "o autor pode ter rascunhos de edição além do de novo admin" do
      author = create(:admin)
      create(:admin_draft, author: author)

      expect(build(:admin_draft, author: author, admin: create(:admin))).to be_valid
    end
  end

  describe "#kind" do
    it "é edit com admin e new sem admin" do
      expect(build(:admin_draft, admin: create(:admin)).kind).to eq("edit")
      expect(build(:admin_draft).kind).to eq("new")
    end
  end

  describe "exclusão das contas relacionadas" do
    it "some junto com o admin editado" do
      target = create(:admin)
      create(:admin_draft, admin: target)

      expect { target.destroy }.to change(described_class, :count).by(-1)
    end

    it "sobrevive à exclusão do autor, ficando sem autor" do
      draft = create(:admin_draft)

      draft.author.destroy

      expect(draft.reload.author).to be_nil
    end
  end
end
