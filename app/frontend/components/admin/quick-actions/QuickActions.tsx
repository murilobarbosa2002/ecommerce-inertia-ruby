import { useState } from "react";
import { router } from "@inertiajs/react";
import { Settings } from "lucide-react";
import { useTranslation } from "react-i18next";

import DirectionalSwap from "@/components/motion/DirectionalSwap";
import Pagination from "@/components/admin/pagination/Pagination";
import Button from "@/components/shared/button/Button";
import Card from "@/components/shared/card/Card";
import Checkbox from "@/components/shared/checkbox/Checkbox";
import Dialog from "@/components/shared/dialog/Dialog";
import EmptyState from "@/components/shared/empty-state/EmptyState";
import Input from "@/components/shared/input/Input";
import Label from "@/components/shared/label/Label";
import Link from "@/components/shared/link/Link";
import Switch from "@/components/shared/switch/Switch";
import quickActionsCatalog from "@/config/quickActions";
import filterQuickActions from "@/lib/quick-actions/filterQuickActions";
import {
  buildSequence,
  conflictingKeys,
  effectiveBindings,
  formatSequence,
  isValidShortcutKey,
  keyOfSequence,
  pinnedKeys,
  sequencePrefix,
} from "@/lib/quick-actions/shortcutBindings";
import { admin_quick_actions_path } from "@/routes";

import { type QuickActionsProps } from "./QuickActions.types";

const PAGE_SIZE = 5;

export default function QuickActions({
  permissions,
  shortcuts,
  quickActionKeys,
  className,
}: QuickActionsProps) {
  const { t } = useTranslation();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [page, setPage] = useState(1);
  const [direction, setDirection] = useState<1 | -1>(1);

  const allowed = filterQuickActions(quickActionsCatalog, permissions);
  const effectiveKeys = pinnedKeys(allowed, quickActionKeys);
  const visible = allowed.filter((action) =>
    effectiveKeys.includes(action.key),
  );
  const bindings = effectiveBindings(allowed, shortcuts.bindings);

  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = visible.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const [selectedKeys, setSelectedKeys] = useState<string[]>(effectiveKeys);
  const [letters, setLetters] = useState<Record<string, string>>({});
  const [enabled, setEnabled] = useState(shortcuts.enabled);

  const selectedActions = allowed.filter((action) =>
    selectedKeys.includes(action.key),
  );
  const conflicts = conflictingKeys(selectedActions, letters);

  const openDialog = () => {
    setSelectedKeys(effectiveKeys);
    setLetters(
      Object.fromEntries(
        allowed.map((action) => [
          action.key,
          keyOfSequence(bindings[action.key]),
        ]),
      ),
    );
    setEnabled(shortcuts.enabled);
    setDialogOpen(true);
  };

  const changeLetter = (key: string, value: string) => {
    const letter = value.slice(-1).toLowerCase();
    if (letter !== "" && !isValidShortcutKey(letter)) return;
    setLetters((current) => ({ ...current, [key]: letter }));
  };

  const save = () => {
    setIsSaving(true);
    router.patch(
      admin_quick_actions_path(),
      {
        quick_action_keys: selectedKeys,
        shortcut_bindings: Object.fromEntries(
          selectedActions.map((action) => [
            action.key,
            letters[action.key]
              ? buildSequence(action, letters[action.key])
              : "",
          ]),
        ),
        keyboard_shortcuts_enabled: enabled,
      },
      {
        onFinish: () => {
          setIsSaving(false);
          setDialogOpen(false);
        },
      },
    );
  };

  return (
    <Card className={`overflow-hidden p-0 ${className ?? ""}`}>
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <h2 className="text-[13.5px] leading-[normal] font-medium text-fg">
          {t("admin.dashboard.show.quickActions.title")}
        </h2>
        {allowed.length > 0 && (
          <Button
            type="button"
            intent="ghost"
            size="icon"
            className="-my-1.5 -mr-2 size-8"
            aria-label={t("admin.dashboard.show.quickActions.configure")}
            onClick={openDialog}
          >
            <Settings className="size-4" aria-hidden="true" />
          </Button>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="p-4">
          <EmptyState
            titleAs="h3"
            title={t("admin.dashboard.show.quickActions.emptyTitle")}
            description={t(
              "admin.dashboard.show.quickActions.emptyDescription",
            )}
          />
        </div>
      ) : (
        <DirectionalSwap swapKey={safePage} direction={direction}>
          <ul className="grid gap-0.5 p-2">
            {pageItems.map((action) => (
              <li key={action.key}>
                <Link
                  href={action.href()}
                  className="flex items-center gap-2.5 rounded-control p-2 text-[13.5px] text-fg-muted transition-colors hover:bg-surface-muted hover:text-fg"
                >
                  <action.icon className="size-4 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">
                    {t(action.labelKey)}
                  </span>
                  {shortcuts.enabled && bindings[action.key] ? (
                    <kbd
                      aria-hidden="true"
                      data-shortcut-key=""
                      className="font-mono text-[11px] font-normal text-fg-subtle"
                    >
                      {formatSequence(bindings[action.key])}
                    </kbd>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </DirectionalSwap>
      )}

      <div className="px-2 pb-2 empty:hidden">
        <Pagination
          page={safePage}
          totalPages={totalPages}
          onPrevious={() => {
            setDirection(-1);
            setPage(safePage - 1);
          }}
          onNext={() => {
            setDirection(1);
            setPage(safePage + 1);
          }}
        />
      </div>

      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        width="wide"
        title={t("admin.dashboard.show.quickActions.dialogTitle")}
        description={t("admin.dashboard.show.quickActions.dialogDescription")}
      >
        <div className="mb-4 flex items-start gap-3 rounded-control border border-line p-3">
          <Switch
            id="shortcuts-enabled"
            checked={enabled}
            onCheckedChange={setEnabled}
          />
          <div className="min-w-0">
            <Label htmlFor="shortcuts-enabled" className="mb-0">
              {t("admin.dashboard.show.quickActions.keyboardEnabled")}
            </Label>
            <p className="mt-1 text-xs text-fg-muted">
              {t("admin.dashboard.show.quickActions.keyboardEnabledHint")}
            </p>
          </div>
        </div>

        <fieldset className="max-h-[50vh] space-y-2 overflow-x-hidden overflow-y-auto">
          {allowed.map((action) => {
            const selected = selectedKeys.includes(action.key);
            const conflicting = conflicts.includes(action.key);

            return (
              <div key={action.key} className="flex items-center gap-2">
                <Checkbox
                  id={`quick-action-${action.key}`}
                  checked={selected}
                  onCheckedChange={(checked) => {
                    setSelectedKeys((current) =>
                      checked === true
                        ? [...current, action.key]
                        : current.filter((key) => key !== action.key),
                    );
                  }}
                />
                <Label
                  htmlFor={`quick-action-${action.key}`}
                  className="mb-0 min-w-0 flex-1"
                >
                  {t(action.labelKey)}
                </Label>
                {action.permission ? (
                  <code
                    data-permission-badge=""
                    className="shrink-0 font-mono text-[11px] text-fg-subtle"
                  >
                    {action.permission}
                  </code>
                ) : null}
                {selected && enabled ? (
                  <span className="flex shrink-0 items-center gap-1">
                    <kbd className="rounded-sm border border-line-strong px-[5px] font-mono text-[11px] text-fg-muted uppercase">
                      {sequencePrefix(action)}
                    </kbd>
                    <Input
                      value={letters[action.key] ?? ""}
                      onChange={(event) => {
                        changeLetter(action.key, event.target.value);
                      }}
                      maxLength={2}
                      inputMode="text"
                      autoComplete="off"
                      invalid={conflicting}
                      aria-invalid={conflicting}
                      aria-label={t(
                        "admin.dashboard.show.quickActions.keyFor",
                        { name: t(action.labelKey) },
                      )}
                      className="h-8 w-10 px-0 text-center font-mono uppercase"
                    />
                  </span>
                ) : null}
              </div>
            );
          })}
        </fieldset>

        {conflicts.length > 0 ? (
          <p role="alert" className="mt-3 text-xs text-danger-text">
            {t("admin.dashboard.show.quickActions.keyConflict")}
          </p>
        ) : null}

        <div className="mt-6 flex justify-end gap-2">
          <Button
            type="button"
            intent="ghost"
            onClick={() => {
              setDialogOpen(false);
            }}
          >
            {t("admin.dashboard.show.quickActions.cancel")}
          </Button>
          <Button
            type="button"
            onClick={save}
            disabled={isSaving || conflicts.length > 0}
          >
            {isSaving
              ? t("admin.dashboard.show.quickActions.saving")
              : t("admin.dashboard.show.quickActions.save")}
          </Button>
        </div>
      </Dialog>
    </Card>
  );
}
