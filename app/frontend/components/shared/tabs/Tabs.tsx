import { type ComponentProps, useRef } from "react";
import { Tabs as RadixTabs } from "radix-ui";

import useSlidingIndicator from "@/hooks/useSlidingIndicator";

import {
  tabsContent,
  tabsCount,
  tabsIndicator,
  tabsList,
  tabsTrigger,
} from "./Tabs.variants";

export const Tabs = RadixTabs.Root;

type TabsListProps = Omit<ComponentProps<typeof RadixTabs.List>, "ref">;

// O traço de 2px desliza (mola) até a aba ativa; useSlidingIndicator o mede.
export function TabsList({ children, ...props }: TabsListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  useSlidingIndicator(
    listRef,
    indicatorRef,
    '[role="tab"][data-state="active"]',
  );

  return (
    <RadixTabs.List ref={listRef} className={tabsList()} {...props}>
      {children}
      <span
        ref={indicatorRef}
        aria-hidden="true"
        data-tabs-indicator=""
        className={tabsIndicator()}
      />
    </RadixTabs.List>
  );
}

type TabsTriggerProps = ComponentProps<typeof RadixTabs.Trigger> & {
  // Contagem em pílula depois do rótulo (ex. itens na aba).
  count?: number;
};

export function TabsTrigger({ count, children, ...props }: TabsTriggerProps) {
  return (
    <RadixTabs.Trigger className={tabsTrigger()} {...props}>
      {children}
      {count !== undefined && (
        <span data-tabs-count="" className={tabsCount()}>
          {count}
        </span>
      )}
    </RadixTabs.Trigger>
  );
}

export function TabsContent(props: ComponentProps<typeof RadixTabs.Content>) {
  return <RadixTabs.Content className={tabsContent()} {...props} />;
}
