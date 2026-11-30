require "rails_helper"

RSpec.describe "dev:verification_admin", type: :task do
  # Método, não `subject`: o subject é memoizado e uma segunda chamada no
  # mesmo exemplo não rodaria a task de novo.
  def run_task
    Rake::Task["dev:verification_admin"].reenable
    Rake::Task["dev:verification_admin"].invoke
  end

  let(:development) { ActiveSupport::EnvironmentInquirer.new("development") }

  before { create(:role, name: "owner") }

  def printed_password(output)
    output[/^Senha: (\S+)$/, 1]
  end

  context "em development" do
    before { allow(Rails).to receive(:env).and_return(development) }

    it "cria a conta de verificação com papel owner e 2FA ativo" do
      expect { run_task }.to output(/Conta de verificação pronta/).to_stdout

      admin = Admin.find_by!(email_address: "verificacao@example.com")
      expect(admin.role.name).to eq("owner")
      expect(admin.otp_required_for_login).to be(true)
      expect(admin.otp_secret).to be_present
    end

    it "imprime uma senha que entra e o código 2FA válido agora" do
      output = capture_stdout { run_task }
      admin = Admin.find_by!(email_address: "verificacao@example.com")

      expect(admin.authenticate(printed_password(output))).to be_truthy
      expect(output).to include("Código 2FA agora: #{ROTP::TOTP.new(admin.otp_secret).now}")
    end

    it "rodar de novo reaproveita a conta, troca a senha, mantém o 2FA e desbloqueia" do
      first_output = capture_stdout { run_task }
      admin = Admin.find_by!(email_address: "verificacao@example.com")
      secret = admin.otp_secret
      admin.update_columns(failed_login_attempts: 5, locked_at: Time.current)

      second_output = capture_stdout { run_task }
      admin.reload

      expect(Admin.where(email_address: "verificacao@example.com").count).to eq(1)
      expect(printed_password(second_output)).not_to eq(printed_password(first_output))
      expect(admin.authenticate(printed_password(second_output))).to be_truthy
      expect(admin.otp_secret).to eq(secret)
      expect(admin.failed_login_attempts).to eq(0)
      expect(admin.locked_at).to be_nil
    end
  end

  it "recusa rodar fora de development" do
    expect { run_task }.to raise_error(RakeTaskExited).and output(/só roda em development/).to_stderr
    expect(Admin.where(email_address: "verificacao@example.com")).to be_empty
  end

  def capture_stdout(&block)
    original = $stdout
    $stdout = StringIO.new
    block.call
    $stdout.string
  ensure
    $stdout = original
  end
end

RSpec.describe "dev:verification_otp", type: :task do
  let(:development) { ActiveSupport::EnvironmentInquirer.new("development") }

  def run_task
    Rake::Task["dev:verification_otp"].reenable
    Rake::Task["dev:verification_otp"].invoke
  end

  it "mostra o código 2FA atual sem trocar a senha" do
    allow(Rails).to receive(:env).and_return(development)
    admin = create(:admin, :with_two_factor_enabled, email_address: "verificacao@example.com")
    digest = admin.password_digest

    expect { run_task }.to output(/Código 2FA agora: #{ROTP::TOTP.new(admin.otp_secret).now}/).to_stdout
    expect(admin.reload.password_digest).to eq(digest)
  end

  it "avisa quando a conta de verificação ainda não existe" do
    allow(Rails).to receive(:env).and_return(development)

    expect { run_task }.to raise_error(RakeTaskExited).and output(/rode bin\/rails dev:verification_admin/).to_stderr
  end

  it "recusa rodar fora de development" do
    expect { run_task }.to raise_error(RakeTaskExited).and output(/só roda em development/).to_stderr
  end
end
