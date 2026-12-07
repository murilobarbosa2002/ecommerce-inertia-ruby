require "rails_helper"

RSpec.describe Admin, type: :model do
  describe "atalhos de teclado (docs/adr/0055)" do
    it "começam ligados e sem nenhuma tecla personalizada" do
      admin = build(:admin)

      expect(admin.keyboard_shortcuts_enabled).to be(true)
      expect(admin.shortcut_bindings).to eq({})
    end

    it "aceita sequências g/n mais uma letra ou dígito, e página sem tecla" do
      admin = build(:admin, shortcut_bindings: { "admins" => "g a", "new_admin" => "n 1", "roles" => "" })

      expect(admin).to be_valid
    end

    it "recusa duas páginas com a mesma sequência, mas aceita várias sem tecla" do
      duplicated = build(:admin, shortcut_bindings: { "admins" => "g a", "roles" => "g a" })
      many_blank = build(:admin, shortcut_bindings: { "admins" => "", "roles" => "" })

      expect(duplicated).not_to be_valid
      expect(duplicated.errors[:shortcut_bindings]).to include("tem duas páginas com a mesma tecla de atalho")
      expect(many_blank).to be_valid
    end

    it "recusa sequência fora do formato" do
      [ "a", "x a", "g ab", "g !", "G A", "g  a", "ga", nil, 7 ].each do |sequence|
        admin = build(:admin, shortcut_bindings: { "admins" => sequence })

        expect(admin).not_to be_valid, "aceitou #{sequence.inspect}"
        expect(admin.errors[:shortcut_bindings]).to include("tem uma tecla de atalho inválida")
      end
    end

    it "recusa nome de página fora do formato e mais de 30 páginas" do
      expect(build(:admin, shortcut_bindings: { "Admins" => "g a" })).not_to be_valid
      expect(build(:admin, shortcut_bindings: { "" => "g a" })).not_to be_valid
      too_many = (1..31).to_h { |index| [ "page_#{index}", "" ] }
      expect(build(:admin, shortcut_bindings: too_many)).not_to be_valid
    end

    it "recusa interruptor geral nulo" do
      expect(build(:admin, keyboard_shortcuts_enabled: nil)).not_to be_valid
    end
  end

  describe "validações" do
    it { is_expected.to validate_presence_of(:email_address) }

    it "exige uma role (docs/adr/0021)" do
      admin = build(:admin, role: nil)

      expect(admin).not_to be_valid
      expect(admin.errors[:role]).to include("é obrigatório(a)")
    end

    it "exige e-mail único" do
      existing_email_address = build(:admin).email_address
      create(:admin, email_address: existing_email_address)
      duplicado = build(:admin, email_address: existing_email_address)

      expect(duplicado).not_to be_valid
      expect(duplicado.errors[:email_address]).to include("já está em uso")
    end

    it "considera e-mails com case diferente como duplicados" do
      create(:admin, email_address: "duplicado@example.com")
      duplicado = build(:admin, email_address: "DUPLICADO@Example.com")

      expect(duplicado).not_to be_valid
      expect(duplicado.errors[:email_address]).to include("já está em uso")
    end

    it "rejeita e-mail acima do limite do RFC 5321 (254 caracteres)" do
      email_muito_longo = "#{'a' * 250}@a.co"
      admin = build(:admin, email_address: email_muito_longo)

      expect(admin).not_to be_valid
      expect(admin.errors[:email_address]).to include("é muito longo (máximo: 254 caracteres)")
    end

    it { is_expected.to validate_presence_of(:first_name) }
    it { is_expected.to validate_presence_of(:last_name) }

    it "não exige celular (opcional)" do
      admin = build(:admin, phone: nil)

      expect(admin).to be_valid
    end

    it "aceita celular no formato brasileiro (DDD + 9 dígitos)" do
      admin = build(:admin, phone: "11988887777")

      expect(admin).to be_valid
    end

    it "rejeita celular fora do formato esperado (sem o 9 ou com DDD faltando)" do
      admin = build(:admin, phone: "1188887777")

      expect(admin).not_to be_valid
      expect(admin.errors[:phone]).to include("não é válido")
    end
  end

  describe "normalização de celular" do
    it "remove tudo que não é dígito, guardando só os números" do
      admin = create(:admin, phone: "(11) 98888-7777")

      expect(admin.phone).to eq("11988887777")
    end

    it "mantém nil quando não informado, sem quebrar a normalização" do
      admin = create(:admin, phone: nil)

      expect(admin.phone).to be_nil
    end
  end

  describe "criptografia do celular (docs/adr/0010)" do
    it "não guarda o celular em texto puro na coluna" do
      admin = create(:admin, phone: "11988887777")

      raw_value = ActiveRecord::Base.connection.select_value(
        "SELECT phone FROM admins WHERE id = #{admin.id}",
      )

      expect(raw_value).not_to eq("11988887777")
      expect(admin.reload.phone).to eq("11988887777")
    end
  end

  describe "normalização de e-mail" do
    it "remove espaços e converte pra minúsculo" do
      admin = create(:admin, email_address: "  MAIUSCULO@Example.com  ")

      expect(admin.email_address).to eq("maiusculo@example.com")
    end
  end

  describe ".currently_locked" do
    it "inclui conta com locked_at dentro da janela de bloqueio" do
      locked = create(:admin, locked_at: 5.minutes.ago)

      expect(described_class.currently_locked).to contain_exactly(locked)
    end

    it "exclui conta sem locked_at" do
      create(:admin, locked_at: nil)

      expect(described_class.currently_locked).to be_empty
    end

    it "exclui conta cujo bloqueio já expirou (locked_at além da janela), mesmo sem ter sido limpo ainda" do
      create(:admin, locked_at: 16.minutes.ago)

      expect(described_class.currently_locked).to be_empty
    end
  end

  describe "has_secure_password" do
    it "autentica com a senha correta" do
      admin = create(:admin)

      expect(admin.authenticate(AdminCredentials::VALID_PASSWORD)).to eq(admin)
    end

    it "não autentica com senha errada" do
      admin = create(:admin)

      expect(admin.authenticate("senha-errada")).to be false
    end

    it "nunca persiste a senha em texto puro" do
      admin = create(:admin)

      expect(admin.password_digest).not_to eq(AdminCredentials::VALID_PASSWORD)
      expect(admin.password_digest).to start_with("$2a$")
    end

    it "rejeita senha maior que os 72 bytes aceitos pelo bcrypt, com mensagem em pt-BR" do
      admin = build(:admin, password: "a" * 100, password_confirmation: "a" * 100)

      expect(admin).not_to be_valid
      expect(admin.errors.full_messages).to include("Senha é muito longa")
    end

    it "traduz a mensagem de confirmação de senha não coincidente" do
      admin = build(:admin, password: AdminCredentials::VALID_PASSWORD, password_confirmation: "diferente")

      expect(admin).not_to be_valid
      expect(admin.errors.full_messages).to include("Confirmação de senha não é igual a Senha")
    end
  end

  describe "change_reason (audit de CRUD via PaperTrail, docs/adr/0013)" do
    it "exige change_reason na criação" do
      admin = build(:admin, change_reason: nil)

      expect(admin).not_to be_valid
      expect(admin.errors[:change_reason]).to include("não pode ficar em branco")
    end

    it "exige change_reason ao atualizar email_address (campo editorial)" do
      admin = create(:admin)

      admin.change_reason = nil
      admin.email_address = "novo-email@example.com"

      expect(admin).not_to be_valid
      expect(admin.errors[:change_reason]).to include("não pode ficar em branco")
    end

    it "exige change_reason ao atualizar first_name (campo editorial)" do
      admin = create(:admin)

      admin.change_reason = nil
      admin.first_name = "Outro nome"

      expect(admin).not_to be_valid
      expect(admin.errors[:change_reason]).to include("não pode ficar em branco")
    end

    it "exige change_reason ao atualizar phone (campo editorial)" do
      admin = create(:admin)

      admin.change_reason = nil
      admin.phone = "11988887777"

      expect(admin).not_to be_valid
      expect(admin.errors[:change_reason]).to include("não pode ficar em branco")
    end

    it "não exige change_reason ao atualizar um campo de estado operacional (ex. failed_login_attempts)" do
      admin = create(:admin)
      admin.change_reason = nil

      expect { admin.update!(failed_login_attempts: 1) }.not_to raise_error
    end

    it "cria uma versão do PaperTrail com o change_reason preenchido ao atualizar email_address" do
      admin = create(:admin)

      expect do
        admin.update!(email_address: "novo-email@example.com", change_reason: "Correção de digitação")
      end.to change(PaperTrail::Version, :count).by(1)

      expect(admin.versions.last.change_reason).to eq("Correção de digitação")
    end

    it "não cria versão do PaperTrail ao atualizar só um campo de estado operacional" do
      admin = create(:admin)
      admin.change_reason = nil

      expect { admin.update!(failed_login_attempts: 1) }.not_to change(PaperTrail::Version, :count)
    end

    it "permite reverter pra versão anterior do email_address" do
      admin = create(:admin, email_address: "original@example.com")
      admin.update!(email_address: "alterado@example.com", change_reason: "Teste de reversão")

      revertido = admin.paper_trail.previous_version

      expect(revertido.email_address).to eq("original@example.com")
    end

    it "exige change_reason pra destruir" do
      admin = create(:admin)
      admin.change_reason = nil

      expect(admin.destroy).to be false
      expect(admin.errors[:change_reason]).to include("não pode ficar em branco")
    end

    it "permite destruir com change_reason preenchido" do
      admin = create(:admin)
      admin.change_reason = "Conta não é mais necessária"

      expect(admin.destroy).to eq(admin)
    end

    it "não destrói sessões associadas quando o destroy é abortado por falta de change_reason" do
      admin = create(:admin)
      create(:admin_session, admin: admin)
      admin.change_reason = nil

      admin.destroy

      expect(Admin.exists?(admin.id)).to be true
      expect(admin.admin_sessions.count).to eq(1)
    end
  end

  describe "#locked_now?" do
    let(:lockout) { AdminAuthentication::AuthenticateWithPassword::LOCKOUT_DURATION }

    it "é verdadeiro com bloqueio dentro da duração" do
      expect(build(:admin, locked_at: 1.minute.ago).locked_now?).to be true
    end

    it "é falso com bloqueio já expirado ou sem bloqueio" do
      expect(build(:admin, locked_at: (lockout + 1.minute).ago).locked_now?).to be false
      expect(build(:admin, locked_at: nil).locked_now?).to be false
    end

    it "concorda com o scope currently_locked" do
      locked = create(:admin, locked_at: 1.minute.ago)
      expired = create(:admin, locked_at: (lockout + 1.minute).ago)

      expect(described_class.currently_locked).to contain_exactly(locked)
      expect(locked.locked_now?).to be true
      expect(expired.locked_now?).to be false
    end
  end
end
