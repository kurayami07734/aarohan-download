<script lang="ts" setup>
import { ref, onMounted } from "vue";

const count = ref(0);
const enabled = ref(true);
const snackbar = ref(false);
const snackbarText = ref("");

onMounted(async () => {
  const stored = await chrome.storage.local.get([
    "rescuedPdfCount",
    "extensionEnabled",
  ]);
  count.value = stored.rescuedPdfCount || 0;
  enabled.value = stored.extensionEnabled ?? true;
});

async function toggle() {
  enabled.value = !enabled.value;
  await chrome.storage.local.set({ extensionEnabled: enabled.value });
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "BUTTON_NOT_FOUND") {
    snackbarText.value = "Download button not found in dialog";
    snackbar.value = true;
  }
  if (msg.type === "PDF_DOWNLOADED") {
    count.value++;
  }
});
</script>

<template>
  <v-app>
    <v-main>
      <v-container>
        <v-card class="mb-4" elevation="2">
          <v-card-title class="text-h5">SAP PDF Rescuer</v-card-title>
          <v-card-text>
            <div class="text-h4 font-weight-bold">{{ count }}</div>
            <div class="text-caption">Rescued PDFs</div>
          </v-card-text>
        </v-card>

        <v-switch
          v-model="enabled"
          label="Extension Enabled"
          color="primary"
          hide-details
          @update:model-value="toggle"
        />
      </v-container>
    </v-main>

    <v-snackbar v-model="snackbar" color="error" :timeout="3000">
      {{ snackbarText }}
    </v-snackbar>
  </v-app>
</template>

<style scoped>
.v-container {
  width: 300px;
}
</style>
