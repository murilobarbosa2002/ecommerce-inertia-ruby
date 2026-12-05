import react from "@vitejs/plugin-react";
import inertia from "@inertiajs/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitest/config";
import RubyPlugin from "vite-plugin-ruby";

import { version } from "./package.json";

export default defineConfig({
  define: { __APP_VERSION__: JSON.stringify(version) },
  plugins: [tailwindcss(), RubyPlugin(), inertia(), react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./test/setup.ts"],
    include: ["**/*.test.{ts,tsx}"],
    // Por padrão o Vitest devolve string vazia pra qualquer .css (inclusive
    // com ?raw). tokens.test.ts precisa do texto real pra validar o contraste e
    // fonts.test.ts, o de application.css e dos pacotes de fonte.
    css: {
      include: [
        /styles\/scrollbar\.css/,
        /styles\/motion\.css/,
        /styles\/boot\.css/,
        /styles\/glass\.css/,
        /styles\/scene\.css/,
        /styles\/cursor\.css/,
        /styles\/theme-transition\.css/,
        /styles\/tokens\.css/,
        /entrypoints\/application\.css/,
        /@fontsource-variable\/geist(-mono)?\/index\.css/,
      ],
    },
  },
});
