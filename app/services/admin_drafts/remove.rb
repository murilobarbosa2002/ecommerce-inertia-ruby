module AdminDrafts
  # Apaga um rascunho (docs/adr/0060), sempre deixando rastro: `discarded`
  # quando alguém descarta, `published` quando o admin foi salvo de verdade
  # (a criação ou a edição já é auditada por conta própria; este evento só diz
  # que o rascunho virou dado real).
  class Remove
    REASONS = { discarded: :admin_draft_discarded, published: :admin_draft_published }.freeze

    def self.call(...)
      new(...).call
    end

    def initialize(draft:, reason:, request: nil)
      @draft = draft
      @event_type = REASONS.fetch(reason)
      @request = request
    end

    def call
      AdminDraft.transaction do
        AuditEvents::RecordAuditEvent.call(
          event_type: @event_type,
          admin: @draft.admin,
          request: @request,
          metadata: { draft_id: @draft.id, kind: @draft.kind }
        )
        @draft.destroy!
      end
    end
  end
end
