module AuditTimeline
  # Linha do tempo da auditoria (docs/adr/0063): junta, numa só lista paginada,
  # os eventos de negócio (AuditEvent) e as mudanças de registro do PaperTrail
  # (admin, papel, permissão do papel e nome da loja), que o docs/adr/0013 já
  # previa como dois mecanismos de uma tela só. A ordenação e a paginação são
  # feitas no banco, sobre a união das duas fontes, e só depois os registros da
  # página são carregados.
  class Search
    DEFAULT_PER_PAGE = 10

    # Mudança de registro entra na lista com um tipo próprio, filtrável junto
    # com os tipos de AuditEvent. O valor é o do filtro; o do PaperTrail é o evento.
    RECORD_TYPES = {
      "record_created" => "create",
      "record_updated" => "update",
      "record_destroyed" => "destroy"
    }.freeze

    TRACKED_ITEM_TYPES = %w[Admin Role RolePermission StoreSetting].freeze

    Result = Struct.new(:entries, :page, :per_page, :total_count, :total_pages, keyword_init: true)
    Entry = Struct.new(:source, :record, keyword_init: true)

    def self.call(...)
      new(...).call
    end

    def self.filter_types
      AuditEvent.event_types.keys + RECORD_TYPES.keys
    end

    def initialize(
      query: nil, event_types: nil, performed_by_admin_ids: nil, from: nil, to: nil,
      direction: nil, page: 1, per_page: DEFAULT_PER_PAGE
    )
      @query = query.presence
      # nil (parâmetro nunca enviado) é "todos os tipos"; [] (enviado, mas
      # vazio) é uma escolha explícita de "nenhum". `&` restringe aos tipos
      # reais, já que isto vem de params de query string.
      @types = event_types.nil? ? self.class.filter_types : (Array(event_types) & self.class.filter_types)
      @performed_by_admin_ids = Array(performed_by_admin_ids).presence
      @from = from
      @to = to
      @direction = direction == "asc" ? "ASC" : "DESC"
      @page = [ page.to_i, 1 ].max
      @per_page = per_page
    end

    def call
      entries = Arel::Table.new(:entries)
      source = events_scope.arel.union(:all, changes_scope.arel).as("entries")
      total_count = connection.select_value(
        Arel::SelectManager.new.from(source).project(Arel.star.count)
      ).to_i
      rows = connection.select_rows(ordered_page(source, entries))

      Result.new(
        entries: load_entries(rows),
        page: @page,
        per_page: @per_page,
        total_count: total_count,
        total_pages: total_count.zero? ? 1 : (total_count.to_f / @per_page).ceil
      )
    end

    private

    def ordered_page(source, entries)
      order = ->(column) { @direction == "ASC" ? column.asc : column.desc }
      Arel::SelectManager.new.from(source)
        .project(entries[:source], entries[:entry_id])
        .order(order.call(entries[:happened_at]), order.call(entries[:source]), order.call(entries[:entry_id]))
        .take(@per_page.to_i)
        .skip((@page - 1) * @per_page)
    end

    def connection
      ActiveRecord::Base.connection
    end

    def events_scope
      types = @types & AuditEvent.event_types.keys
      scope = AuditEvent.where(event_type: types)
      scope = scope.where(performed_by_admin_id: @performed_by_admin_ids) if @performed_by_admin_ids
      scope = scope.where(created_at: @from..) if @from
      scope = scope.where(created_at: ..@to) if @to
      scope = scope.where(id: events_matching_query) if @query
      scope.select("'event' AS source, audit_events.id AS entry_id, audit_events.created_at AS happened_at")
    end

    def changes_scope
      events = RECORD_TYPES.values_at(*(@types & RECORD_TYPES.keys))
      scope = PaperTrail::Version.where(item_type: TRACKED_ITEM_TYPES, event: events)
      scope = scope.where(whodunnit: @performed_by_admin_ids.map(&:to_s)) if @performed_by_admin_ids
      scope = scope.where(created_at: @from..) if @from
      scope = scope.where(created_at: ..@to) if @to
      scope = scope.where(id: changes_matching_query) if @query
      scope.select("'change' AS source, versions.id AS entry_id, versions.created_at AS happened_at")
    end

    def events_matching_query
      AuditEvent
        .joins(
          "LEFT JOIN admins AS subject_admins ON subject_admins.id = audit_events.admin_id " \
          "LEFT JOIN admins AS actor_admins ON actor_admins.id = audit_events.performed_by_admin_id"
        )
        .where(
          "subject_admins.email_address ILIKE :pattern OR actor_admins.email_address ILIKE :pattern",
          pattern: pattern
        ).select(:id)
    end

    # Quem fez a mudança (whodunnit guarda o id do admin como texto) ou, quando
    # a mudança é num admin, o e-mail dele.
    def changes_matching_query
      PaperTrail::Version.where(
        "versions.whodunnit IN (SELECT id::text FROM admins WHERE email_address ILIKE :pattern) " \
        "OR (versions.item_type = 'Admin' AND versions.item_id IN " \
        "(SELECT id FROM admins WHERE email_address ILIKE :pattern))",
        pattern: pattern
      ).select(:id)
    end

    def pattern
      "%#{ActiveRecord::Base.sanitize_sql_like(@query)}%"
    end

    # Carrega os registros da página (uma consulta por fonte) e devolve na
    # ordem em que o banco ordenou.
    def load_entries(rows)
      event_ids = rows.filter_map { |source, id| id.to_i if source == "event" }
      change_ids = rows.filter_map { |source, id| id.to_i if source == "change" }
      events = AuditEvent.where(id: event_ids).includes(:admin, performed_by_admin: :role).index_by(&:id)
      changes = PaperTrail::Version.where(id: change_ids).index_by(&:id)

      rows.map do |source, id|
        record = source == "event" ? events.fetch(id.to_i) : changes.fetch(id.to_i)
        Entry.new(source: source, record: record)
      end
    end
  end
end
