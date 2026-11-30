import { useState } from "react";
import { useTranslation } from "react-i18next";

import Badge from "@/components/shared/badge/Badge";
import DataTable from "@/components/shared/data-table/DataTable";
import {
  type DataTableColumn,
  type DataTableSort,
} from "@/components/shared/data-table/DataTable.types";
import Button from "@/components/shared/button/Button";

import GalleryExample from "../../components/GalleryExample";

interface DemoRow {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default function DataTableEntry() {
  const { t } = useTranslation();
  const [sort, setSort] = useState<DataTableSort | null>(null);
  const [loading, setLoading] = useState(false);
  const [empty, setEmpty] = useState(false);

  const rows: DemoRow[] = [
    {
      id: 1,
      name: t("admin.designSystem.demo.person1"),
      email: "maria@example.com",
      role: t("admin.designSystem.demo.role1"),
    },
    {
      id: 2,
      name: t("admin.designSystem.demo.person2"),
      email: "joao@example.com",
      role: t("admin.designSystem.demo.role2"),
    },
    {
      id: 3,
      name: t("admin.designSystem.demo.person3"),
      email: "ana@example.com",
      role: t("admin.designSystem.demo.role2"),
    },
  ];

  const sorted = sort
    ? [...rows].sort((a, b) => {
        const left = a[sort.column as keyof DemoRow].toString();
        const right = b[sort.column as keyof DemoRow].toString();
        return sort.direction === "asc"
          ? left.localeCompare(right)
          : right.localeCompare(left);
      })
    : rows;

  const columns: DataTableColumn<DemoRow>[] = [
    {
      key: "name",
      header: t("admin.designSystem.demo.name"),
      sortable: true,
      render: (row) => row.name,
    },
    {
      key: "email",
      header: t("admin.designSystem.demo.email"),
      sortable: true,
      render: (row) => row.email,
    },
    {
      key: "role",
      header: t("admin.designSystem.demo.role"),
      render: (row) => <Badge tone="brand">{row.role}</Badge>,
    },
  ];

  const changeSort = (column: string) => {
    setSort((current) =>
      current?.column === column && current.direction === "asc"
        ? { column, direction: "desc" }
        : { column, direction: "asc" },
    );
  };

  return (
    <div className="space-y-4">
      <GalleryExample label={t("admin.designSystem.sections.states")}>
        <Button
          intent="secondary"
          onClick={() => {
            setLoading((value) => !value);
          }}
        >
          {t("admin.designSystem.states.loading")}
        </Button>
        <Button
          intent="secondary"
          onClick={() => {
            setEmpty((value) => !value);
          }}
        >
          {t("admin.designSystem.demo.emptyTitle")}
        </Button>
      </GalleryExample>
      <DataTable
        columns={columns}
        rows={empty ? [] : sorted}
        getRowKey={(row) => row.id}
        sort={sort}
        onSortChange={changeSort}
        isLoading={loading}
        emptyTitle={t("admin.designSystem.demo.emptyTitle")}
        emptyDescription={t("admin.designSystem.demo.emptyDescription")}
      />
    </div>
  );
}
