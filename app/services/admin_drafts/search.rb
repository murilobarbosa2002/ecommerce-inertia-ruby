module AdminDrafts
  # Rascunhos de admin para a aba "Rascunhos" da lista (docs/adr/0060): os mais
  # recentes primeiro, com a mesma busca por nome e e-mail e a mesma paginação
  # da lista de admins.
  class Search
    DEFAULT_PER_PAGE = 20

    Result = Struct.new(:drafts, :page, :per_page, :total_count, :total_pages, keyword_init: true)

    def self.call(...)
      new(...).call
    end

    def initialize(query: nil, page: 1, per_page: DEFAULT_PER_PAGE)
      @query = query.presence
      @page = [ page.to_i, 1 ].max
      @per_page = per_page
    end

    def call
      scope = AdminDraft.includes(:author, :role, :admin).order(updated_at: :desc, id: :desc)
      scope = apply_query(scope)
      total_count = scope.count

      Result.new(
        drafts: scope.limit(@per_page).offset((@page - 1) * @per_page),
        page: @page,
        per_page: @per_page,
        total_count: total_count,
        total_pages: total_count.zero? ? 1 : (total_count.to_f / @per_page).ceil
      )
    end

    private

    def apply_query(scope)
      return scope unless @query

      pattern = "%#{ActiveRecord::Base.sanitize_sql_like(@query)}%"
      scope.where(
        "admin_drafts.first_name ILIKE :pattern OR admin_drafts.last_name ILIKE :pattern " \
        "OR admin_drafts.email_address ILIKE :pattern",
        pattern: pattern
      )
    end
  end
end
