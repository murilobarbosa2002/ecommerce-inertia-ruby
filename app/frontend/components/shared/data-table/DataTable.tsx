import { useTranslation } from "react-i18next";
import { ChevronRight } from "lucide-react";

import StaggerGroup from "@/components/motion/StaggerGroup";
import StaggerItem from "@/components/motion/StaggerItem";
import { isRowActivation, isRowKeyActivation } from "@/lib/dataTableRow";
import Drawer from "@/components/shared/drawer/Drawer";
import EmptyState from "@/components/shared/empty-state/EmptyState";
import Skeleton from "@/components/shared/skeleton/Skeleton";

import DataTableHeaderCell from "./data-table-header-cell/DataTableHeaderCell";
import { type DataTableProps } from "./DataTable.types";
import { dataTable } from "./DataTable.variants";
import useRowDrawer from "./useRowDrawer";

export default function DataTable<Row>({
  columns,
  rows,
  getRowKey,
  sort = null,
  onSortChange,
  isLoading = false,
  skeletonRows = 5,
  emptyTitle,
  emptyDescription,
  rowActions,
  renderDetail,
  emptyAction,
  selectedRowKey,
  onSelectedRowKeyChange,
}: DataTableProps<Row>) {
  const slots = dataTable();
  const { t } = useTranslation();
  const { openRow, openDrawer, closeDrawer, restoreFocus } = useRowDrawer(
    rows,
    getRowKey,
    onSelectedRowKeyChange
      ? {
          selectedKey: selectedRowKey,
          onSelectedKeyChange: onSelectedRowKeyChange,
        }
      : undefined,
  );

  if (!isLoading && rows.length === 0) {
    return (
      <EmptyState
        titleAs="h3"
        title={emptyTitle}
        description={emptyDescription}
      >
        {emptyAction}
      </EmptyState>
    );
  }

  const primaryColumn = columns[0];
  const secondaryColumn = columns.length > 1 ? columns[1] : undefined;
  const skeletonKeys = Array.from({ length: skeletonRows }, (_, index) =>
    String(index),
  );
  const rowsKey = rows.map((row) => getRowKey(row)).join(",");

  return (
    <>
      <div
        aria-busy={isLoading || undefined}
        className={`hidden lg:block ${slots.root()}`}
      >
        <table className={slots.table()}>
          <thead className={slots.thead()}>
            <tr>
              {columns.map((column) => (
                <DataTableHeaderCell
                  key={column.key}
                  label={column.header}
                  align={column.align}
                  sortable={Boolean(column.sortable)}
                  active={sort?.column === column.key}
                  direction={
                    sort?.column === column.key ? sort.direction : undefined
                  }
                  onSortToggle={() => onSortChange?.(column.key)}
                />
              ))}
              {rowActions && <th scope="col" className={slots.td()} />}
              <th scope="col" className="w-10">
                <span className="sr-only">
                  {t("shared.dataTable.detailColumn")}
                </span>
              </th>
            </tr>
          </thead>
          {isLoading ? (
            <tbody className={slots.tbody()}>
              {skeletonKeys.map((key) => (
                <tr key={`skeleton-${key}`}>
                  {columns.map((column) => (
                    <td key={column.key} className={slots.td()}>
                      <Skeleton className="h-4 w-full max-w-40" />
                    </td>
                  ))}
                  {rowActions && <td className={slots.td()} />}
                  <td className="w-10" />
                </tr>
              ))}
            </tbody>
          ) : (
            <StaggerGroup as="tbody" key={rowsKey} className={slots.tbody()}>
              {rows.map((row) => (
                <StaggerItem
                  as="tr"
                  key={getRowKey(row)}
                  className={slots.row()}
                  tabIndex={0}
                  attributes={{
                    "aria-haspopup": "dialog",
                    "data-selected":
                      openRow !== null && getRowKey(openRow) === getRowKey(row),
                  }}
                  onClick={(event) => {
                    if (isRowActivation(event)) {
                      openDrawer(row, event.currentTarget);
                    }
                  }}
                  onKeyDown={(event) => {
                    if (isRowKeyActivation(event)) {
                      event.preventDefault();
                      openDrawer(row, event.currentTarget);
                    }
                  }}
                >
                  {columns.map((column, index) => (
                    <td
                      key={column.key}
                      className={`${slots.td()} ${index === 0 ? slots.firstCell() : ""} ${column.align === "end" ? "text-right" : ""}`}
                    >
                      {column.render(row)}
                    </td>
                  ))}
                  {rowActions && (
                    <td className={`${slots.td()} text-right`}>
                      {rowActions(row, "table")}
                    </td>
                  )}
                  <td className="w-10 pr-3 text-right">
                    <ChevronRight
                      className={slots.arrow()}
                      aria-hidden="true"
                    />
                  </td>
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </table>
      </div>

      {isLoading ? (
        <ul
          aria-busy="true"
          className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface shadow-card lg:hidden"
        >
          {skeletonKeys.map((key) => (
            <li key={`skeleton-${key}`} className="p-4">
              <Skeleton className="mb-2 h-4 w-2/3" />
              <Skeleton className="h-3 w-1/2" />
            </li>
          ))}
        </ul>
      ) : (
        <StaggerGroup
          as="ul"
          key={rowsKey}
          className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface shadow-card lg:hidden"
        >
          {rows.map((row) => (
            <StaggerItem as="li" key={getRowKey(row)}>
              <button
                type="button"
                onClick={(event) => {
                  openDrawer(row, event.currentTarget);
                }}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-surface-muted"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-fg">
                    {primaryColumn.render(row)}
                  </div>
                  {secondaryColumn && (
                    <div className="truncate text-xs text-fg-subtle">
                      {secondaryColumn.render(row)}
                    </div>
                  )}
                </div>
                <ChevronRight
                  className="size-4 shrink-0 text-fg-subtle"
                  aria-hidden="true"
                />
              </button>
            </StaggerItem>
          ))}
        </StaggerGroup>
      )}

      <Drawer
        open={openRow !== null}
        onOpenChange={(next) => {
          if (!next) closeDrawer();
        }}
        title={openRow ? primaryColumn.render(openRow) : ""}
        onCloseAutoFocus={restoreFocus}
      >
        {openRow && (
          <>
            <StaggerGroup
              as="div"
              staggerDelay={0.07}
              className="divide-y divide-line"
            >
              {columns
                .filter((column) => column.key !== primaryColumn.key)
                .map((column) => (
                  <StaggerItem
                    key={column.key}
                    effect="blur"
                    className="py-3 first:pt-0"
                  >
                    <dl>
                      <dt className="mb-1.5 text-xs font-medium tracking-wide text-fg-subtle uppercase">
                        {column.header}
                      </dt>
                      <dd className="text-sm text-fg">
                        {(column.renderDetail ?? column.render)(openRow)}
                      </dd>
                    </dl>
                  </StaggerItem>
                ))}
            </StaggerGroup>
            {renderDetail?.(openRow)}
            {rowActions && (
              <div className="mt-2 flex flex-col gap-2 border-t border-line pt-4">
                {rowActions(openRow, "drawer")}
              </div>
            )}
          </>
        )}
      </Drawer>
    </>
  );
}
