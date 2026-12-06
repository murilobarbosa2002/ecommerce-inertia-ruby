import { useState } from "react";

import { type AuthBrandProps } from "./AuthBrand.types";
import { authBrand } from "./AuthBrand.variants";

export default function AuthBrand({ name, logoUrl }: AuthBrandProps) {
  const slots = authBrand();
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const showLogo = logoUrl !== null && failedUrl !== logoUrl;

  return (
    <div className={slots.root()}>
      <span className={slots.mark()}>
        {showLogo ? (
          <img
            src={logoUrl}
            alt=""
            className="size-full object-cover"
            onError={() => {
              setFailedUrl(logoUrl);
            }}
          />
        ) : (
          <span aria-hidden="true">{name.trim().charAt(0).toUpperCase()}</span>
        )}
      </span>
      <span className={slots.name()}>{name}</span>
    </div>
  );
}
