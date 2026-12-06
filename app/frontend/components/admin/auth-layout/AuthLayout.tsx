import { usePage } from "@inertiajs/react";
import { Lock, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

import SceneBackground from "@/components/admin/scene-background/SceneBackground";
import StaggerGroup from "@/components/motion/StaggerGroup";
import StaggerItem from "@/components/motion/StaggerItem";
import Banner from "@/components/shared/banner/Banner";
import { type FlashData, type SharedProps } from "@/types";

import AuthBrand from "./auth-brand/AuthBrand";
import { type AuthLayoutProps } from "./AuthLayout.types";
import { authLayout } from "./AuthLayout.variants";

export default function AuthLayout({
  title,
  description,
  icon: Icon = ShieldCheck,
  children,
}: AuthLayoutProps) {
  const { t } = useTranslation();
  const { flash, props: pageProps } = usePage() as {
    flash?: FlashData;
    props?: SharedProps;
  };
  const slots = authLayout();
  const brandName = pageProps?.store?.name ?? t("shared.panelLayout.brand");
  const logoUrl = pageProps?.store?.logo_url ?? null;

  return (
    <>
      <SceneBackground />
      <main className={slots.main()}>
        <StaggerGroup className={slots.wrap()} staggerDelay={0.07}>
          <StaggerItem effect="blur">
            <AuthBrand name={brandName} logoUrl={logoUrl} />
          </StaggerItem>
          <StaggerItem>
            <span className={slots.badge()}>
              <Lock className="size-3" aria-hidden="true" />
              {t("shared.authLayout.badge")}
            </span>
          </StaggerItem>
          <StaggerItem className="w-full">
            <div className={slots.card()}>
              <span className={slots.tile()}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h1 className={slots.title()}>{title}</h1>
              {description && (
                <p className={slots.description()}>{description}</p>
              )}

              {flash?.notice && <Banner tone="notice">{flash.notice}</Banner>}
              {flash?.alert && <Banner tone="alert">{flash.alert}</Banner>}

              {children}
            </div>
          </StaggerItem>
          <StaggerItem effect="blur">
            <p className={slots.footer()}>
              {t("shared.authLayout.restricted")}
            </p>
          </StaggerItem>
        </StaggerGroup>
      </main>
    </>
  );
}
