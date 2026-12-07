module AdminDrafts
  # Guarda o que foi digitado num formulário de admin (docs/adr/0060): cria o
  # rascunho na primeira vez e atualiza nas seguintes. O autor é quem começou e
  # não muda quando outra pessoa continua. Só a criação gera evento de
  # auditoria (o autosave roda a cada pausa de digitação e não pode poluir o
  # registro). Formulário ainda em branco não cria rascunho nenhum.
  class Save
    FIELDS = %i[first_name last_name email_address phone change_reason role_id].freeze

    def self.call(...)
      new(...).call
    end

    def initialize(draft:, attributes:, author:, request: nil)
      @draft = draft
      @attributes = attributes
      @author = author
      @request = request
    end

    def call
      @draft.assign_attributes(@attributes)
      return @draft if @draft.new_record? && blank?

      creating = @draft.new_record?
      @draft.author ||= @author
      return @draft unless @draft.save

      record_creation if creating
      @draft
    end

    private

    def blank?
      FIELDS.all? { |field| @draft[field].blank? }
    end

    def record_creation
      AuditEvents::RecordAuditEvent.call(
        event_type: :admin_draft_created,
        admin: @draft.admin,
        request: @request,
        metadata: { draft_id: @draft.id, kind: @draft.kind }
      )
    end
  end
end
