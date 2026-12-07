FactoryBot.define do
  factory :admin_draft do
    association :author, factory: :admin
    first_name { "Rascunho" }
    last_name { "Em Andamento" }
    sequence(:email_address) { |n| "rascunho#{n}@example.com" }
  end
end
