import { defineConfig } from "wxt";
import vuetify from "vite-plugin-vuetify";

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ["@wxt-dev/module-vue"],

  vite: () => ({
    plugins: [
      // Enable auto-importing of Vuetify components
      vuetify({ autoImport: true }),
    ],
  }),
});
