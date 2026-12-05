module AdminPanel
  class QuickActionsController < AdminPanel::BaseController
    # Sem require_permission: é uma preferência pessoal do próprio
    # Current.admin (igual ProfilesController), não uma ação sobre outro
    # admin/recurso — toda autenticação já é exigida pelo
    # AdminPanel::Authentication incluído em BaseController.
    def update
      # Catálogo de chaves válidas (o que cada uma significa, se exige
      # permissão) vive só no frontend (app/frontend/config/quickActions.ts)
      # — o backend não valida contra ele de propósito: uma chave
      # desconhecida/obsoleta salva aqui é inofensiva, só nunca casa com
      # nada no catálogo e é ignorada na exibição. Garante só o formato das
      # chaves e das teclas de atalho (Admin valida o formato e as repetições).
      if Current.admin.update(preferences_params)
        redirect_to root_path, notice: I18n.t("admin.quick_actions.update.success")
      else
        redirect_to root_path, alert: I18n.t("admin.quick_actions.update.invalid")
      end
    end

    private

    def preferences_params
      keys = quick_action_keys_param
      attributes = { quick_action_keys: keys, shortcut_bindings: shortcut_bindings_param(keys) }
      if params.key?(:keyboard_shortcuts_enabled)
        attributes[:keyboard_shortcuts_enabled] = ActiveModel::Type::Boolean.new.cast(params[:keyboard_shortcuts_enabled])
      end
      attributes
    end

    # Tirar uma página do card tira a tecla dela (docs/adr/0055): com a lista
    # de páginas escolhidas, sobra só a tecla das páginas dessa lista. Lista
    # vazia significa "as páginas padrão" (o frontend resolve), então as teclas
    # vão como vieram.
    def shortcut_bindings_param(keys)
      bindings = params.permit(shortcut_bindings: {})[:shortcut_bindings]&.to_h || {}
      keys.empty? ? bindings : bindings.slice(*keys)
    end

    def quick_action_keys_param
      # compact_blank: um array vazio enviado por um form HTML real (sem
      # nenhum checkbox marcado) chega ao Rails como `[""]` (um elemento
      # string vazia), não `[]` — a forma padrão de representar "nenhum
      # valor" num campo múltiplo via x-www-form-urlencoded/multipart.
      # Sem isso, uma string vazia ficaria salva como chave válida.
      params.permit(quick_action_keys: []).fetch(:quick_action_keys, []).compact_blank
    end
  end
end
