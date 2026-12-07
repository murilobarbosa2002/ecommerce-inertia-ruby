# Rascunho de formulário de admin ainda não salvo (docs/adr/0060). Todos os
# campos são opcionais: o rascunho guarda o que já foi digitado, e a validação
# de verdade acontece quando alguém salva o admin. A senha nunca entra aqui.
class AdminDraft < ApplicationRecord
  # Quem tem manage_admins continua o rascunho de outra pessoa; por isso o
  # autor é só informação, não dono exclusivo.
  belongs_to :admin, optional: true
  belongs_to :author, class_name: "Admin", optional: true
  belongs_to :role, optional: true

  encrypts :phone

  normalizes :email_address, with: ->(email) { email.to_s.strip.downcase.presence }
  normalizes :phone, with: ->(phone) { phone.to_s.gsub(/\D/, "").presence }

  validates :first_name, :last_name, length: { maximum: 100 }
  validates :email_address, length: { maximum: 254 }
  validates :phone, length: { maximum: 20 }
  validates :change_reason, length: { maximum: 500 }
  validates :admin_id, uniqueness: true, allow_nil: true
  validates :author_id, uniqueness: { conditions: -> { where(admin_id: nil) } },
                        allow_nil: true, if: -> { admin_id.nil? }

  scope :for_new_admin, -> { where(admin_id: nil) }
  scope :for_existing_admin, -> { where.not(admin_id: nil) }

  def kind
    admin_id.nil? ? "new" : "edit"
  end
end
