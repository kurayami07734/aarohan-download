import { defineConfig } from "wxt";
import vuetify from "vite-plugin-vuetify";

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ["@wxt-dev/module-vue"],

  webExt: {
    chromiumArgs: [
      "--user-data-dir=.wxt/chrome-data",
    ],
    disabled: false,
  },

  manifest: {
    permissions: ["downloads", "scripting", "storage"],
    host_permissions: ["https://alumni.aarohan.hpcl.in/*"],
  },

  vite: () => ({
    plugins: [
      // Enable auto-importing of Vuetify components
      vuetify({ autoImport: true }),
    ],
  }),
});
