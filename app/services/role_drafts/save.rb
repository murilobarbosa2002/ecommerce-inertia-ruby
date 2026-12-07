module RoleDrafts
  # Guarda o que foi digitado no editor de papel (docs/adr/0062): cria o
  # rascunho na primeira vez e atualiza nas seguintes. O autor é quem começou e
  # não muda quando outra pessoa continua. Só a criação gera evento de
  # auditoria (o autosave roda a cada pausa de digitação). Editor ainda em
  # branco não cria rascunho nenhum.
  class Save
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
      @draft.name.blank? && @draft.change_reason.blank? && @draft.permission_ids.blank?
    end

    def record_creation
      AuditEvents::RecordAuditEvent.call(
        event_type: :role_draft_created,
        request: @request,
        metadata: RoleDrafts::Remove.metadata_for(@draft)
      )
    end
  end
end
