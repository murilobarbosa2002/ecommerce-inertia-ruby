import { usePage } from "@inertiajs/react";
import { useTranslation } from "react-i18next";

import { type ErrorPageSuggestion } from "@/components/admin/error-page/ErrorPage.types";
import { ERROR_SUGGESTIONS } from "@/config/errorPages";
import quickActions from "@/config/quickActions";
import filterQuickActions from "@/lib/quick-actions/filterQuickActions";
import { type SharedProps } from "@/types";

export default function useErrorSuggestions(): ErrorPageSuggestion[] {
  const { t } = useTranslation();
  const {
    props: { current_admin_permissions: permissions },
  } = usePage<SharedProps>();
  const allowed = filterQuickActions(quickActions, permissions);

  return ERROR_SUGGESTIONS.flatMap((key) => {
    const action = allowed.find((candidate) => candidate.key === key);

    return action ? [{ label: t(action.labelKey), href: action.href() }] : [];
  });
}
