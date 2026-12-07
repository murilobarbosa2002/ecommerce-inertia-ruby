module Admins
  class Search
    DEFAULT_PER_PAGE = 20

    # Mapeia a chave de ordenação (vinda da DataTable, frontend) pra uma
    # expressão SQL confiável — nunca o nome da coluna vindo direto de
    # params (docs/adr/0010, query sempre parametrizada). direction é
    # restrito a "asc"/"desc" no initialize, então a interpolação abaixo
    # nunca carrega valor de usuário sem passar por um whitelist antes.
    SORT_COLUMNS = {
      "name" => %w[admins.first_name admins.last_name],
      "email_address" => %w[admins.email_address],
      "role_name" => %w[roles.name]
    }.freeze

    STATUSES = %w[active blocked no_two_factor].freeze
    TWO_FACTOR_STATES = { "on" => true, "off" => false }.freeze

    Result = Struct.new(
      :admins, :page, :per_page, :total_count, :total_pages, :counts, :last_login_at, keyword_init: true
    )

    def self.call(...)
      new(...).call
    end

    # Contagem de cada aba sobre todos os admins, sem busca nem filtros: o
    # número da aba descreve a categoria, não o resultado atual da lista.
    # "drafts" conta os rascunhos de admin (docs/adr/0060), que não são admins.
    def self.counts
      locked = Admin.currently_locked.count
      total = Admin.count
      without_two_factor = Admin.where(otp_required_for_login: false).count

      { all: total, active: total - locked, blocked: locked,
        no_two_factor: without_two_factor, two_factor: total - without_two_factor,
        drafts: AdminDraft.count }
    end

    def initialize(query: nil, sort: nil, direction: nil, page: 1, per_page: DEFAULT_PER_PAGE,
                   role_ids: nil, two_factor: nil, status: nil)
      @query = query.presence
      @role_ids = Array(role_ids).compact_blank
      @two_factor = Array(two_factor).select { |state| TWO_FACTOR_STATES.key?(state) }.map { |state| TWO_FACTOR_STATES[state] }.uniq
      @status = STATUSES.include?(status) ? status : nil
      @sort_column = SORT_COLUMNS.key?(sort) ? sort : "name"
      @direction = direction == "desc" ? "DESC" : "ASC"
      @page = [ page.to_i, 1 ].max
      @per_page = per_page
    end

    def call
      scope = Admin.includes(:role).joins(:role)
      scope = apply_query(scope)
      scope = apply_filters(scope)
      order_clause = SORT_COLUMNS.fetch(@sort_column).map { |column| "#{column} #{@direction}" }.join(", ")
      scope = scope.order(Arel.sql(order_clause))

      total_count = scope.count
      admins = scope.limit(@per_page).offset((@page - 1) * @per_page)

      Result.new(
        admins: admins,
        page: @page,
        per_page: @per_page,
        total_count: total_count,
        total_pages: total_count.zero? ? 1 : (total_count.to_f / @per_page).ceil,
        counts: self.class.counts,
        last_login_at: last_login_at(admins)
      )
    end

    private

    # Um login_succeeded mais recente por admin da página, numa consulta só.
    def last_login_at(admins)
      AuditEvent.login_succeeded.where(admin_id: admins.map(&:id)).group(:admin_id).maximum(:created_at)
    end

    def apply_filters(scope)
      scope = scope.where(role_id: @role_ids) if @role_ids.any?
      scope = scope.where(otp_required_for_login: @two_factor) unless @two_factor.empty?

      case @status
      when "active" then scope.where.not(id: Admin.currently_locked.select(:id))
      when "blocked" then scope.merge(Admin.currently_locked)
      when "no_two_factor" then scope.where(otp_required_for_login: false)
      else scope
      end
    end

    def apply_query(scope)
      return scope unless @query

      pattern = "%#{ActiveRecord::Base.sanitize_sql_like(@query)}%"
      scope.where(
        "admins.first_name ILIKE :pattern OR admins.last_name ILIKE :pattern " \
        "OR admins.email_address ILIKE :pattern OR roles.name ILIKE :pattern",
        pattern: pattern
      )
    end
  end
end
