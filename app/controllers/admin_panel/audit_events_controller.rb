module AdminPanel
  class AuditEventsController < AdminPanel::BaseController
    require_permission :view_audit_log

    def index
      result = AuditTimeline::Search.call(
        query: params[:audit_events_search],
        event_types: audit_events_event_types_param,
        performed_by_admin_ids: audit_events_actor_ids_param,
        from: audit_events_date_param(:audit_events_from),
        to: audit_events_date_param(:audit_events_to),
        direction: params[:audit_events_direction],
        page: params[:audit_events_page]
      )

      render inertia: "Admin/AuditEvents/Index", props: {
        entries: {
          records: result.entries.map { |entry| AuditTimeline::Presenter.new(entry).summary },
          page: result.page,
          total_pages: result.total_pages,
          total_count: result.total_count
        },
        actors: actors_json,
        open_entry: open_entry_json
      }
    end

    private

    # Detalhe aberto pela URL (?audit_open=event-12 ou change-7): o IP, o
    # navegador e o diff só saem aqui, para quem já vê a auditoria.
    def open_entry_json
      source, id = params[:audit_open].to_s.split("-", 2)
      record =
        case source
        when "event" then AuditEvent.includes(:admin, performed_by_admin: :role).find_by(id: id)
        when "change" then PaperTrail::Version.where(item_type: AuditTimeline::Search::TRACKED_ITEM_TYPES).find_by(id: id)
        end
      return nil unless record

      AuditTimeline::Presenter.new(AuditTimeline::Search::Entry.new(source: source, record: record)).detail
    end

    def actors_json
      Admin.order(:email_address).map { |admin| { id: admin.id, email_address: admin.email_address } }
    end

    # Mesmo racional de activity_event_types_param em DashboardsController:
    # string separada por vírgula, não array — qs (serializador de query
    # string do Inertia) descarta chave cujo valor seja um array vazio,
    # indistinguível de "nenhum filtro aplicado ainda".
    def audit_events_event_types_param
      return nil unless params.key?(:audit_events_event_types)

      params[:audit_events_event_types].to_s.split(",")
    end

    def audit_events_actor_ids_param
      params[:audit_events_actor_ids].to_s.split(",")
    end

    def audit_events_date_param(key)
      Time.zone.parse(params[key]) if params[key].present?
    rescue ArgumentError, TypeError
      nil
    end
  end
end
