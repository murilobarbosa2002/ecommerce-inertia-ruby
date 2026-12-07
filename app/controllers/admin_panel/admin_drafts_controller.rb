module AdminPanel
  # Autosave dos formulários de admin (docs/adr/0060). Responde com redirect de
  # volta para a própria página, que o Inertia recarrega só com a prop `draft`
  # (partial reload), sem aviso e sem sair da tela.
  class AdminDraftsController < AdminPanel::BaseController
    require_permission :manage_admins

    def create
      draft = find_or_build_draft
      AdminDrafts::Save.call(draft: draft, attributes: draft_params, author: Current.admin, request: request)
      redirect_back_or_to admin_admins_path
    end

    def update
      draft = AdminDraft.find(params[:id])
      AdminDrafts::Save.call(draft: draft, attributes: draft_params, author: Current.admin, request: request)
      redirect_back_or_to admin_admins_path
    end

    def destroy
      draft = AdminDraft.find(params[:id])
      AdminDrafts::Remove.call(draft: draft, reason: :discarded, request: request)
      redirect_back_or_to admin_admins_path
    end

    private

    # Um rascunho por admin editado e um de "novo admin" por autor: repetir o
    # create reaproveita o que já existe em vez de falhar no índice único.
    def find_or_build_draft
      if params[:admin_id].present?
        target = Admin.find(params[:admin_id])
        AdminDraft.find_or_initialize_by(admin_id: target.id)
      else
        AdminDraft.for_new_admin.find_or_initialize_by(author_id: Current.admin.id)
      end
    end

    def draft_params
      params.permit(:first_name, :last_name, :email_address, :phone, :change_reason, :role_id)
    end
  end
end
