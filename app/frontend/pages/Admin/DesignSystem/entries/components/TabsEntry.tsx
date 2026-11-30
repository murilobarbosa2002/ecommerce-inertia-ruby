import { useTranslation } from "react-i18next";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/shared/tabs/Tabs";

export default function TabsEntry() {
  const { t } = useTranslation();

  return (
    <Tabs defaultValue="one" className="max-w-md">
      <TabsList>
        <TabsTrigger value="one" count={12}>
          {t("admin.designSystem.demo.tabOne")}
        </TabsTrigger>
        <TabsTrigger value="two" count={0}>
          {t("admin.designSystem.demo.tabTwo")}
        </TabsTrigger>
        <TabsTrigger value="three">
          {t("admin.designSystem.demo.tabThree")}
        </TabsTrigger>
      </TabsList>
      <TabsContent value="one">
        {t("admin.designSystem.demo.tabOneContent")}
      </TabsContent>
      <TabsContent value="two">
        {t("admin.designSystem.demo.tabTwoContent")}
      </TabsContent>
      <TabsContent value="three">
        {t("admin.designSystem.demo.tabThreeContent")}
      </TabsContent>
    </Tabs>
  );
}
