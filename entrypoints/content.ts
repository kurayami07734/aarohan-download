export default defineContentScript({
  matches: ["https://alumni.aarohan.hpcl.in/*"],
  main() {
    let observer: MutationObserver | null = null;
    let activeDialog: Element | null = null;

    function findDialog(): Element | null {
      const dialogs = document.querySelectorAll(".sapMDialogOpen");
      return dialogs.length > 0 ? (dialogs[0] as Element) : null;
    }

    function findDownloadButton(dialog: Element): HTMLButtonElement | null {
      const btns = dialog.querySelectorAll('button[id$="DownloadButton"]');
      if (btns.length > 0) return btns[0] as HTMLButtonElement;

      const footer = dialog.querySelector(".sapMDialogFooter");
      if (!footer) return null;

      const textBtns = footer.querySelectorAll("button");
      for (const btn of textBtns) {
        if (btn.textContent?.toLowerCase().includes("download")) {
          return btn as HTMLButtonElement;
        }
      }
      return null;
    }

    function patchButton(btn: HTMLButtonElement) {
      if (btn.classList.contains("sapMBtnDisabled") === false) return;

      const cloned = btn.cloneNode(true) as HTMLButtonElement;

      cloned.removeAttribute("disabled");
      cloned.classList.remove("sapMBtnDisabled");
      cloned.classList.add("sapMBtnHoverable", "sapMFocusable");

      const newBtn = btn.parentElement?.replaceChild(cloned, btn);
      if (!newBtn) return;

      cloned.addEventListener("click", async (e) => {
        e.stopPropagation();

        try {
          const pdfViewer = (window as any).pdfViewer;
          if (pdfViewer?.downloadPDF) {
            pdfViewer.downloadPDF();

            const stored = await browser.storage.local.get({
              rescuedPdfCount: 0,
            });
            const count = ((stored.rescuedPdfCount as number) || 0) + 1;
            await browser.storage.local.set({ rescuedPdfCount: count });
          }
        } catch (err) {
          console.error("PDF download failed:", err);
        }
      });
    }

    function handleDialogOpen() {
      const dialog = findDialog();
      if (!dialog || dialog === activeDialog) return;

      activeDialog = dialog;
      const btn = findDownloadButton(dialog);

      if (btn) {
        patchButton(btn);
      } else {
        browser.runtime.sendMessage({ type: "BUTTON_NOT_FOUND" });
      }
    }

    function startObserver() {
      observer = new MutationObserver((mutations) => {
        for (const mut of mutations) {
          if (mut.addedNodes.length > 0) {
            handleDialogOpen();
            break;
          }
        }
      });

      observer.observe(document.body, { childList: true, subtree: true });
    }

    function stopObserver() {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
    }

    function checkExistingDialog() {
      const dialog = findDialog();
      if (!dialog) return;

      const btn = findDownloadButton(dialog);
      if (btn) patchButton(btn);
    }

    checkExistingDialog();
    startObserver();

    window.addEventListener("unload", stopObserver);
  },
});
