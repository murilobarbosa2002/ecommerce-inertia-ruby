require "rails_helper"

RSpec.describe Admins::Search do
  def call(**)
    described_class.call(**)
  end

  describe "busca" do
    it "sem query retorna todos os admins" do
      create(:admin, first_name: "Ana", last_name: "Souza", email_address: "ana@example.com")
      create(:admin, first_name: "Bruno", last_name: "Lima", email_address: "bruno@example.com")

      result = call

      expect(result.admins.count).to eq(2)
    end

    it "filtra por nome" do
      alvo = create(:admin, first_name: "Ana", last_name: "Souza")
      create(:admin, first_name: "Bruno", last_name: "Lima")

      result = call(query: "Ana")

      expect(result.admins).to contain_exactly(alvo)
    end

    it "filtra por sobrenome" do
      alvo = create(:admin, first_name: "Ana", last_name: "Souza")
      create(:admin, first_name: "Bruno", last_name: "Lima")

      result = call(query: "Souza")

      expect(result.admins).to contain_exactly(alvo)
    end

    it "filtra por e-mail" do
      alvo = create(:admin, email_address: "owner-da-loja@example.com")
      create(:admin, email_address: "outro@example.com")

      result = call(query: "owner-da-loja")

      expect(result.admins).to contain_exactly(alvo)
    end

    it "filtra pelo nome do papel" do
      papel_suporte = create(:role, name: "Suporte")
      papel_owner = create(:role, name: "Owner")
      alvo = create(:admin, role: papel_suporte)
      create(:admin, role: papel_owner)

      result = call(query: "Suporte")

      expect(result.admins).to contain_exactly(alvo)
    end

    it "não diferencia maiúsculas de minúsculas" do
      alvo = create(:admin, first_name: "Ana")

      result = call(query: "ANA")

      expect(result.admins).to contain_exactly(alvo)
    end

    it "escapa caractere curinga do ILIKE (% e _) digitado na busca" do
      create(:admin, first_name: "Ana")

      result = call(query: "%")

      expect(result.admins).to be_empty
    end
  end

  describe "ordenação" do
    it "ordena por nome por padrão, ascendente" do
      create(:admin, first_name: "Bruno")
      create(:admin, first_name: "Ana")

      result = call

      expect(result.admins.map(&:first_name)).to eq(%w[Ana Bruno])
    end

    it "ordena por e-mail quando pedido" do
      create(:admin, email_address: "b@example.com")
      create(:admin, email_address: "a@example.com")

      result = call(sort: "email_address")

      expect(result.admins.map(&:email_address)).to eq(%w[a@example.com b@example.com])
    end

    it "inverte a direção quando pedido" do
      create(:admin, first_name: "Ana")
      create(:admin, first_name: "Bruno")

      result = call(direction: "desc")

      expect(result.admins.map(&:first_name)).to eq(%w[Bruno Ana])
    end

    it "ignora uma chave de ordenação desconhecida, caindo no padrão (nome)" do
      create(:admin, first_name: "Bruno")
      create(:admin, first_name: "Ana")

      result = call(sort: "coluna-que-nao-existe")

      expect(result.admins.map(&:first_name)).to eq(%w[Ana Bruno])
    end
  end

  describe "paginação" do
    it "pagina manualmente (limit/offset), sem gem" do
      4.times { |n| create(:admin, first_name: "Admin#{n}") }

      result = call(page: 2, per_page: 2)

      expect(result.admins.count).to eq(2)
      expect(result.page).to eq(2)
      expect(result.total_count).to eq(4)
      expect(result.total_pages).to eq(2)
    end

    it "nunca aceita página menor que 1" do
      create(:admin)

      result = call(page: 0)

      expect(result.page).to eq(1)
    end
  end

  describe "filtros" do
    let!(:locked_role) { create(:role, name: "Suporte") }

    def locked_admin(**)
      create(:admin, locked_at: Time.current, failed_login_attempts: 5, **)
    end

    it "filtra por papel (vários ao mesmo tempo)" do
      owner = create(:role, name: "Owner")
      auditor = create(:role, name: "Auditor")
      a = create(:admin, role: owner)
      b = create(:admin, role: auditor)
      create(:admin, role: locked_role)

      result = call(role_ids: [ owner.id.to_s, auditor.id.to_s ])

      expect(result.admins).to contain_exactly(a, b)
    end

    it "filtra por 2FA ativo e por 2FA pendente" do
      com = create(:admin, :with_two_factor_enabled)
      sem = create(:admin)

      expect(call(two_factor: [ "on" ]).admins).to contain_exactly(com)
      expect(call(two_factor: [ "off" ]).admins).to contain_exactly(sem)
      expect(call(two_factor: %w[on off]).admins).to contain_exactly(com, sem)
    end

    it "aba Ativos exclui conta bloqueada; aba Bloqueados só traz bloqueada" do
      ativo = create(:admin)
      bloqueado = locked_admin

      expect(call(status: "active").admins).to contain_exactly(ativo)
      expect(call(status: "blocked").admins).to contain_exactly(bloqueado)
    end

    it "bloqueio que já expirou não conta como bloqueado" do
      expirado = create(:admin, locked_at: (AdminAuthentication::AuthenticateWithPassword::LOCKOUT_DURATION + 1.minute).ago)

      expect(call(status: "blocked").admins).to be_empty
      expect(call(status: "active").admins).to contain_exactly(expirado)
    end

    it "aba Sem 2FA traz só quem não tem 2FA" do
      create(:admin, :with_two_factor_enabled)
      sem = create(:admin)

      expect(call(status: "no_two_factor").admins).to contain_exactly(sem)
    end

    it "status desconhecido é ignorado (equivale a Todos)" do
      create_list(:admin, 2)

      expect(call(status: "qualquer").total_count).to eq(2)
    end

    it "combina aba, filtros e busca" do
      alvo = create(:admin, first_name: "Marina", role: locked_role)
      create(:admin, first_name: "Marina", role: create(:role, name: "Outro"))
      locked_admin(first_name: "Marina", role: locked_role)

      result = call(query: "Marina", role_ids: [ locked_role.id.to_s ], status: "active")

      expect(result.admins).to contain_exactly(alvo)
    end
  end

  describe "contagens das abas" do
    it "conta sobre todos os admins, ignorando busca, filtros e a aba atual" do
      create(:admin, :with_two_factor_enabled, first_name: "Ana")
      create(:admin, first_name: "Bruno")
      create(:admin, first_name: "Caio", locked_at: Time.current)

      result = call(query: "Ana", status: "blocked")

      expect(result.counts).to eq(all: 3, active: 2, blocked: 1, no_two_factor: 2, two_factor: 1, drafts: 0)
    end
  end

  describe "último acesso" do
    it "devolve o login_succeeded mais recente de cada admin (uma consulta só)" do
      ana = create(:admin)
      bruno = create(:admin)
      create(:audit_event, event_type: :login_succeeded, admin: ana, created_at: 3.days.ago)
      recente = create(:audit_event, event_type: :login_succeeded, admin: ana, created_at: 1.hour.ago)
      create(:audit_event, event_type: :login_failed, admin: bruno, created_at: 1.minute.ago)

      result = call

      expect(result.last_login_at[ana.id]).to be_within(1.second).of(recente.created_at)
      expect(result.last_login_at).not_to have_key(bruno.id)
    end
  end
end
