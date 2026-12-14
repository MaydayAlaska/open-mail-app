export const RELEASES_API = 'https://api.github.com/repos/MaydayAlaska/open-mail-app/releases';

export interface GithubRelease {
  id: number;
  tag_name: string;
  /** Titolo, es. "Open Mail App v0.0.8b": per le beta è lì che sta la versione. */
  name?: string;
  prerelease: boolean;
  draft?: boolean;
  html_url: string;
}

const RELEASE_URL_PREFIX = 'https://github.com/MaydayAlaska/open-mail-app/releases/';

// Accetta "v1.2.3", "0.0.1b", "0.0.1-b", "1.0.0-beta.2".
// Restituisce [major, minor, patch, stabile (1) o beta (0), numero beta].
function parseVersion(tag: string): number[] | null {
  const m = /^v?(\d+)\.(\d+)\.(\d+)(?:-?(b|beta)\.?(\d*))?$/i.exec(tag.trim());
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] ? 0 : 1, Number(m[5] || 0)];
}

function compareVersions(a: number[], b: number[]): number {
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return a[i] - b[i];
  }
  return 0;
}

/** La release più recente tra quelle valide e successive a `current`, altrimenti null. */
export function findUpdate(
  releases: GithubRelease[],
  current: string,
  includeBeta: boolean
): GithubRelease | null {
  let best: GithubRelease | null = null;
  let bestVersion = parseVersion(current);
  if (!bestVersion) return null;

  for (const release of releases) {
    // Le beta stanno tutte sotto il tag `beta`.
    const tag = release.tag_name === 'beta' ? release.name?.split(' ').pop() ?? '' : release.tag_name;
    const version = parseVersion(tag);
    if (!version || release.draft) continue;
    if (!includeBeta && (release.prerelease || version[3] === 0)) continue;
    if (!release.html_url.startsWith(RELEASE_URL_PREFIX)) continue;
    if (compareVersions(version, bestVersion) > 0) {
      best = release;
      bestVersion = version;
    }
  }
  return best;
}

/** Il nome della versione da mostrare: per le beta sta nel titolo, non nel tag. */
export const versionLabel = (release: GithubRelease) =>
  release.name?.split(' ').pop() ?? release.tag_name;
