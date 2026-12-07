# Rascunho do editor de papel ainda não salvo (docs/adr/0062). Todos os campos
# são opcionais: o rascunho guarda o que já foi digitado, e a validação de
# verdade acontece quando alguém salva o papel. Quem tem manage_roles continua
# o rascunho de outra pessoa; por isso o autor é só informação.
class RoleDraft < ApplicationRecord
  belongs_to :role, optional: true
  belongs_to :author, class_name: "Admin", optional: true

  validates :name, length: { maximum: 100 }
  validates :change_reason, length: { maximum: 500 }
  validates :role_id, uniqueness: true, allow_nil: true
  validates :author_id, uniqueness: { conditions: -> { where(role_id: nil) } },
                        allow_nil: true, if: -> { role_id.nil? }
  validate :role_is_not_owner

  scope :for_new_role, -> { where(role_id: nil) }
  scope :for_existing_role, -> { where.not(role_id: nil) }

  def kind
    role_id.nil? ? "new" : "edit"
  end

  private

  def role_is_not_owner
    errors.add(:base, I18n.t("admin.roles.owner_immutable")) if role&.owner?
  end
end
