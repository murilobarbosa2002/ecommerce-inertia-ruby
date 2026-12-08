module AuditTimeline
  # Transforma uma entrada da linha do tempo (AuditEvent ou versão do
  # PaperTrail) no JSON da tela de auditoria (docs/adr/0063). A lista leva o
  # resumo; o detalhe leva também o IP, o navegador e o diff antes/depois.
  class Presenter
    IGNORED_FIELDS = %w[id created_at updated_at].freeze
    ENTITIES = {
      "Admin" => "admin",
      "Role" => "role",
      "RolePermission" => "role_permission",
      "StoreSetting" => "store_setting"
    }.freeze
    ACTIONS = { "create" => "created", "update" => "updated", "destroy" => "deleted" }.freeze
    # O celular fica criptografado até nas versões do PaperTrail: o diff mostra
    # que mudou, nunca o valor (docs/adr/0063).
    MASKED_FIELDS = %w[phone].freeze

    def initialize(entry)
      @entry = entry
      @record = entry.record
    end

    def summary
      event? ? event_summary : change_summary
    end

    def detail
      summary.merge(
        ip_address: event? ? @record.ip_address&.to_s : nil,
        user_agent: event? ? @record.user_agent : nil,
        changes: event? ? nil : changes
      )
    end

    private

    def event?
      @entry.source == "event"
    end

    def event_summary
      {
        key: "event-#{@record.id}",
        source: "event",
        id: @record.id,
        event_type: @record.event_type,
        happened_at: @record.created_at.iso8601,
        admin_email: @record.admin&.email_address,
        performed_by_admin_email: @record.performed_by_admin&.email_address,
        performed_by_admin_role_name: @record.performed_by_admin&.role&.name,
        # Só exposto na lista para quem não tem usuário identificado (ex.
        # login_failed com e-mail inexistente), como fallback de "quem".
        ip_address: @record.performed_by_admin ? nil : @record.ip_address&.to_s,
        metadata: @record.metadata,
        record: nil
      }
    end

    def change_summary
      actor = actor_admin
      {
        key: "change-#{@record.id}",
        source: "change",
        id: @record.id,
        event_type: "record_#{@record.event == 'destroy' ? 'destroyed' : "#{@record.event}d"}",
        happened_at: @record.created_at.iso8601,
        admin_email: nil,
        performed_by_admin_email: actor&.email_address,
        performed_by_admin_role_name: actor&.role&.name,
        ip_address: nil,
        metadata: {},
        record: record_summary
      }
    end

    def record_summary
      entity = ENTITIES.fetch(@record.item_type)
      label, secondary = entity == "role_permission" ? [ permission_key, role_name_for_permission ] : [ subject_label, nil ]
      { entity: entity, action: ACTIONS.fetch(@record.event), label: label, secondary: secondary,
        change_reason: @record.change_reason }
    end

    def actor_admin
      return nil if @record.whodunnit.blank?

      Admin.includes(:role).find_by(id: @record.whodunnit)
    end

    def changeset
      @changeset ||= @record.changeset.except(*IGNORED_FIELDS)
    end

    # Valor atual do registro, ou o que a mudança gravou (o registro pode ter
    # sido excluído depois).
    def attribute(name)
      changeset[name]&.compact&.last || @record.item&.public_send(name)
    end

    def subject_label
      case @record.item_type
      when "Admin" then attribute("email_address")
      when "Role", "StoreSetting" then attribute("name")
      end
    end

    def permission_key
      id = @record.changeset["permission_id"]&.compact&.last
      Permission.find_by(id: id)&.key || (id && "##{id}")
    end

    def role_name_for_permission
      id = @record.changeset["role_id"]&.compact&.last
      Role.find_by(id: id)&.name || (id && "##{id}")
    end

    def changes
      changeset.filter_map do |field, (before, after)|
        next if before == after

        if MASKED_FIELDS.include?(field)
          { field: field, masked: true, change: kind_of_change(before, after), before: nil, after: nil }
        else
          shown = display_field(field)
          { field: shown, masked: false, change: kind_of_change(before, after),
            before: display_value(field, before), after: display_value(field, after) }
        end
      end
    end

    def kind_of_change(before, after)
      return "added" if before.nil?
      return "removed" if after.nil?

      "changed"
    end

    def display_field(field)
      { "role_id" => "role", "permission_id" => "permission" }.fetch(field, field)
    end

    def display_value(field, value)
      return nil if value.nil?

      case field
      when "role_id" then Role.find_by(id: value)&.name || "##{value}"
      when "permission_id" then Permission.find_by(id: value)&.key || "##{value}"
      else value.to_s
      end
    end
  end
end
