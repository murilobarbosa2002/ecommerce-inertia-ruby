module AdminPanel
  # Autosave do editor de papel (docs/adr/0062). Responde com redirect de volta
  # para a própria página, que o Inertia recarrega só com a prop `draft`
  # (partial reload), sem aviso e sem sair da tela.
  class RoleDraftsController < AdminPanel::BaseController
    require_permission :manage_roles

    def create
      save(find_or_build_draft)
    end

    def update
      save(RoleDraft.find(params[:id]))
    end

    def destroy
      draft = RoleDraft.find(params[:id])
      RoleDrafts::Remove.call(draft: draft, reason: :discarded, request: request)
      redirect_back_or_to admin_roles_path
    end

    private

    def save(draft)
      RoleDrafts::Save.call(draft: draft, attributes: draft_params, author: Current.admin, request: request)
      redirect_back_or_to admin_roles_path
    end

    # Um rascunho por papel editado e um de "papel novo" por autor: repetir o
    # create reaproveita o que já existe em vez de falhar no índice único.
    def find_or_build_draft
      if params[:role_id].present?
        RoleDraft.find_or_initialize_by(role_id: Role.find(params[:role_id]).id)
      else
        RoleDraft.for_new_role.find_or_initialize_by(author_id: Current.admin.id)
      end
    end

    def draft_params
      params.permit(:name, :change_reason, permission_ids: [])
    end
  end
end
