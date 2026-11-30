require "rack/attack"

# config/environments/test.rb usa config.cache_store = :null_store. Rack::Attack
# usa Rails.cache por padrão (sem override) — nesse ambiente, qualquer throttle
# é um no-op silencioso: um teste de rate limit passaria mesmo se o throttle
# fosse removido. MemoryStore novo a cada example garante throttle de
# verdade, isolado entre examples — também em system spec: todo login de
# system spec vem do mesmo IP local, e sem store novo por example a contagem
# do throttle de login (10 por IP a cada 3 minutos) se acumula entre specs
# até a suíte inteira começar a receber "Retry later".
RSpec.configure do |config|
  config.before(:each, type: :request) do
    Rack::Attack.cache.store = ActiveSupport::Cache::MemoryStore.new
  end

  config.before(:each, type: :system) do
    Rack::Attack.cache.store = ActiveSupport::Cache::MemoryStore.new
  end
end
