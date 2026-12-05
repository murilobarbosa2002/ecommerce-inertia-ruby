# Atalhos de teclado personalizados por conta (docs/adr/0055): a tecla de cada
# página fixada no card "Atalhos" e o interruptor geral. As páginas do card
# continuam em quick_action_keys.
class AddShortcutPreferencesToAdmins < ActiveRecord::Migration[8.1]
  def change
    add_column :admins, :shortcut_bindings, :jsonb, default: {}, null: false
    add_column :admins, :keyboard_shortcuts_enabled, :boolean, default: true, null: false
  end
end
