import { type ReactNode } from "react";

import { errorScreen } from "./ErrorScreen.variants";

export default function ErrorScreen({ children }: { children: ReactNode }) {
  return (
    <main className={errorScreen()}>
      <div className="w-full max-w-[720px]">{children}</div>
    </main>
  );
}
