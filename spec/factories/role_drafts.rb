FactoryBot.define do
  factory :role_draft do
    association :author, factory: :admin
    sequence(:name) { |n| "rascunho-#{n}" }
  end
end
