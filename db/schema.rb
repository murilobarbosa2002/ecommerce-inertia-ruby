# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_12_08_120000) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "active_storage_attachments", force: :cascade do |t|
    t.string "name", null: false
    t.string "record_type", null: false
    t.bigint "record_id", null: false
    t.bigint "blob_id", null: false
    t.datetime "created_at", null: false
    t.index [ "blob_id" ], name: "index_active_storage_attachments_on_blob_id"
    t.index [ "record_type", "record_id", "name", "blob_id" ], name: "index_active_storage_attachments_uniqueness", unique: true
  end

  create_table "active_storage_blobs", force: :cascade do |t|
    t.string "key", null: false
    t.string "filename", null: false
    t.string "content_type"
    t.text "metadata"
    t.string "service_name", null: false
    t.bigint "byte_size", null: false
    t.string "checksum"
    t.datetime "created_at", null: false
    t.index [ "key" ], name: "index_active_storage_blobs_on_key", unique: true
  end

  create_table "active_storage_variant_records", force: :cascade do |t|
    t.bigint "blob_id", null: false
    t.string "variation_digest", null: false
    t.index [ "blob_id", "variation_digest" ], name: "index_active_storage_variant_records_uniqueness", unique: true
  end

  create_table "admin_drafts", force: :cascade do |t|
    t.bigint "admin_id"
    t.bigint "author_id"
    t.bigint "role_id"
    t.string "first_name"
    t.string "last_name"
    t.string "email_address"
    t.string "phone"
    t.string "change_reason"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index [ "admin_id" ], name: "index_admin_drafts_on_admin_id_unique", unique: true, where: "(admin_id IS NOT NULL)"
    t.index [ "author_id" ], name: "index_admin_drafts_on_author_id_new_unique", unique: true, where: "(admin_id IS NULL)"
    t.index [ "role_id" ], name: "index_admin_drafts_on_role_id"
  end

  create_table "admin_recovery_codes", force: :cascade do |t|
    t.bigint "admin_id", null: false
    t.string "code_digest", null: false
    t.datetime "used_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index [ "admin_id" ], name: "index_admin_recovery_codes_on_admin_id"
    t.index [ "code_digest" ], name: "index_admin_recovery_codes_on_code_digest", unique: true
  end

  create_table "admin_sessions", force: :cascade do |t|
    t.bigint "admin_id", null: false
    t.string "ip_address"
    t.string "user_agent"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.datetime "expires_at", null: false
    t.index [ "admin_id" ], name: "index_admin_sessions_on_admin_id"
  end

  create_table "admins", force: :cascade do |t|
    t.string "email_address", null: false
    t.string "password_digest", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.integer "failed_login_attempts", default: 0, null: false
    t.datetime "locked_at"
    t.string "otp_secret"
    t.boolean "otp_required_for_login", default: false, null: false
    t.datetime "last_otp_at"
    t.bigint "role_id", null: false
    t.string "quick_action_keys", default: [], null: false, array: true
    t.string "first_name", null: false
    t.string "last_name", null: false
    t.string "phone"
    t.jsonb "shortcut_bindings", default: {}, null: false
    t.boolean "keyboard_shortcuts_enabled", default: true, null: false
    t.index [ "email_address" ], name: "index_admins_on_email_address", unique: true
    t.index [ "role_id" ], name: "index_admins_on_role_id"
  end

  create_table "audit_events", force: :cascade do |t|
    t.integer "event_type", null: false
    t.bigint "admin_id"
    t.inet "ip_address"
    t.string "user_agent"
    t.jsonb "metadata", default: {}, null: false
    t.datetime "created_at", null: false
    t.bigint "performed_by_admin_id"
    t.index [ "admin_id" ], name: "index_audit_events_on_admin_id"
    t.index [ "created_at" ], name: "index_audit_events_on_created_at"
    t.index [ "event_type" ], name: "index_audit_events_on_event_type"
    t.index [ "performed_by_admin_id" ], name: "index_audit_events_on_performed_by_admin_id"
  end

  create_table "permissions", force: :cascade do |t|
    t.string "key", limit: 100, null: false
    t.string "description", limit: 500, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index [ "key" ], name: "index_permissions_on_key", unique: true
  end

  create_table "role_drafts", force: :cascade do |t|
    t.bigint "role_id"
    t.bigint "author_id"
    t.string "name"
    t.bigint "permission_ids", array: true
    t.string "change_reason"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index [ "author_id" ], name: "index_role_drafts_on_author_id_new_unique", unique: true, where: "(role_id IS NULL)"
    t.index [ "role_id" ], name: "index_role_drafts_on_role_id_unique", unique: true, where: "(role_id IS NOT NULL)"
  end

  create_table "role_permissions", force: :cascade do |t|
    t.bigint "role_id", null: false
    t.bigint "permission_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index [ "permission_id" ], name: "index_role_permissions_on_permission_id"
    t.index [ "role_id", "permission_id" ], name: "index_role_permissions_on_role_id_and_permission_id", unique: true
    t.index [ "role_id" ], name: "index_role_permissions_on_role_id"
  end

  create_table "roles", force: :cascade do |t|
    t.string "name", limit: 100, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index [ "name" ], name: "index_roles_on_name", unique: true
  end

  create_table "store_settings", force: :cascade do |t|
    t.string "name", limit: 100, default: "", null: false
    t.boolean "singleton_guard", default: true, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index [ "singleton_guard" ], name: "index_store_settings_on_singleton_guard", unique: true
  end

  create_table "versions", force: :cascade do |t|
    t.string "whodunnit"
    t.datetime "created_at"
    t.bigint "item_id", null: false
    t.string "item_type", null: false
    t.string "event", null: false
    t.text "object"
    t.text "object_changes"
    t.string "change_reason", limit: 500
    t.index [ "item_type", "item_id" ], name: "index_versions_on_item_type_and_item_id"
  end

  add_foreign_key "active_storage_attachments", "active_storage_blobs", column: "blob_id"
  add_foreign_key "active_storage_variant_records", "active_storage_blobs", column: "blob_id"
  add_foreign_key "admin_drafts", "admins", column: "author_id", on_delete: :nullify
  add_foreign_key "admin_drafts", "admins", on_delete: :cascade
  add_foreign_key "admin_drafts", "roles", on_delete: :nullify
  add_foreign_key "admin_recovery_codes", "admins"
  add_foreign_key "admin_sessions", "admins"
  add_foreign_key "admins", "roles"
  add_foreign_key "audit_events", "admins", column: "performed_by_admin_id", on_delete: :nullify
  add_foreign_key "audit_events", "admins", on_delete: :nullify
  add_foreign_key "role_drafts", "admins", column: "author_id", on_delete: :nullify
  add_foreign_key "role_drafts", "roles", on_delete: :cascade
  add_foreign_key "role_permissions", "permissions"
  add_foreign_key "role_permissions", "roles"
end
