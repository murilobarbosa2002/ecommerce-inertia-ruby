require "rails_helper"

RSpec.describe RoleDraft, type: :model do
  describe "#kind" do
    it "é new sem papel e edit com papel" do
      expect(build(:role_draft, role: nil).kind).to eq("new")
      expect(build(:role_draft, role: create(:role)).kind).to eq("edit")
    end
  end

  describe "validações" do
    it "aceita um rascunho só com o nome, sem validar o que só o papel real exige" do
      expect(build(:role_draft, name: "", change_reason: nil, permission_ids: nil)).to be_valid
    end

    it "limita o tamanho do nome e do motivo" do
      draft = build(:role_draft, name: "a" * 101, change_reason: "a" * 501)

      expect(draft).not_to be_valid
      expect(draft.errors.attribute_names).to contain_exactly(:name, :change_reason)
    end

    it "permite um rascunho de edição por papel" do
      role = create(:role)
      create(:role_draft, role: role)

      expect(build(:role_draft, role: role)).not_to be_valid
    end

    it "permite um rascunho de papel novo por autor" do
      author = create(:admin)
      create(:role_draft, author: author, role: nil)

      expect(build(:role_draft, author: author, role: nil)).not_to be_valid
      expect(build(:role_draft, author: create(:admin), role: nil)).to be_valid
    end

    it "não aceita rascunho de edição do owner" do
      draft = build(:role_draft, role: create(:role, name: "owner"))

      expect(draft).not_to be_valid
      expect(draft.errors[:base]).to include("O papel owner não pode ser alterado nem excluído")
    end
  end

  it "some junto com o papel excluído e o autor vira nulo quando a conta é excluída" do
    role = create(:role)
    author = create(:admin)
    edit = create(:role_draft, role: role, author: author)
    fresh = create(:role_draft, role: nil, author: author)

    role.change_reason = "limpeza"
    role.destroy!
    Admin.where(id: author.id).delete_all

    expect(RoleDraft.exists?(edit.id)).to be(false)
    expect(fresh.reload.author_id).to be_nil
  end
end
