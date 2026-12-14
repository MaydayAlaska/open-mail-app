/** Disegna i PDF con pdf.js: la webview di Linux non lo sa fare da sola. */

/** Oltre, l'anteprima si ferma: il resto si legge aprendo l'allegato. */
export const PDF_MAX_PAGES = 20;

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
  });
  try {
    const doc = await task.promise;
    for (let n = 1; n <= Math.min(doc.numPages, PDF_MAX_PAGES); n++) {
      const page = await doc.getPage(n);
      if (signal.aborted) break;
      const base = page.getViewport({ scale: 1 });
      const scale = ((target.clientWidth || base.width) / base.width) * (window.devicePixelRatio || 1);
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      target.appendChild(canvas);
      await page.render({ canvas, viewport }).promise;
    }
    return doc.numPages;
  } finally {
    await task.destroy();
  }
}
