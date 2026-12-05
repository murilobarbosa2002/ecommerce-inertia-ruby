require "rails_helper"

RSpec.describe CommandPalette::Search do
  def admin_with(*permission_keys)
    role = create(:role)
    permission_keys.each do |key|
      role.permissions << (Permission.find_by(key: key) || create(:permission, key: key))
    end
    create(:admin, role: role)
  end

  def search(admin, query)
    described_class.call(admin: admin, query: query)
  end

  let(:viewer) { admin_with("manage_admins", "manage_roles") }

  describe "permissão por tipo de registro" do
    before do
      create(:admin, first_name: "Marina", email_address: "marina@example.com")
      create(:role, name: "Marinheiro")
    end

    it "entrega admins e papéis para quem tem as duas permissões" do
      result = search(viewer, "marin")

      expect(result.admins.map(&:first_name)).to eq([ "Marina" ])
      expect(result.roles.map(&:name)).to eq([ "Marinheiro" ])
    end

    it "só admins com manage_admins, e papéis vêm vazios" do
      result = search(admin_with("manage_admins"), "marin")

      expect(result.admins.map(&:first_name)).to eq([ "Marina" ])
      expect(result.roles).to eq([])
    end

    it "só papéis com manage_roles, e admins vêm vazios" do
      result = search(admin_with("manage_roles"), "marin")

      expect(result.admins).to eq([])
      expect(result.roles.map(&:name)).to eq([ "Marinheiro" ])
    end

    it "sem nenhuma permissão, tudo vazio mesmo havendo registro que combina" do
      result = search(admin_with, "marin")

      expect(result.admins).to eq([])
      expect(result.roles).to eq([])
    end
  end

  describe "busca" do
    it "acha admin pelo nome, sobrenome, e-mail e papel, sem diferenciar maiúscula" do
      target = create(:admin, first_name: "Beatriz", last_name: "Quintana", email_address: "bia.q@example.com", role: create(:role, name: "Financeiro"))

      %w[beatriz QUINTANA bia.q FINANCEIRO].each do |query|
        expect(search(viewer, query).admins).to include(target), "não achou por #{query.inspect}"
      end
    end

    it "trata % e _ como texto, nunca como curinga" do
      create(:admin, first_name: "Zeca", email_address: "zeca@example.com")

      expect(search(viewer, "%%").admins).to eq([])
      expect(search(viewer, "z_ca").admins).to eq([])
    end

    it "não devolve nada para busca vazia ou curta demais" do
      create(:admin, first_name: "Zeca", email_address: "zeca@example.com")

      [ nil, "", "  ", "z", " z " ].each do |query|
        result = search(viewer, query)
        expect(result.admins).to eq([]), "devolveu admin para #{query.inspect}"
        expect(result.roles).to eq([])
      end
    end

    it "limita a 5 resultados por tipo" do
      create_list(:admin, 7) { |admin, index| admin.update!(first_name: "Lote#{index}") }
      7.times { |index| create(:role, name: "Lote papel #{index}") }

      result = search(viewer, "lote")

      expect(result.admins.size).to eq(5)
      expect(result.roles.size).to eq(5)
    end

    it "corta a busca em 100 caracteres" do
      expect { search(viewer, "a" * 5000) }.not_to raise_error
    end
  end
end
