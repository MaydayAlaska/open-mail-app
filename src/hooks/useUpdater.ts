import { useCallback, useEffect, useRef, useState } from 'react';
import { findUpdate, GithubRelease, RELEASES_API, versionLabel } from '../utils/updates';
import { canInstallUpdates, installUpdate, restartToUpdate } from '../utils/updater';
import { backendAvailable, openLink } from '../utils/mailBackend';
import { t } from '../i18n';

export type UpdatePhase =
  | 'idle'
  | 'checking'
  | 'up-to-date'
  | 'available'
  /** La pagina della release è stata aperta nel browser. */
  | 'manual'
  | 'downloading'
  | 'installed'
  | 'error';

export interface Updater {
  phase: UpdatePhase;
  message: string;
  /** Avanzamento dello scaricamento, da 0 a 100. */
  percent: number;
  release: GithubRelease | null;
  /** Falso per deb, rpm e Flatpak: si può solo aprire la pagina della release. */
  canInstall: boolean;
  /** La card di avviso va mostrata. */
  notify: boolean;
  check: () => void;
  install: () => void;
  openRelease: () => void;
  restart: () => void;
  dismiss: () => void;
}

interface Options {
  currentVersion: string;
  includeBeta: boolean;
  /** Il controllo all'avvio parte quando diventa vero. */
  autoCheck: boolean;
  /** Con un messaggio in scrittura non si riavvia da soli. */
  busy: boolean;
}

export function useUpdater({ currentVersion, includeBeta, autoCheck, busy }: Options): Updater {
  const [phase, setPhase] = useState<UpdatePhase>('idle');
  const [message, setMessage] = useState('');
  const [percent, setPercent] = useState(0);
  const [release, setRelease] = useState<GithubRelease | null>(null);
  const [canInstall, setCanInstall] = useState(false);
  const [notify, setNotify] = useState(false);
  const busyRef = useRef(busy);
  busyRef.current = busy;
  // Un controllo non deve interrompere un'installazione in corso o già fatta.
  const locked = useRef(false);

  const run = useCallback(
    async (automatic: boolean) => {
      if (locked.current) return;
      if (!automatic) {
        setPhase('checking');
        setMessage(t('settings.checkingForUpdatesOnGithubEllipsis'));
      }
      try {
        const res = await fetch(RELEASES_API);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const latest = findUpdate(await res.json(), currentVersion, includeBeta);
        const installable = latest ? await canInstallUpdates().catch(() => false) : false;
        if (locked.current) return;
        setRelease(latest);
        setCanInstall(installable);
        if (latest) {
          setPhase('available');
          setMessage(t('settings.newVersionAvailable', { versionLabel: versionLabel(latest) }));
          if (automatic) setNotify(true);
        } else {
          setPhase('up-to-date');
          setMessage(t('settings.mailIsUpToDate', { currentVersion }));
          setNotify(false);
        }
      } catch {
        // All'avvio, senza rete, non si disturba.
        if (automatic || locked.current) return;
        setPhase('error');
        setMessage(t('settings.couldNotReachGithubReleases'));
      }
    },
    [currentVersion, includeBeta]
  );

  const checkedAtStartup = useRef(false);
  useEffect(() => {
    if (!autoCheck || checkedAtStartup.current) return;
    checkedAtStartup.current = true;
    void run(true);
  }, [autoCheck, run]);

  const restart = useCallback(() => {
    restartToUpdate().catch((e) => setMessage(String(e)));
  }, []);

  const install = useCallback(async () => {
    if (!release || locked.current) return;
    locked.current = true;
    setPhase('downloading');
    setMessage(t('settings.downloadingEllipsis2'));
    setPercent(0);
    try {
      await installUpdate(release.id, (done) => {
        setPercent(done);
        setMessage(t('settings.downloading2', { done }));
      });
      setPhase('installed');
      setMessage(t('settings.updateReadyRestartMailTo'));
      setNotify(true);
      if (!busyRef.current) restart();
    } catch (e) {
      locked.current = false;
      setPhase('error');
      setMessage(String(e));
    }
  }, [release, restart]);

  const openRelease = useCallback(() => {
    if (!release) return;
    const url = release.html_url;
    if (!backendAvailable()) {
      window.open(url, '_blank', 'noreferrer');
      return;
    }
    // Il browser può aprire la scheda senza venire in primo piano: va detto qui.
    openLink(url)
      .then(() => setMessage(t('settings.downloadPageOpenedInThe')))
      .catch(() => setMessage(t('settings.iCantOpenTheBrowser', { url })))
      .finally(() => setPhase('manual'));
  }, [release]);

  return {
    phase,
    message,
    percent,
    release,
    canInstall,
    notify,
    check: () => void run(false),
    install: () => void install(),
    openRelease,
    restart,
    dismiss: () => setNotify(false),
  };
}
