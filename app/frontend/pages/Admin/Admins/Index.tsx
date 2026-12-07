import { Head, Link, router } from "@inertiajs/react";
import { UserPlus, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

import Button from "@/components/shared/button/Button";
import Pagination from "@/components/admin/pagination/Pagination";
import PageHeader from "@/components/admin/page-header/PageHeader";
import withPanelLayout from "@/components/admin/panel-layout/withPanelLayout";
import { button } from "@/components/shared/button/Button.variants";
import ShortcutKey from "@/components/shared/shortcut-key/ShortcutKey";
import DataTable from "@/components/shared/data-table/DataTable";
import DataTableSearchInput from "@/components/shared/data-table/data-table-search-input/DataTableSearchInput";
import useDataTable from "@/components/shared/data-table/useDataTable";
import useShortcutSequence from "@/hooks/useShortcutSequence";
import { new_admin_admin_path } from "@/routes";

import getAdminColumns from "./adminColumns";
import getAdminDraftColumns from "./adminDraftColumns";
import AdminDraftRowActions from "./components/AdminDraftRowActions";
import AdminRowActionsButtons from "./components/AdminRowActionsButtons";
import AdminActivity from "./components/AdminActivity";
import AdminFilters from "./components/AdminFilters";
import AdminStatusTabs from "./components/AdminStatusTabs";
import useAdminFilters from "./components/useAdminFilters";
import { type AdminsIndexProps } from "./Index.types";

export default function AdminsIndex({
  admins,
  counts,
  roles,
  open_admin_id: openAdminId,
  activity,
}: AdminsIndexProps) {
  const { t } = useTranslation();
  const newAdminSequence = useShortcutSequence("new_admin");
  const {
    search,
    sort,
    isLoading,
    changeSearch,
    changeSort,
    changePage,
    reload,
  } = useDataTable({
    only: ["admins", "counts", "open_admin_id", "activity"],
    paramPrefix: "admins",
  });
  const filters = useAdminFilters({ reload });

  const columns = getAdminColumns(t, new Date());

  const syncOpenAdmin = (key: string | number | null) => {
    router.reload({
      only: ["open_admin_id", "activity"],
      data: { admins_open: key ?? "" },
    });
  };

  return (
    <>
      <Head title={t("admin.admins.index.title")} />

      <PageHeader
        icon={Users}
        eyebrow={{
          section: t("shared.panelLayout.sections.administration"),
          context: t("shared.pageHeader.requires", {
            permission: "manage_admins",
          }),
        }}
        title={t("admin.admins.index.title")}
        description={t("admin.admins.index.description")}
        metrics={[
          { value: counts.all, label: t("admin.admins.index.metricTotal") },
          {
            value: counts.two_factor,
            label: t("admin.admins.index.metricTwoFactor"),
            live: true,
          },
          {
            value: counts.blocked,
            label: t("admin.admins.index.metricBlocked"),
          },
        ]}
        tabs={
          <AdminStatusTabs
            value={filters.status}
            counts={counts}
            onChange={filters.changeStatus}
          />
        }
        action={
          <Link
            href={new_admin_admin_path()}
            className={button({ intent: "primary", size: "sm" })}
          >
            <UserPlus className="size-4" aria-hidden="true" />
            {t("admin.admins.index.newButtonLabel")}
            {newAdminSequence ? (
              <ShortcutKey>{newAdminSequence}</ShortcutKey>
            ) : null}
          </Link>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <DataTableSearchInput
          value={search}
          onChange={changeSearch}
          placeholder={t("admin.admins.index.searchPlaceholder")}
          className="max-w-sm min-w-48 flex-1"
        />
        {admins.kind === "admins" && (
          <AdminFilters
            roles={roles}
            roleIds={filters.roleIds}
            twoFactor={filters.twoFactor}
            onRolesChange={filters.changeRoles}
            onTwoFactorChange={filters.changeTwoFactor}
          />
        )}
      </div>

      {admins.kind === "drafts" ? (
        <DataTable
          columns={getAdminDraftColumns(t, new Date())}
          rows={admins.records}
          getRowKey={(draft) => draft.id}
          isLoading={isLoading}
          emptyTitle={t("admin.admins.draft.emptyTitle")}
          emptyDescription={t("admin.admins.draft.emptyDescription")}
          rowActions={(draft) => <AdminDraftRowActions draft={draft} />}
        />
      ) : (
        <DataTable
          columns={columns}
          rows={admins.records}
          getRowKey={(admin) => admin.id}
          sort={sort}
          onSortChange={changeSort}
          isLoading={isLoading}
          emptyTitle={t("admin.admins.index.emptyTitle")}
          emptyDescription={t("admin.admins.index.emptyDescription")}
          emptyAction={
            filters.activeFilterCount > 0 || search ? (
              <Button
                type="button"
                intent="outline"
                size="sm"
                onClick={filters.clearFilters}
              >
                {t("admin.admins.filters.clearAll")}
              </Button>
            ) : null
          }
          selectedRowKey={openAdminId}
          onSelectedRowKeyChange={syncOpenAdmin}
          renderDetail={(admin) => (
            <>
              <dl className="border-t border-line py-3">
                <dt className="mb-1.5 text-xs font-medium tracking-wide text-fg-subtle uppercase">
                  {t("admin.admins.index.accountColumn")}
                </dt>
                <dd className="text-sm text-fg">
                  {admin.locked
                    ? t("admin.admins.index.accountBlocked")
                    : t("admin.admins.index.accountActive")}
                </dd>
              </dl>
              {activity !== null && openAdminId === admin.id ? (
                <AdminActivity events={activity} />
              ) : null}
            </>
          )}
          rowActions={(admin) => <AdminRowActionsButtons admin={admin} />}
        />
      )}

      <p className="mt-3 font-mono text-xs text-fg-subtle">
        {t("admin.admins.index.shownOfTotal", {
          shown: admins.total_count,
          total: admins.kind === "drafts" ? counts.drafts : counts.all,
        })}
      </p>

      <Pagination
        page={admins.page}
        totalPages={admins.total_pages}
        disabled={isLoading}
        onPrevious={() => {
          changePage(admins.page - 1);
        }}
        onNext={() => {
          changePage(admins.page + 1);
        }}
      />
    </>
  );
}

AdminsIndex.layout = withPanelLayout("admin.admins.index.title");
