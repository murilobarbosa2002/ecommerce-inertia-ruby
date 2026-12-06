require "rails_helper"

RSpec.describe "Admin::Searches", type: :request do
  def sign_in(admin)
    post admin_session_path, params: { email_address: admin.email_address, password: AdminCredentials::VALID_PASSWORD }
    return unless admin.otp_required_for_login?

    post admin_two_factor_authentication_path, params: { otp_code: ROTP::TOTP.new(admin.otp_secret).now }
  end

  def admin_with(*permission_keys, **attributes)
    role = create(:role)
    permission_keys.each do |key|
      role.permissions << (Permission.find_by(key: key) || create(:permission, key: key))
    end
    create(:admin, :with_two_factor_enabled, role: role, **attributes)
  end

  def search_json(query)
    get admin_search_path, params: { q: query }, headers: { "Accept" => "application/json" }
    JSON.parse(response.body)
  end

  describe "GET /admin/search" do
    it "redireciona pro login quando não autenticado, sem devolver registro" do
      create(:admin, first_name: "Marina")

      get admin_search_path, params: { q: "marina" }, headers: { "Accept" => "application/json" }

      expect(response).to redirect_to(new_admin_session_path)
      expect(response.body).not_to include("Marina")
    end

    it "devolve JSON com admins e papéis que combinam, para quem tem as duas permissões" do
      create(:admin, first_name: "Marina", last_name: "Souza", email_address: "marina@example.com", role: create(:role, name: "Suporte"))
      create(:role, name: "Marinheiro")
      sign_in(admin_with("manage_admins", "manage_roles"))

      json = search_json("marin")

      expect(response).to have_http_status(:ok)
      expect(response.media_type).to eq("application/json")
      expect(json["admins"].map { |admin| admin["first_name"] }).to eq([ "Marina" ])
      expect(json["roles"].map { |role| role["name"] }).to eq([ "Marinheiro" ])
    end

    it "só devolve admins com manage_admins e deixa os papéis vazios" do
      create(:role, name: "Marinheiro")
      create(:admin, first_name: "Marina")
      sign_in(admin_with("manage_admins"))

      json = search_json("marin")

      expect(json["admins"].size).to eq(1)
      expect(json["roles"]).to eq([])
    end

    it "só devolve papéis com manage_roles e deixa os admins vazios" do
      create(:role, name: "Marinheiro")
      create(:admin, first_name: "Marina")
      sign_in(admin_with("manage_roles"))

      json = search_json("marin")

      expect(json["admins"]).to eq([])
      expect(json["roles"].size).to eq(1)
    end

    it "sem nenhuma permissão, devolve tudo vazio e nenhum dado dos registros" do
      create(:admin, first_name: "Marina", email_address: "marina@example.com")
      sign_in(admin_with)

      search_json("marina")

      expect(JSON.parse(response.body)).to eq("admins" => [], "roles" => [])
      expect(response.body).not_to include("marina@example.com")
    end

    it "expõe só os campos que a lista de admins já mostra" do
      create(:admin, first_name: "Marina", last_name: "Souza", email_address: "marina@example.com", phone: "11988887777")
      sign_in(admin_with("manage_admins"))

      record = search_json("marina")["admins"].first

      expect(record.keys).to contain_exactly("id", "first_name", "last_name", "email_address", "role_name")
      expect(response.body).not_to include("11988887777", "password_digest", "otp_secret")
    end

    it "expõe só id e nome do papel" do
      create(:role, name: "Marinheiro")
      sign_in(admin_with("manage_roles"))

      expect(search_json("marin")["roles"].first.keys).to contain_exactly("id", "name")
    end

    it "devolve vazio para busca curta demais ou ausente" do
      create(:admin, first_name: "Marina")
      sign_in(admin_with("manage_admins", "manage_roles"))

      [ "m", "", nil ].each do |query|
        expect(search_json(query)).to eq("admins" => [], "roles" => [])
      end
    end

    it "não quebra com busca enorme nem com caractere especial" do
      sign_in(admin_with("manage_admins", "manage_roles"))

      expect(search_json("a" * 10_000)).to eq("admins" => [], "roles" => []).or(include("admins", "roles"))
      expect(search_json("'; DROP TABLE admins; --")).to eq("admins" => [], "roles" => [])
      expect(Admin.count).to be >= 1
    end

    it "um admin sem 2FA ativo não consegue buscar (docs/adr/0040)" do
      role = create(:role)
      role.permissions << create(:permission, key: "manage_admins")
      admin = create(:admin, role: role, otp_required_for_login: false)
      sign_in(admin)

      get admin_search_path, params: { q: "marina" }, headers: { "Accept" => "application/json" }

      expect(response).to redirect_to(new_admin_two_factor_path)
    end
  end

  describe "limite de requisições" do
    # O Rack::Attack conta por janela de relógio de 1 minuto: sem congelar o
    # relógio, as 61 requisições podem atravessar a virada do minuto e zerar o
    # contador (a suíte completa, mais lenta, expunha isso).
    it "bloqueia a partir da 61ª busca no mesmo minuto, por IP" do
      travel_to Time.zone.local(2026, 12, 1, 12, 0, 5) do
        sign_in(admin_with("manage_admins"))

        60.times do
          get admin_search_path, params: { q: "marina" }, headers: { "Accept" => "application/json" }
          expect(response).not_to have_http_status(:too_many_requests)
        end

        get admin_search_path, params: { q: "marina" }, headers: { "Accept" => "application/json" }

        expect(response).to have_http_status(:too_many_requests)
      end
    end
  end
end
