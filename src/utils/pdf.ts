/** Disegna i PDF con pdf.js: la webview di Linux non lo sa fare da sola. */

/** Oltre, l'anteprima si ferma: il resto si legge aprendo l'allegato. */
export const PDF_MAX_PAGES = 20;
/** Anteprime per messaggio: con i limiti qui sotto tengono la memoria sotto controllo. */
export const PDF_MAX_PREVIEWS = 4;

/** Il PDF lo sceglie il mittente: senza limiti pochi byte chiederebbero gigabyte di memoria. */
const MAX_PAGE_PIXELS = 8_000_000;
const MAX_TOTAL_PIXELS = 32_000_000;
const MAX_SIDE = 8192;
/** Le immagini dentro il PDF oltre questi pixel si saltano: una scansione A4 a 600 dpi ci sta. */
const MAX_IMAGE_PIXELS = 40_000_000;

/** Caratteri, mappe e decodificatori che pdf.js legge a richiesta (li copia `vite.config.ts`). */
const asset = (dir: string) => new URL(`pdfjs/${dir}/`, document.baseURI).href;

async function pdfjs() {
  const [lib, worker] = await Promise.all([
    import('pdfjs-dist/legacy/build/pdf.mjs'),
    import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'),
  ]);
  lib.GlobalWorkerOptions.workerSrc = worker.default;
  return lib;
}

/** Riempie `target` con una tela per pagina; torna il numero totale di pagine. */
export async function renderPdf(
  data: ArrayBuffer,
  target: HTMLElement,
  signal: AbortSignal
): Promise<number> {
  const { getDocument } = await pdfjs();
  const task = getDocument({
    data: new Uint8Array(data),
    cMapUrl: asset('cmaps'),
    standardFontDataUrl: asset('standard_fonts'),
    wasmUrl: asset('wasm'),
    maxImageSize: MAX_IMAGE_PIXELS,
  });
  try {
    const doc = await task.promise;
    const pages = Math.min(doc.numPages, PDF_MAX_PAGES);
    const pagePixels = Math.min(MAX_PAGE_PIXELS, MAX_TOTAL_PIXELS / pages);
    for (let n = 1; n <= pages; n++) {
      const page = await doc.getPage(n);
      if (signal.aborted) break;
      const base = page.getViewport({ scale: 1 });
      const ratio = window.devicePixelRatio || 1;
      // Nitida quanto lo schermo, ma mai oltre i limiti.
      const scale = Math.min(
        ((target.clientWidth || base.width) / base.width) * ratio,
        Math.sqrt(pagePixels / (base.width * base.height)),
        MAX_SIDE / Math.max(base.width, base.height)
      );
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.floor(viewport.width));
      canvas.height = Math.max(1, Math.floor(viewport.height));
      // Una pagina ridotta per i limiti non va ingrandita di nuovo: occuperebbe chilometri.
      if (canvas.height >= MAX_SIDE) canvas.style.width = `${canvas.width / ratio}px`;
      target.appendChild(canvas);
      await page.render({ canvas, viewport }).promise;
    }
    return doc.numPages;
  } finally {
    await task.destroy();
  }
}
