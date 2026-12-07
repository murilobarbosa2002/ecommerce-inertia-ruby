# Rascunho de papel (docs/adr/0062): o que alguém digitou no editor de novo
# papel (role_id vazio) ou de editar papel (role_id do alvo) e ainda não salvou.
class CreateRoleDrafts < ActiveRecord::Migration[8.1]
  def change
    create_table :role_drafts do |t|
      # Alvo do rascunho de edição; some junto com o papel excluído.
      t.references :role, foreign_key: { on_delete: :cascade }, null: true, index: false
      # Quem começou o rascunho; o rascunho sobrevive à exclusão dessa conta.
      t.references :author, foreign_key: { to_table: :admins, on_delete: :nullify }, null: true, index: false
      t.string :name
      # Nulo = a pessoa ainda não mexeu nas permissões; vazio = desmarcou todas.
      t.bigint :permission_ids, array: true
      t.string :change_reason

      t.timestamps
    end

    add_index :role_drafts, :role_id, unique: true, where: "role_id IS NOT NULL",
              name: "index_role_drafts_on_role_id_unique"
    add_index :role_drafts, :author_id, unique: true, where: "role_id IS NULL",
              name: "index_role_drafts_on_author_id_new_unique"
  end
end
