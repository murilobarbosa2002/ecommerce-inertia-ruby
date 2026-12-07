# Rascunho de admin (docs/adr/0060): o que alguém digitou no formulário de
# novo admin (admin_id vazio) ou de editar admin (admin_id do alvo) e ainda
# não salvou. Nunca guarda a senha. O celular é criptografado como em admins
# (docs/adr/0010); os demais campos são os mesmos que admins guarda em claro.
class CreateAdminDrafts < ActiveRecord::Migration[8.1]
  def change
    create_table :admin_drafts do |t|
      # Alvo do rascunho de edição; some junto com o admin excluído.
      t.references :admin, foreign_key: { on_delete: :cascade }, null: true, index: false
      # Quem começou o rascunho; o rascunho sobrevive à exclusão dessa conta.
      t.references :author, foreign_key: { to_table: :admins, on_delete: :nullify }, null: true, index: false
      t.references :role, foreign_key: { on_delete: :nullify }, null: true
      t.string :first_name
      t.string :last_name
      t.string :email_address
      t.string :phone
      t.string :change_reason

      t.timestamps
    end

    # Um rascunho por admin editado; e um rascunho de "novo admin" por autor.
    add_index :admin_drafts, :admin_id, unique: true, where: "admin_id IS NOT NULL",
              name: "index_admin_drafts_on_admin_id_unique"
    add_index :admin_drafts, :author_id, unique: true, where: "admin_id IS NULL",
              name: "index_admin_drafts_on_author_id_new_unique"
  end
end
