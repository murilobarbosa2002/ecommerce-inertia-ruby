require "rails_helper"

RSpec.describe AuditTimeline::Search do
  # Mesmo as fixtures de admin/papel geram versões do PaperTrail; os casos de
  # AuditEvent restringem aos tipos de evento para isolar a fonte.
  def call(**options)
    options[:event_types] = AuditEvent.event_types.keys unless options.key?(:event_types)
    described_class.call(**options)
  end

  def records(result)
    result.entries.map(&:record)
  end

  describe "tipos de evento" do
    it "retorna os 24 tipos de evento" do
      AuditEvent.event_types.each_key { |type| create(:audit_event, event_type: type) }

      result = call

      expect(result.total_count).to eq(24)
    end

    it "filtra por um subconjunto de tipos" do
      alvo = create(:audit_event, event_type: :login_succeeded)
      create(:audit_event, event_type: :logout)

      result = call(event_types: %w[login_succeeded])

      expect(records(result)).to contain_exactly(alvo)
    end

    it "event_types vazio ([]) é 'nenhum tipo', distinto de nil ('todos')" do
      create(:audit_event, event_type: :login_succeeded)

      result = call(event_types: [])

      expect(records(result)).to be_empty
    end

    it "ignora um tipo desconhecido, sem levantar erro" do
      alvo = create(:audit_event, event_type: :login_succeeded)

      result = call(event_types: %w[login_succeeded tipo-que-nao-existe])

      expect(records(result)).to contain_exactly(alvo)
    end
  end

  describe "busca por e-mail (sujeito ou ator)" do
    it "filtra pelo e-mail do sujeito (admin)" do
      sujeito = create(:admin, email_address: "sujeito@example.com")
      alvo = create(:audit_event, admin: sujeito)
      create(:audit_event)

      result = call(query: "sujeito")

      expect(records(result)).to contain_exactly(alvo)
    end

    it "filtra pelo e-mail do ator (performed_by_admin)" do
      ator = create(:admin, email_address: "ator@example.com")
      alvo = create(:audit_event, performed_by_admin: ator)
      create(:audit_event)

      result = call(query: "ator")

      expect(records(result)).to contain_exactly(alvo)
    end

    it "escapa caractere curinga do ILIKE (% e _) digitado na busca" do
      create(:admin, email_address: "ana@example.com").tap { |admin| create(:audit_event, admin: admin) }

      result = call(query: "%")

      expect(records(result)).to be_empty
    end
  end

  describe "filtro por usuário (performed_by_admin_ids)" do
    it "filtra só os eventos de um usuário" do
      ator = create(:admin)
      outro_ator = create(:admin)
      alvo = create(:audit_event, performed_by_admin: ator)
      create(:audit_event, performed_by_admin: outro_ator)

      result = call(performed_by_admin_ids: [ ator.id ])

      expect(records(result)).to contain_exactly(alvo)
    end

    it "filtra pelos eventos de múltiplos usuários ao mesmo tempo" do
      ator = create(:admin)
      outro_ator = create(:admin)
      terceiro_ator = create(:admin)
      alvo1 = create(:audit_event, performed_by_admin: ator)
      alvo2 = create(:audit_event, performed_by_admin: outro_ator)
      create(:audit_event, performed_by_admin: terceiro_ator)

      result = call(performed_by_admin_ids: [ ator.id, outro_ator.id ])

      expect(records(result)).to contain_exactly(alvo1, alvo2)
    end

    it "sem performed_by_admin_ids não filtra por usuário" do
      create(:admin).tap { |admin| create(:audit_event, performed_by_admin: admin) }
      create(:audit_event)

      result = call

      expect(result.total_count).to eq(2)
    end
  end

  describe "período" do
    it "filtra por created_at (from/to)" do
      dentro = create(:audit_event, created_at: Time.zone.parse("2026-06-15"))
      create(:audit_event, created_at: Time.zone.parse("2026-01-01"))

      result = call(
        from: Time.zone.parse("2026-06-01"),
        to: Time.zone.parse("2026-06-30"),
      )

      expect(records(result)).to contain_exactly(dentro)
    end
  end

  describe "ordenação e paginação" do
    it "ordena por created_at decrescente (mais recente primeiro) por padrão" do
      antigo = create(:audit_event, created_at: 2.days.ago)
      recente = create(:audit_event, created_at: 1.hour.ago)

      result = call

      expect(records(result)).to eq([ recente, antigo ])
    end

    it "inverte pra ascendente quando pedido" do
      antigo = create(:audit_event, created_at: 2.days.ago)
      recente = create(:audit_event, created_at: 1.hour.ago)

      result = call(direction: "asc")

      expect(records(result)).to eq([ antigo, recente ])
    end

    it "pagina manualmente (limit/offset), sem gem" do
      4.times { create(:audit_event) }

      result = call(page: 2, per_page: 2)

      expect(records(result).size).to eq(2)
      expect(result.page).to eq(2)
      expect(result.total_count).to eq(4)
      expect(result.total_pages).to eq(2)
    end
  end

  describe "mudanças de registro (PaperTrail)" do
    let(:ator) { create(:admin) }

    def change_for(record)
      PaperTrail::Version.where(item_type: record.class.name, item_id: record.id).order(:id).last
    end

    it "mistura eventos e mudanças numa lista só, do mais recente para o mais antigo" do
      papel = create(:role, name: "suporte")
      evento = create(:audit_event, created_at: 1.day.from_now)

      result = described_class.call(per_page: 100)

      expect(records(result).first).to eq(evento)
      expect(records(result)).to include(change_for(papel))
      expect(result.total_count).to eq(AuditEvent.count + PaperTrail::Version.count)
    end

    it "filtra só as mudanças pelos tipos record_created, record_updated e record_destroyed" do
      papel = create(:role, name: "antes")
      papel.update!(name: "depois", change_reason: "Ajuste")

      criado = described_class.call(event_types: %w[record_created], per_page: 100)
      alterado = described_class.call(event_types: %w[record_updated], per_page: 100)

      expect(records(criado).map(&:event).uniq).to eq([ "create" ])
      expect(records(alterado).map(&:event).uniq).to eq([ "update" ])
      expect(records(alterado).map(&:item_id)).to include(papel.id)
    end

    it "só lista mudança de admin, papel, permissão do papel e loja" do
      create(:role, name: "suporte")

      types = records(described_class.call(per_page: 100)).filter_map { |r| r.try(:item_type) }.uniq

      expect(types).to all(be_in(described_class::TRACKED_ITEM_TYPES))
    end

    it "filtra a mudança pelo ator (whodunnit) e pelo período" do
      papel = create(:role, name: "suporte")
      PaperTrail::Version.where(item_id: papel.id, item_type: "Role").update_all(whodunnit: ator.id.to_s, created_at: Time.zone.parse("2026-06-15"))

      por_ator = described_class.call(event_types: %w[record_created], performed_by_admin_ids: [ ator.id ])
      por_periodo = described_class.call(
        event_types: %w[record_created], from: Time.zone.parse("2026-06-01"), to: Time.zone.parse("2026-06-30")
      )

      expect(records(por_ator).map(&:item_id)).to eq([ papel.id ])
      expect(records(por_periodo).map(&:item_id)).to eq([ papel.id ])
    end

    it "a busca por e-mail acha a mudança feita pelo ator e a mudança no admin" do
      alvo = create(:admin, email_address: "alvo-unico@example.com")
      papel = create(:role, name: "suporte")
      PaperTrail::Version.where(item_id: papel.id, item_type: "Role").update_all(whodunnit: ator.id.to_s)
      ator.update_columns(email_address: "autor-unico@example.com")

      pelo_alvo = described_class.call(query: "alvo-unico", event_types: %w[record_created])
      pelo_autor = described_class.call(query: "autor-unico", event_types: %w[record_created])

      expect(records(pelo_alvo).map(&:item_id)).to eq([ alvo.id ])
      # o próprio cadastro do ator (um Admin com esse e-mail) também casa.
      expect(records(pelo_autor).map(&:item_id)).to contain_exactly(ator.id, papel.id)
    end

    it "pagina sobre a união das duas fontes" do
      create_list(:audit_event, 3)
      create_list(:role, 3)

      pagina_um = described_class.call(per_page: 2, page: 1)
      pagina_dois = described_class.call(per_page: 2, page: 2)

      expect(records(pagina_um) & records(pagina_dois)).to be_empty
      expect(pagina_um.total_count).to eq(AuditEvent.count + PaperTrail::Version.count)
    end
  end
end
