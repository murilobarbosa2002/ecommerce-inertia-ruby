import { Head, Link, usePage } from "@inertiajs/react";
import {
  CalendarDays,
  LayoutDashboard,
  Lock,
  Plus,
  ShieldOff,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";

import ActivityFeed from "@/components/admin/activity-feed/ActivityFeed";
import PageHeader from "@/components/admin/page-header/PageHeader";
import QuickActions from "@/components/admin/quick-actions/QuickActions";
import StatCard from "@/components/admin/stat-card/StatCard";
import withPanelLayout from "@/components/admin/panel-layout/withPanelLayout";
import Reveal from "@/components/motion/Reveal";
import StaggerGroup from "@/components/motion/StaggerGroup";
import StaggerItem from "@/components/motion/StaggerItem";
import { button } from "@/components/shared/button/Button.variants";
import ShortcutKey from "@/components/shared/shortcut-key/ShortcutKey";
import Card from "@/components/shared/card/Card";
import useShortcutSequence from "@/hooks/useShortcutSequence";
import { formatLongDate, greetingPeriod } from "@/lib/greeting";
import { new_admin_admin_path } from "@/routes";
import { type SharedProps } from "@/types";

import { type DashboardShowProps } from "./Show.types";

export default function DashboardShow({
  stats,
  activity,
  failed_logins: failedLogins,
  quick_action_keys: quickActionKeys,
}: DashboardShowProps) {
  const { t } = useTranslation();
  const newAdminSequence = useShortcutSequence("new_admin");
  const {
    props: {
      current_admin_permissions,
      current_admin: currentAdmin,
      keyboard_shortcuts: keyboardShortcuts,
    },
  } = usePage<SharedProps>();
  const now = new Date();
  const canCreateAdmin = current_admin_permissions.includes("manage_admins");
  const description =
    failedLogins === null
      ? t("admin.dashboard.show.description")
      : failedLogins === 0
        ? t("admin.dashboard.show.descriptionAllClear")
        : t("admin.dashboard.show.descriptionFailedLogins", {
            count: failedLogins,
          });

  return (
    <>
      <Head title={t("admin.dashboard.show.title")} />

      <PageHeader
        variant="hero"
        icon={LayoutDashboard}
        eyebrow={{
          section: t("shared.panelLayout.sections.general"),
          meta: (
            <>
              <CalendarDays className="size-3" aria-hidden="true" />
              <time dateTime={now.toISOString()}>{formatLongDate(now)}</time>
            </>
          ),
        }}
        title={
          currentAdmin
            ? t(`admin.dashboard.show.greeting.${greetingPeriod(now)}`, {
                name: currentAdmin.first_name,
              })
            : t("admin.dashboard.show.title")
        }
        description={description}
        action={
          canCreateAdmin ? (
            <Link
              href={new_admin_admin_path()}
              className={button({ intent: "primary", size: "sm" })}
            >
              <Plus className="size-3.5" aria-hidden="true" />
              {t("admin.dashboard.show.newAdminAction")}
              {newAdminSequence ? (
                <ShortcutKey>{newAdminSequence}</ShortcutKey>
              ) : null}
            </Link>
          ) : undefined
        }
      />

      <StaggerGroup
        as="div"
        className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3"
      >
        <StaggerItem as="div">
          <StatCard
            icon={Users}
            label={t("admin.dashboard.show.stats.totalAdmins")}
            value={stats.total_admins}
          />
        </StaggerItem>
        <StaggerItem as="div">
          <StatCard
            icon={ShieldOff}
            label={t("admin.dashboard.show.stats.adminsWithoutTwoFactor")}
            value={stats.admins_without_two_factor}
          />
        </StaggerItem>
        <StaggerItem as="div">
          <StatCard
            icon={Lock}
            label={t("admin.dashboard.show.stats.lockedAdmins")}
            value={stats.locked_admins}
          />
        </StaggerItem>
      </StaggerGroup>

      <Reveal direction="up" delay={0.1}>
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          <div className="order-2 lg:order-0 lg:col-span-2">
            {activity && (
              <Card>
                <ActivityFeed activity={activity} />
              </Card>
            )}
          </div>

          <QuickActions
            className="order-1 lg:order-0"
            permissions={current_admin_permissions}
            shortcuts={keyboardShortcuts ?? { enabled: true, bindings: {} }}
            quickActionKeys={quickActionKeys}
          />
        </div>
      </Reveal>
    </>
  );
}

DashboardShow.layout = withPanelLayout("admin.dashboard.show.title");
