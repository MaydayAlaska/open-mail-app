import type { EmailMessage } from '../types';

/** Servono abbastanza esempi per parte prima di decidere da soli. */
const MINIMUM = 10;

const words = (m: EmailMessage) =>
  new Set(
    `${m.fromEmail} ${m.fromName} ${m.subject} ${m.body.slice(0, 4000)}`
      .toLowerCase()
      .match(/[\p{L}\p{N}]{3,20}/gu) ?? []
  );

function count(messages: EmailMessage[]) {
  const seen = new Map<string, number>();
  for (const m of messages) for (const w of words(m)) seen.set(w, (seen.get(w) ?? 0) + 1);
  return seen;
}

/**
 * Filtro bayesiano che impara da ciò che è già in archivio: la posta in Indesiderata è
 * l'esempio negativo, quella letta in Inbox e Archivio il positivo. Nessun dato esce.
 */
export function junkClassifier(messages: EmailMessage[]): (m: EmailMessage) => boolean {
  const bad = messages.filter((m) => m.mailbox === 'junk');
  const good = messages.filter(
    (m) => (m.mailbox === 'inbox' || m.mailbox === 'archive') && !m.unread
  );
  if (bad.length < MINIMUM || good.length < MINIMUM) return () => false;
  const badWords = count(bad);
  const goodWords = count(good);
  return (m) => {
    const scores: number[] = [];
    for (const w of words(m)) {
      const b = badWords.get(w) ?? 0;
      const g = goodWords.get(w) ?? 0;
      if (b + g < 3) continue;
      const pb = b / bad.length;
      const pg = g / good.length;
      scores.push(Math.min(0.99, Math.max(0.01, pb / (pb + pg))));
    }
    // Contano le parole più indicative; con poche non si decide.
    const top = scores.sort((a, b) => Math.abs(b - 0.5) - Math.abs(a - 0.5)).slice(0, 15);
    if (top.length < 5) return false;
    const logit = top.reduce((sum, p) => sum + Math.log(p / (1 - p)), 0);
    return 1 / (1 + Math.exp(-logit)) > 0.99;
  };
}
