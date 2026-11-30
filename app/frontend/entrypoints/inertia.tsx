import { createInertiaApp } from "@inertiajs/react";

import NavigationProgress from "@/components/admin/navigation-progress/NavigationProgress";
import MotionProvider from "@/components/motion/MotionProvider";
import "@/i18n";
import { dismissBootScreen } from "@/lib/bootScreen";

void createInertiaApp({
  pages: "../pages",

  serverHead: true,

  title: (title) => title || "Ecommerce Inertia Ruby",

  strictMode: true,

  progress: false,

  withApp(app) {
    return (
      <MotionProvider>
        {app}
        <NavigationProgress />
      </MotionProvider>
    );
  },

  defaults: {
    form: {
      forceIndicesArrayFormatInFormData: false,
      withAllErrors: true,
    },
    visitOptions: () => {
      return { queryStringArrayFormat: "brackets" };
    },
  },
})
  .then(dismissBootScreen)
  .catch((error: unknown) => {
    // This ensures this entrypoint is only loaded on Inertia pages
    // by checking for the presence of the root element (#app by default).
    // Feel free to remove this `catch` if you don't need it.
    if (document.getElementById("app")) {
      throw error;
    } else {
      console.error(
        "Missing root element.\n\n" +
          "If you see this error, it probably means you loaded Inertia.js on non-Inertia pages.\n" +
          'Consider moving <%= vite_typescript_tag "inertia.tsx" %> to the Inertia-specific layout instead.',
      );
    }
  });
