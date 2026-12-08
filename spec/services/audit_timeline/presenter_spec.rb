require "rails_helper"

RSpec.describe AuditTimeline::Presenter do
  def entry_for(record, source: "change")
    AuditTimeline::Search::Entry.new(source: source, record: record)
  end

  def version_of(record, event = nil)
    scope = PaperTrail::Version.where(item_type: record.class.name, item_id: record.id)
    (event ? scope.where(event: event) : scope).order(:id).last
  end

  let(:ator) { create(:admin, email_address: "ator@example.com") }

  before { PaperTrail.request.whodunnit = ator.id.to_s }
  after { PaperTrail.request.whodunnit = nil }

  describe "evento de negócio" do
    it "resume o evento e só expõe o IP e o navegador no detalhe" do
      evento = create(:audit_event, event_type: :login_succeeded, admin: ator, performed_by_admin: ator,
                                    ip_address: "203.0.113.5", user_agent: "Firefox")
      presenter = described_class.new(entry_for(evento, source: "event"))

      expect(presenter.summary).to include(
        key: "event-#{evento.id}", source: "event", event_type: "login_succeeded",
        admin_email: "ator@example.com", ip_address: nil, record: nil
      )
      expect(presenter.detail).to include(ip_address: "203.0.113.5", user_agent: "Firefox", changes: nil)
    end
  end

  describe "mudança de papel" do
    it "criação: resume com o nome do papel, o ator e o motivo, e o diff mostra o nome novo" do
      papel = create(:role, name: "suporte", change_reason: "Papel novo")
      presenter = described_class.new(entry_for(version_of(papel)))

      expect(presenter.summary).to include(
        key: "change-#{version_of(papel).id}", event_type: "record_created",
        performed_by_admin_email: "ator@example.com"
      )
      expect(presenter.summary[:record]).to include(
        entity: "role", action: "created", label: "suporte", change_reason: "Papel novo"
      )
      expect(presenter.detail[:changes]).to eq(
        [ { field: "name", masked: false, change: "added", before: nil, after: "suporte" } ]
      )
    end

    it "alteração: o diff mostra antes e depois" do
      papel = create(:role, name: "antes")
      papel.update!(name: "depois", change_reason: "Ajuste")

      detail = described_class.new(entry_for(version_of(papel, "update"))).detail

      expect(detail[:event_type]).to eq("record_updated")
      expect(detail[:changes]).to eq(
        [ { field: "name", masked: false, change: "changed", before: "antes", after: "depois" } ]
      )
    end

    it "exclusão: o rótulo vem do que foi gravado, mesmo com o papel já apagado" do
      papel = create(:role, name: "temporario")
      papel.change_reason = "Sem uso"
      papel.destroy!

      detail = described_class.new(entry_for(version_of(papel, "destroy"))).detail

      expect(detail[:event_type]).to eq("record_destroyed")
      expect(detail[:record]).to include(entity: "role", action: "deleted", label: "temporario")
      expect(detail[:changes]).to eq(
        [ { field: "name", masked: false, change: "removed", before: "temporario", after: nil } ]
      )
    end
  end

  describe "permissão do papel" do
    it "mostra a permissão concedida ao papel, com os nomes resolvidos" do
      papel = create(:role, name: "suporte")
      permissao = create(:permission, key: "manage_roles")
      papel.change_reason = "Acesso"
      papel.permissions << permissao

      summary = described_class.new(entry_for(version_of(papel.role_permissions.first))).summary

      expect(summary[:record]).to include(entity: "role_permission", action: "created", label: "manage_roles", secondary: "suporte")
    end
  end

  describe "mudança de admin" do
    it "troca de papel mostra os nomes dos papéis, não os ids" do
      antes = create(:role, name: "suporte")
      depois = create(:role, name: "gerente")
      admin = create(:admin, role: antes)
      admin.update!(role: depois, change_reason: "Promoção")

      changes = described_class.new(entry_for(version_of(admin, "update"))).detail[:changes]

      expect(changes).to eq([ { field: "role", masked: false, change: "changed", before: "suporte", after: "gerente" } ])
    end

    it "o celular nunca aparece: o diff só diz que mudou" do
      admin = create(:admin, phone: "11999998888")
      admin.update!(phone: "11988887777", change_reason: "Número novo")

      detail = described_class.new(entry_for(version_of(admin, "update"))).detail

      expect(detail[:changes]).to eq([ { field: "phone", masked: true, change: "changed", before: nil, after: nil } ])
      expect(detail.to_json).not_to include("11999998888", "11988887777")
    end

    it "criação do admin: o rótulo é o e-mail e o celular continua mascarado" do
      admin = create(:admin, email_address: "novo@example.com", phone: "11999998888")

      detail = described_class.new(entry_for(version_of(admin, "create"))).detail

      expect(detail[:record]).to include(entity: "admin", label: "novo@example.com")
      expect(detail[:changes].find { |c| c[:field] == "phone" }).to include(masked: true, change: "added")
      expect(detail.to_json).not_to include("11999998888")
    end
  end

  it "sem ator (whodunnit vazio, ex. rake), não há e-mail de quem fez" do
    PaperTrail.request.whodunnit = nil
    papel = create(:role, name: "suporte")

    expect(described_class.new(entry_for(version_of(papel))).summary[:performed_by_admin_email]).to be_nil
  end
end
