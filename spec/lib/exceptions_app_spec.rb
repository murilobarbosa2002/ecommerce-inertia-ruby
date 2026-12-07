require "rails_helper"

RSpec.describe ExceptionsApp do
  let(:routes) { ->(_env) { [ 500, {}, [ "rotas" ] ] } }
  let(:fallback) { ->(_env) { [ 404, {}, [ "estatica" ] ] } }
  let(:app) { described_class.new(routes: routes, fallback: fallback) }

  it "leva o erro 500 para as rotas, onde mora a página própria" do
    _status, _headers, body = app.call("PATH_INFO" => "/500")

    expect(body).to eq([ "rotas" ])
  end

  %w[/404 /422 /400 /406-unsupported-browser].each do |path|
    it "deixa #{path} na página estática de public/" do
      _status, _headers, body = app.call("PATH_INFO" => path)

      expect(body).to eq([ "estatica" ])
    end
  end

  it "é a aplicação de exceções configurada no Rails" do
    expect(Rails.application.config.exceptions_app.call("PATH_INFO" => "/nao-e-erro")).to be_an(Array)
  end
end
