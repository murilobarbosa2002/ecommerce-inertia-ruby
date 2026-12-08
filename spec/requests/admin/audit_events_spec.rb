require "rails_helper"

RSpec.describe "Admin::AuditEvents", type: :request do
  def sign_in(admin)
    post admin_session_path, params: { email_address: admin.email_address, password: AdminCredentials::VALID_PASSWORD }
    return unless admin.otp_required_for_login?

    post admin_two_factor_authentication_path, params: { otp_code: ROTP::TOTP.new(admin.otp_secret).now }
  end

  let(:view_audit_log) { create(:permission, key: "view_audit_log") }
  let(:role_with_permission) do
    create(:role).tap { |role| role.permissions << view_audit_log }
  end
  let(:role_without_permission) { create(:role) }

  describe "autorização" do
    it "bloqueia GET /admin/audit_events pra admin sem a permissão view_audit_log" do
      admin = create(:admin, :with_two_factor_enabled, role: role_without_permission)
      sign_in(admin)

      get admin_audit_events_path

      expect_forbidden_page("view_audit_log")
    end

    it "permite GET /admin/audit_events pra admin com a permissão view_audit_log" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)

      get admin_audit_events_path

      expect(response).to have_http_status(:ok)
    end
  end

  describe "GET /admin/audit_events" do
    def inertia_props(params = {})
      get admin_audit_events_path, params: params,
                                    headers: { "X-Inertia" => "true", "X-Inertia-Version" => InertiaRails.configuration.version.to_s }
      JSON.parse(response.body).fetch("props")
    end

    # As fixtures de admin e papel também geram mudanças de registro na lista;
    # os casos de evento olham só os eventos.
    def event_records(props)
      props.dig("entries", "records").select { |record| record["source"] == "event" }
    end

    it "lista os eventos existentes" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      create(:audit_event, event_type: :logout, created_at: 2.days.ago)

      props = inertia_props

      event_types = event_records(props).pluck("event_type")
      expect(event_types).to include("logout")
    end

    it "expõe a lista de admins pro filtro de ator" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)

      props = inertia_props

      expect(props["actors"]).to include(
        "id" => admin.id, "email_address" => admin.email_address
      )
    end

    it "filtra pela busca enviada" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      outro = create(:admin, email_address: "alvo-da-busca@example.com", role: role_without_permission)
      create(:audit_event, admin: outro)

      props = inertia_props(audit_events_search: "alvo-da-busca")

      expect(event_records(props).pluck("admin_email")).to eq(
        [ "alvo-da-busca@example.com" ],
      )
    end

    it "filtra por tipo de evento" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      create(:audit_event, event_type: :logout)

      props = inertia_props(audit_events_event_types: "login_succeeded")

      expect(event_records(props).pluck("event_type")).not_to include("logout")
    end

    it "filtra por usuário" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      ator = create(:admin, role: role_without_permission)
      create(:audit_event, performed_by_admin: ator)

      props = inertia_props(audit_events_actor_ids: ator.id.to_s)

      expect(event_records(props).pluck("performed_by_admin_email")).to eq(
        [ ator.email_address ],
      )
    end

    it "filtra por múltiplos usuários ao mesmo tempo" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      ator1 = create(:admin, role: role_without_permission)
      ator2 = create(:admin, role: role_without_permission)
      create(:audit_event, performed_by_admin: ator1)
      create(:audit_event, performed_by_admin: ator2)

      props = inertia_props(audit_events_actor_ids: "#{ator1.id},#{ator2.id}")

      expect(event_records(props).pluck("performed_by_admin_email")).to contain_exactly(
        ator1.email_address, ator2.email_address,
      )
    end

    it "expõe o papel do usuário que realizou a ação" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      ator = create(:admin, role: role_without_permission)
      create(:audit_event, performed_by_admin: ator)

      props = inertia_props(audit_events_actor_ids: ator.id.to_s)

      expect(event_records(props).pluck("performed_by_admin_role_name")).to eq(
        [ role_without_permission.name ],
      )
    end

    it "expõe o IP só quando não há usuário identificado" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      create(:audit_event, event_type: :login_failed, admin: nil, performed_by_admin: nil, ip_address: "203.0.113.5")

      props = inertia_props(audit_events_event_types: "login_failed")

      record = event_records(props).find { |r| r["event_type"] == "login_failed" }
      expect(record["ip_address"]).to eq("203.0.113.5")
    end

    it "pagina os resultados" do
      admin = create(:admin, :with_two_factor_enabled, role: role_with_permission)
      sign_in(admin)
      3.times { create(:audit_event) }

      props = inertia_props(audit_events_page: 1)

      expect(props.dig("entries", "page")).to eq(1)
      # >= 3 (não um número exato): o próprio login do admin acima, via
      # fluxo real de autenticação, já gera eventos de auditoria
      # (password_verified/login_succeeded) além dos 3 criados direto.
      expect(props.dig("entries", "total_count")).to be >= 3
    end

    describe "mudanças de registro e detalhe" do
      let(:viewer) { create(:admin, :with_two_factor_enabled, role: role_with_permission) }

      before { sign_in(viewer) }

      it "lista as mudanças de registro junto com os eventos, com o resumo do registro" do
        create(:role, name: "suporte-auditado", change_reason: "Papel novo")

        props = inertia_props(audit_events_event_types: "record_created")

        record = props.dig("entries", "records").find { |r| r.dig("record", "label") == "suporte-auditado" }
        expect(record).to include("source" => "change", "event_type" => "record_created")
        expect(record["record"]).to include("entity" => "role", "action" => "created", "change_reason" => "Papel novo")
        expect(record["key"]).to start_with("change-")
      end

      it "sem audit_open não há detalhe" do
        expect(inertia_props["open_entry"]).to be_nil
      end

      it "audit_open de uma mudança abre o detalhe com o diff antes/depois" do
        papel = create(:role, name: "antes", change_reason: "Criação")
        papel.update!(name: "depois", change_reason: "Ajuste")
        version = PaperTrail::Version.where(item_type: "Role", item_id: papel.id, event: "update").last

        entry = inertia_props(audit_open: "change-#{version.id}")["open_entry"]

        expect(entry["changes"]).to eq(
          [ { "field" => "name", "masked" => false, "change" => "changed", "before" => "antes", "after" => "depois" } ]
        )
        expect(entry["record"]).to include("label" => "depois", "change_reason" => "Ajuste")
      end

      it "audit_open de um evento traz o IP e o navegador" do
        evento = create(:audit_event, event_type: :logout, ip_address: "203.0.113.9", user_agent: "Firefox")

        entry = inertia_props(audit_open: "event-#{evento.id}")["open_entry"]

        expect(entry).to include("ip_address" => "203.0.113.9", "user_agent" => "Firefox", "changes" => nil)
      end

      it "audit_open inválido, de outra tabela ou inexistente não abre nada" do
        outra = PaperTrail::Version.create!(item_type: "Permission", item_id: 1, event: "create")

        expect(inertia_props(audit_open: "change-#{outra.id}")["open_entry"]).to be_nil
        expect(inertia_props(audit_open: "event-0")["open_entry"]).to be_nil
        expect(inertia_props(audit_open: "qualquer-coisa")["open_entry"]).to be_nil
        expect(inertia_props(audit_open: "")["open_entry"]).to be_nil
      end

      it "o celular nunca vai para a tela de auditoria" do
        admin = create(:admin, phone: "11999998888")
        admin.update!(phone: "11977776666", change_reason: "Troca")

        get admin_audit_events_path(audit_open: "change-#{PaperTrail::Version.where(item_type: 'Admin', item_id: admin.id, event: 'update').last.id}"),
            headers: { "X-Inertia" => "true", "X-Inertia-Version" => InertiaRails.configuration.version.to_s }

        expect(response.body).not_to include("11999998888", "11977776666")
      end
    end
  end
end
