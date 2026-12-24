import { useCallback, useEffect, useRef, useState } from 'react';
import type { MenuNode } from '../data/menus';
import { Commands, NATIVE_KEYS } from '../utils/menu';

export type MenuBarMode = 'hover' | 'system';

const IS_MAC = typeof navigator !== 'undefined' && /Mac/.test(navigator.platform);

/** Altezza della barra, in pixel della pagina. */
const BAR = 30;
/** Quanto dura l'animazione: la stessa di `--menu-motion` nel CSS. */
const MOTION_MS = 850;

const inTauri = () => typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;

const IS_LINUX = typeof navigator !== 'undefined' && /Linux/.test(navigator.userAgent);

/**
 * Quanto è alta la zona sensibile in cima. Su Windows la finestra senza cornice tiene sul bordo
 * superiore una fascia invisibile per il ridimensionamento: il puntatore lì non arriva alla pagina.
 */
const IS_WINDOWS = typeof navigator !== 'undefined' && /Windows/.test(navigator.userAgent);
const EDGE = IS_WINDOWS ? 12 : 4;

/** Su Linux riserva (o toglie, con `bar` = 0) la striscia invisibile sopra la finestra. */
async function setStrip(bar: number, open: boolean) {
  if (!IS_LINUX || !inTauri()) return false;
  const { invoke } = await import('@tauri-apps/api/core');
  const active = await invoke<boolean>('menu_strip', {
    height: Math.round(bar * window.devicePixelRatio),
    open,
  });
  document.documentElement.style.setProperty('--strip', active ? `${bar}px` : '0px');
  return active;
}

const wait = (ms: number) => new Promise<void>((done) => window.setTimeout(done, ms));

/** Aspetta che la pagina abbia la nuova altezza, senza restare appesi se non arriva. */
const resized = async (ready: () => boolean) => {
  for (let i = 0; i < 20 && !ready(); i++) await wait(10);
};

export interface MenuView {
  /** `grow`: la finestra si allunga verso l'alto. `push`: l'interfaccia scende. */
  kind: 'grow' | 'push';
  /** Altezza dell'interfaccia a barra chiusa. */
  base: string;
  /** Falso all'inizio e in chiusura: è il passaggio che il CSS anima. */
  shown: boolean;
}

/** Gli iframe del lettore non fanno risalire click e tasti alla finestra padre. */
function watchFrames(onDown: () => void, onKey: (e: KeyboardEvent) => void) {
  const frameDocs = () =>
    [...document.querySelectorAll('iframe')].flatMap((f) => {
      try {
        return f.contentDocument ? [f.contentDocument] : [];
      } catch {
        return [];
      }
    });
  const attach = () => {
    for (const doc of frameDocs()) {
      doc.addEventListener('mousedown', onDown, true);
      doc.addEventListener('keydown', onKey, true);
    }
  };
  const detach = () => {
    for (const doc of frameDocs()) {
      doc.removeEventListener('mousedown', onDown, true);
      doc.removeEventListener('keydown', onKey, true);
    }
  };
  const observer = new MutationObserver(() => {
    detach();
    attach();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  attach();
  return () => {
    observer.disconnect();
    detach();
  };
}

/**
 * La barra «di sistema» fuori da macOS: sempre visibile, dentro la cornice della finestra.
 * Quella nativa di GTK e Windows finirebbe fuori dalla cornice, che è disegnata dalla pagina.
 */
export function useFixedMenu(mode: MenuBarMode) {
  const visible = mode === 'system' && !IS_MAC;
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const close = useCallback(() => setOpenMenu(null), []);
  const open = openMenu !== null;

  useEffect(() => {
    if (!visible || !open) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target?.closest('.menubar-title, .menubar-panel')) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      e.stopPropagation();
      close();
    };
    const unwatchFrames = watchFrames(close, onKey);
    window.addEventListener('mousedown', onDown, true);
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('blur', close);
    return () => {
      unwatchFrames();
      window.removeEventListener('mousedown', onDown, true);
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('blur', close);
    };
  }, [visible, open, close]);

  return { visible, openMenu, setOpenMenu, close };
}

/**
 * La barra che compare portando il puntatore sul bordo superiore. La finestra si allunga verso
 * l'alto, così l'interfaccia resta dov'è; su Windows, a tutto schermo, ingrandita, o quando sopra
 * non c'è posto, è l'interfaccia ad abbassarsi.
 */
export function useHoverMenu(enabled: boolean) {
  const [view, setView] = useState<MenuView | null>(null);
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const state = useRef({
    open: false,
    menu: false,
    /** La striscia di Linux è riservata. */
    strip: false,
    /** Dove comincia la barra, contando dall'alto della pagina. */
    top: 0,
    grown: null as { h: number; y: number } | null,
  });
  const queue = useRef(Promise.resolve());
  const timer = useRef<number>();
  state.current.menu = openMenu !== null;

  const enqueue = (job: () => Promise<void>) => {
    queue.current = queue.current.then(job).catch((err) => console.error('Barra dei menu', err));
  };

  const show = useCallback(() => {
    window.clearTimeout(timer.current);
    if (state.current.open) return;
    state.current.open = true;
    enqueue(async () => {
      const height = window.innerHeight;
      let base = `${height}px`;
      let kind: MenuView['kind'] = 'push';
      let grow: (() => Promise<void>) | null = null;
      if (state.current.strip) {
        base = `calc(100vh - ${BAR}px)`;
        const { getCurrentWindow, currentMonitor } = await import('@tauri-apps/api/window');
        const pos = await getCurrentWindow().outerPosition();
        const monitor = await currentMonitor();
        const ceiling = monitor?.workArea?.position.y ?? monitor?.position.y;
        // Con la finestra in cima allo schermo la striscia finirebbe sotto il pannello.
        if (ceiling === undefined || pos.y >= ceiling) kind = 'grow';
        await setStrip(BAR, true);
      } else if (inTauri() && !IS_LINUX && !IS_WINDOWS) {
        const { getCurrentWindow, currentMonitor, PhysicalPosition, PhysicalSize } = await import(
          '@tauri-apps/api/window'
        );
        const win = getCurrentWindow();
        if (!(await win.isFullscreen()) && !(await win.isMaximized())) {
          // La scala della pagina, che può essere frazionaria: quella della finestra è intera.
          const h = Math.round(BAR * window.devicePixelRatio);
          const size = await win.innerSize();
          const pos = await win.outerPosition();
          const monitor = await currentMonitor();
          const ceiling = monitor?.workArea?.position.y ?? monitor?.position.y;
          if (ceiling !== undefined && pos.y - h >= ceiling) {
            kind = 'grow';
            grow = async () => {
              await win.setPosition(new PhysicalPosition(pos.x, pos.y - h));
              await win.setSize(new PhysicalSize(size.width, size.height + h));
              state.current.grown = { h, y: pos.y };
              await resized(() => window.innerHeight > height);
            };
          }
        }
      }
      // Prima si blocca l'interfaccia dov'è, poi la finestra le cresce sopra.
      state.current.top = kind === 'push' && state.current.strip ? BAR : 0;
      setView({ kind, base, shown: false });
      await wait(30);
      // Se la finestra non si lascia allungare, scende l'interfaccia: la barra deve comparire comunque.
      if (grow) {
        await grow().catch((err) => {
          console.error('Barra dei menu', err);
          setView((v) => v && { ...v, kind: 'push' });
        });
      }
      setView((v) => v && { ...v, shown: true });
    });
  }, []);

  const hide = useCallback(() => {
    window.clearTimeout(timer.current);
    setOpenMenu(null);
    if (!state.current.open) return;
    state.current.open = false;
    enqueue(async () => {
      setView((v) => v && { ...v, shown: false });
      await wait(MOTION_MS);
      const grown = state.current.grown;
      state.current.grown = null;
      if (grown) {
        const { getCurrentWindow, PhysicalPosition, PhysicalSize } = await import('@tauri-apps/api/window');
        const win = getCurrentWindow();
        const height = window.innerHeight;
        const size = await win.innerSize();
        const pos = await win.outerPosition();
        await win.setSize(new PhysicalSize(size.width, size.height - grown.h));
        // Si torna alla quota di partenza solo se la finestra è davvero salita.
        if (pos.y < grown.y && grown.y - pos.y <= grown.h) {
          await win.setPosition(new PhysicalPosition(pos.x, grown.y));
        }
        await resized(() => window.innerHeight < height);
      }
      setView(null);
      if (state.current.strip) await setStrip(BAR, false);
    });
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const later = (ms: number) => {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(hide, ms);
    };
    const onMove = (e: MouseEvent) => {
      if (!state.current.open) {
        if (e.clientY <= (state.current.strip ? BAR : 0) + EDGE && !e.buttons) show();
      } else if (!state.current.menu && e.clientY > state.current.top + BAR + 40) later(250);
      else window.clearTimeout(timer.current);
    };
    const onLeave = (e: MouseEvent) => {
      // Uscendo dall'alto, nella fascia di ridimensionamento, la barra va mostrata.
      if (!state.current.open) {
        if (e.clientY <= EDGE && !e.buttons && !state.current.strip) show();
        return;
      }
      if (!state.current.menu) later(800);
    };
    const onDown = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target || !target.closest('.menubar')) {
        hide();
      } else if (state.current.menu && !target.closest('.menubar-title, .menubar-panel')) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !state.current.open) return;
      e.preventDefault();
      e.stopPropagation();
      hide();
    };
    // Ingrandendo e ripristinando la finestra la striscia va tolta e rimessa.
    const reserve = () =>
      enqueue(async () => {
        state.current.strip = await setStrip(BAR, state.current.open);
      });
    let resizing = 0;
    const onResize = () => {
      window.clearTimeout(resizing);
      resizing = window.setTimeout(reserve, 100);
    };
    const unwatchFrames = watchFrames(() => hide(), onKey);
    reserve();
    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown, true);
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('blur', hide);
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      unwatchFrames();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown, true);
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('blur', hide);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', onResize);
      window.clearTimeout(resizing);
      hide();
      enqueue(async () => {
        state.current.strip = false;
        await setStrip(0, false);
      });
    };
  }, [enabled, show, hide]);

  return { view, openMenu, setOpenMenu, hide };
}

/** Voci che macOS sa eseguire da soli, con la loro scorciatoia. */
const PREDEFINED: Record<string, 'Cut' | 'Copy' | 'Paste' | 'SelectAll' | 'Undo' | 'Redo'> = {
  cut: 'Cut',
  copy: 'Copy',
  paste: 'Paste',
  selectAll: 'SelectAll',
  undo: 'Undo',
  redo: 'Redo',
};

/**
 * La barra dei menu di macOS, in cima allo schermo. C'è sempre, anche con la barra «a comparsa»,
 * per le scorciatoie. Si ricostruisce solo quando cambiano voci, spunte o voci attive.
 */
export function useNativeMenu(menus: MenuNode[], commands: Commands, checked: Set<string>) {
  const latest = useRef(commands);
  latest.current = commands;
  const signature = JSON.stringify([
    menus,
    Object.keys(commands).filter((id) => commands[id]),
    [...checked],
  ]);
  useEffect(() => {
    if (!IS_MAC || !inTauri()) return;
    let stale = false;
    const apply = async () => {
      const { Menu, Submenu, MenuItem, CheckMenuItem, PredefinedMenuItem } = await import('@tauri-apps/api/menu');
      const build = async (node: MenuNode): Promise<any> => {
        if (node === '-') return PredefinedMenuItem.new({ item: 'Separator' });
        if (node.items) {
          return Submenu.new({ text: node.label, items: await Promise.all(node.items.map(build)) });
        }
        const id = node.id ?? '';
        if (PREDEFINED[id]) return PredefinedMenuItem.new({ item: PREDEFINED[id], text: node.label });
        const options = {
          text: node.label,
          enabled: Boolean(latest.current[id]),
          // Senza modificatore la scorciatoia scatterebbe anche mentre si scrive.
          // Le voci spente non tengono la scorciatoia, e Canc resta al campo in cui si scrive.
          accelerator: node.key?.startsWith('ctrl+') && latest.current[id] && !NATIVE_KEYS.has(node.key) &&
            node.key !== 'ctrl+backspace'
            ? node.key.replace('ctrl', 'CmdOrCtrl').replace('alt', 'Alt').replace('shift', 'Shift')
            : undefined,
          action: () => {
            const run = latest.current[id];
            if (run) run();
          },
        };
        return checked.has(id) ? CheckMenuItem.new({ ...options, checked: true }) : MenuItem.new(options);
      };
      const menu = await Menu.new({ items: await Promise.all(menus.map(build)) });
      if (stale) return;
      await menu.setAsAppMenu();
    };
    // Più modifiche di fila fanno una sola ricostruzione.
    const wait = window.setTimeout(() => void apply().catch((err) => console.error('Menu di sistema', err)), 150);
    return () => {
      stale = true;
      window.clearTimeout(wait);
    };
  }, [signature]);
}
