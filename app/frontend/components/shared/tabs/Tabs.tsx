import { type ComponentProps } from "react";
import { Tabs as RadixTabs } from "radix-ui";

import { tabsContent, tabsList, tabsTrigger } from "./Tabs.variants";

export const Tabs = RadixTabs.Root;

export function TabsList(props: ComponentProps<typeof RadixTabs.List>) {
  return <RadixTabs.List className={tabsList()} {...props} />;
}

export function TabsTrigger(props: ComponentProps<typeof RadixTabs.Trigger>) {
  return <RadixTabs.Trigger className={tabsTrigger()} {...props} />;
}

export function TabsContent(props: ComponentProps<typeof RadixTabs.Content>) {
  return <RadixTabs.Content className={tabsContent()} {...props} />;
}
