class Admin < ApplicationRecord
  include ChangeReasonRequired
  tracked_by_change_reason :email_address, :role_id, :first_name, :last_name, :phone

  # Celular brasileiro: DDD (2 dígitos) + 9 + 8 dígitos, só dígitos depois
  # da normalização abaixo.
  PHONE_FORMAT = /\A\d{2}9\d{8}\z/

  # Atalho de teclado em sequência (docs/adr/0055): prefixo fixo e uma tecla
  # escolhida. "g" leva a uma página e "n" cria algo; a tecla é uma letra ou
  # um dígito. Nunca uma tecla sozinha (conflita com leitor de tela).
  SHORTCUT_SEQUENCE_FORMAT = /\A[gn] [a-z0-9]\z/
  SHORTCUT_TARGET_FORMAT = /\A[a-z][a-z0-9_]{0,59}\z/
  MAX_SHORTCUT_BINDINGS = 30

  has_secure_password
  belongs_to :role
  has_many :admin_sessions, dependent: :destroy
  has_many :admin_recovery_codes, dependent: :destroy

  # Dado sensível em repouso (docs/adr/0010) — exige
  # bin/rails db:encryption:init já executado (docs/environment-setup.md).
  encrypts :otp_secret
  # Dado de contato (docs/adr/0010) — opcional, então sem o campo não há
  # nada a criptografar (encrypts já lida bem com valor nil).
  encrypts :phone

  # Conta "bloqueada" de verdade, não só com locked_at preenchido — o
  # bloqueio expira sozinho depois de LOCKOUT_DURATION, mas failed_login_attempts/
  # locked_at só são zerados no próximo login (AuthenticateWithPassword), então
  # locked_at.present? sozinho contaria também conta já destravada há tempo.
  scope :currently_locked, -> {
    where.not(locked_at: nil)
      .where(locked_at: AdminAuthentication::AuthenticateWithPassword::LOCKOUT_DURATION.ago..)
  }

  # Mesma regra do scope currently_locked, para uma instância já carregada.
  def locked_now?
    locked_at.present? && locked_at > AdminAuthentication::AuthenticateWithPassword::LOCKOUT_DURATION.ago
  end

  normalizes :email_address, with: ->(email_address) { email_address.strip.downcase }
  # Guarda só dígitos (remove DDD entre parênteses, hífen, espaço etc. que o
  # formulário aceitar) — a validação de formato abaixo já exige o formato
  # esperado, então o dado persistido fica sempre normalizado.
  normalizes :phone, with: ->(phone) { phone.present? ? phone.gsub(/\D/, "") : phone }

  # RFC 5321 limita endereço de e-mail a 254 caracteres — sem isso, não há
  # limite nenhum na coluna (Postgres :string não impõe tamanho máximo por
  # padrão, diferente de MySQL varchar).
  validates :email_address, presence: true, uniqueness: true, length: { maximum: 254 }
  validates :first_name, presence: true, length: { maximum: 100 }
  validates :last_name, presence: true, length: { maximum: 100 }
  # allow_blank: celular é opcional (nem todo admin precisa informar um).
  validates :phone, format: { with: PHONE_FORMAT }, allow_blank: true
  validates :keyboard_shortcuts_enabled, inclusion: { in: [ true, false ] }
  validate :shortcut_bindings_are_valid

  private

  # Mapa página => sequência ("" quando a pessoa tirou a tecla da página). O
  # catálogo de páginas vive só no frontend (config/quickActions.ts), então o
  # backend garante o formato e que duas páginas não dividem a mesma sequência;
  # página desconhecida é inofensiva, nunca casa com nada e é ignorada.
  def shortcut_bindings_are_valid
    bindings = shortcut_bindings
    unless bindings.is_a?(Hash) && bindings.size <= MAX_SHORTCUT_BINDINGS &&
           bindings.all? { |target, sequence| valid_shortcut_binding?(target, sequence) }
      errors.add(:shortcut_bindings, :invalid)
      return
    end

    sequences = bindings.values.compact_blank
    errors.add(:shortcut_bindings, :duplicate_sequence) if sequences.uniq.size != sequences.size
  end

  def valid_shortcut_binding?(target, sequence)
    target.is_a?(String) && target.match?(SHORTCUT_TARGET_FORMAT) &&
      sequence.is_a?(String) && (sequence.empty? || sequence.match?(SHORTCUT_SEQUENCE_FORMAT))
  end
end
