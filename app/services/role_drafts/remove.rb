module RoleDrafts
  # Apaga um rascunho de papel (docs/adr/0062), sempre deixando rastro:
  # `discarded` quando alguém descarta, `published` quando o papel foi salvo de
  # verdade (a criação ou a edição já é auditada por conta própria).
  class Remove
    REASONS = { discarded: :role_draft_discarded, published: :role_draft_published }.freeze

    def self.call(...)
      new(...).call
    end

    # draft_id, se era "new" ou "edit" e o nome do papel, para o evento seguir
    # identificável depois que o rascunho e até o papel deixarem de existir.
    def self.metadata_for(draft)
      { draft_id: draft.id, kind: draft.kind, role_name: draft.role&.name || draft.name }
    end

    def initialize(draft:, reason:, request: nil)
      @draft = draft
      @event_type = REASONS.fetch(reason)
      @request = request
    end

    def call
      RoleDraft.transaction do
        AuditEvents::RecordAuditEvent.call(
          event_type: @event_type,
          request: @request,
          metadata: self.class.metadata_for(@draft)
        )
        @draft.destroy!
      end
    end
  end
end
