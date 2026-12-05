module CommandPalette
  # Busca de registros da paleta de comandos (docs/adr/0056): admins e papéis,
  # cada tipo só para quem tem a permissão que a tela do tipo já exige
  # (manage_admins e manage_roles). Sem a permissão, o tipo volta vazio, de modo
  # que a resposta nunca revela se existe um registro que a pessoa não pode ver.
  # Só os campos que a lista do tipo já mostra (nunca celular, segredo de 2FA ou
  # hash de senha).
  class Search
    MIN_QUERY_LENGTH = 2
    MAX_QUERY_LENGTH = 100
    RESULT_LIMIT = 5

    Result = Struct.new(:admins, :roles, keyword_init: true)

    def self.call(...)
      new(...).call
    end

    def initialize(admin:, query:)
      @admin = admin
      @query = query.to_s.strip.first(MAX_QUERY_LENGTH)
    end

    def call
      return Result.new(admins: [], roles: []) if @query.length < MIN_QUERY_LENGTH

      Result.new(admins: admins, roles: roles)
    end

    private

    def admins
      return [] unless permitted?("manage_admins")

      Admins::Search.call(query: @query, per_page: RESULT_LIMIT).admins.to_a
    end

    def roles
      return [] unless permitted?("manage_roles")

      Roles::Search.call(query: @query, per_page: RESULT_LIMIT).roles.to_a
    end

    def permitted?(permission)
      @admin.role.permission?(permission)
    end
  end
end
