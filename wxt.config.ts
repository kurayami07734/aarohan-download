import { defineConfig } from "wxt";
import vuetify from "vite-plugin-vuetify";
import { resolve } from "path";

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ["@wxt-dev/module-vue"],

  webExt: {
    chromiumProfile: resolve(".wxt/chrome-data"),
    keepProfileChanges: true,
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
