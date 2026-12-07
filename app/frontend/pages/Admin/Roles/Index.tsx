import { Head, Link, router } from "@inertiajs/react";
import { ShieldCheck, ShieldPlus } from "lucide-react";
import { useTranslation } from "react-i18next";

import Pagination from "@/components/admin/pagination/Pagination";
import PageHeader from "@/components/admin/page-header/PageHeader";
import withPanelLayout from "@/components/admin/panel-layout/withPanelLayout";
import { button } from "@/components/shared/button/Button.variants";
import DataTableSearchInput from "@/components/shared/data-table/data-table-search-input/DataTableSearchInput";
import useDataTable from "@/components/shared/data-table/useDataTable";
import Drawer from "@/components/shared/drawer/Drawer";
import EmptyState from "@/components/shared/empty-state/EmptyState";
import ShortcutKey from "@/components/shared/shortcut-key/ShortcutKey";
import useMediaQuery from "@/hooks/useMediaQuery";
import useShortcutSequence from "@/hooks/useShortcutSequence";
import { new_admin_role_path } from "@/routes";

import RoleDetail from "./components/RoleDetail";
import RoleList from "./components/RoleList";
import { type RolesIndexProps } from "./Index.types";

const SIDE_PANEL_QUERY = "(min-width: 1024px)";

export default function RolesIndex({
  roles,
  counts,
  permissions,
  open_role: openRole,
}: RolesIndexProps) {
  const { t } = useTranslation();
  const newRoleSequence = useShortcutSequence("new_role");
  const sidePanel = useMediaQuery(SIDE_PANEL_QUERY);
  const { search, isLoading, changeSearch, changePage } = useDataTable({
    only: ["roles", "counts", "open_role"],
    paramPrefix: "roles",
  });

  const syncOpenRole = (id: number | null) => {
    router.reload({
      only: ["open_role"],
      data: { roles_open: id ?? "" },
    });
  };

  const detail = openRole ? (
    <RoleDetail role={openRole} permissions={permissions} />
  ) : null;

  return (
    <>
      <Head title={t("admin.roles.index.title")} />

      <PageHeader
        icon={ShieldCheck}
        eyebrow={{
          section: t("shared.panelLayout.sections.administration"),
          context: t("shared.pageHeader.requires", {
            permission: "manage_roles",
          }),
        }}
        title={t("admin.roles.index.title")}
        description={t("admin.roles.index.description")}
        metrics={[
          { value: counts.roles, label: t("admin.roles.index.metricRoles") },
          {
            value: counts.permissions,
            label: t("admin.roles.index.metricPermissions"),
          },
        ]}
        action={
          <Link
            href={new_admin_role_path()}
            className={button({ intent: "primary", size: "sm" })}
          >
            <ShieldPlus className="size-4" aria-hidden="true" />
            {t("admin.roles.index.newButtonLabel")}
            {newRoleSequence ? (
              <ShortcutKey>{newRoleSequence}</ShortcutKey>
            ) : null}
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <div className="min-w-0">
          <DataTableSearchInput
            value={search}
            onChange={changeSearch}
            placeholder={t("admin.roles.index.searchPlaceholder")}
            className="mb-4"
          />

          {roles.records.length === 0 ? (
            <EmptyState
              title={t("admin.roles.index.emptyTitle")}
              description={t("admin.roles.index.emptyDescription")}
            />
          ) : (
            <RoleList
              roles={roles.records}
              openRoleId={openRole?.id ?? null}
              isLoading={isLoading}
              onSelect={syncOpenRole}
            />
          )}

          <Pagination
            page={roles.page}
            totalPages={roles.total_pages}
            disabled={isLoading}
            onPrevious={() => {
              changePage(roles.page - 1);
            }}
            onNext={() => {
              changePage(roles.page + 1);
            }}
          />
        </div>

        {sidePanel && (
          <aside
            aria-label={t("admin.roles.detail.panelLabel")}
            className="h-fit rounded-card border border-line glass-surface p-5 lg:sticky lg:top-4"
          >
            {detail ?? (
              <p className="text-sm text-fg-muted">
                {t("admin.roles.detail.selectHint")}
              </p>
            )}
          </aside>
        )}
      </div>

      {!sidePanel && (
        <Drawer
          open={openRole !== null}
          onOpenChange={(next) => {
            if (!next) syncOpenRole(null);
          }}
          title={openRole?.name ?? ""}
        >
          {detail}
        </Drawer>
      )}
    </>
  );
}

RolesIndex.layout = withPanelLayout("admin.roles.index.title");
