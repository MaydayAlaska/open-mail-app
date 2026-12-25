/**
 * Chi suggerire mentre si scrive un destinatario.
 *
 * Punteggio e confronto per parole adattati da mailwoot (https://github.com/blackshrub/mailwoot,
 * `engine/src/people.rs`), GPL-3.0 (testo in LICENSE-GPL-3.0). Modificato per Open Mail App il
 * 25/12/2026.
 */
import type { EmailMessage } from '../types';
import { parseAddress, type Recipient } from './recipients';
import { addressKey } from './rules';

export interface Candidate {
  name: string;
  email: string;
  isContact: boolean;
  /** Più è alto, più si ha a che fare con questa persona. */
  score: number;
}

const DAY = 86_400_000;
const CONTACT_BONUS = 5;
const MACHINES = ['noreply', 'donotreply', 'mailerdaemon', 'bounce', 'unsubscribe'];

/**
 * Rubrica e persone a cui si è già scritto, senza doppioni, dalla più vicina. La posta ricevuta
 * pesa solo per chi è già tra queste.
 */
export function recipientCandidates(
  contacts: { name: string; email: string }[],
  recipients: Recipient[],
  messages: EmailMessage[],
  now: number
): Candidate[] {
  const people = new Map<
    string,
    { name: string; email: string; isContact: boolean; sent: number; received: number; last: number }
  >();
  const add = (name: string, email: string, isContact: boolean, last: number) => {
    const key = addressKey(email);
    if (!key.includes('@') || people.has(key)) return;
    people.set(key, { name, email, isContact, sent: 0, received: 0, last });
  };
  contacts.forEach((c) => add(c.name, c.email, true, 0));
  recipients.forEach((r) => {
    add(r.name, r.email, false, 0);
    const person = people.get(addressKey(r.email));
    if (person) person.last = Math.max(person.last, r.lastUsed);
  });

  for (const m of messages) {
    if (m.mailbox === 'drafts' || m.mailbox === 'junk') continue;
    if (m.mailbox === 'sent') {
      for (const address of [...m.to, ...(m.cc ?? []), ...(m.bcc ?? [])]) {
        const person = people.get(addressKey(parseAddress(address).email));
        if (person) person.sent += 1;
      }
    } else {
      const person = people.get(addressKey(m.fromEmail));
      if (!person) continue;
      person.received += 1;
      person.last = Math.max(person.last, Date.parse(m.date) || 0);
    }
  }

  return [...people.values()]
    .map(({ name, email, isContact, sent, received, last }) => {
      const days = Math.max(0, now - last) / DAY;
      // Mezzo anno di silenzio dimezza il peso; la rubrica conta comunque qualcosa.
      const score = (sent * 5 + received) / (1 + days / 180) + (isContact ? CONTACT_BONUS : 0);
      return { name, email, isContact, score };
    })
    .sort((a, b) => b.score - a.score || a.email.localeCompare(b.email));
}

/** Minuscole e senza accenti, una parola per volta. */
const words = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .match(/[\p{L}\p{N}]+/gu) ?? [];

const isMachine = (email: string) => {
  const local = email.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
  return MACHINES.some((machine) => local.includes(machine));
};

/** Quanto bene le lettere scritte indicano questa persona; 0 se non la indicano. */
function fit(typed: string[], person: Candidate): number {
  const hay = words(`${person.name} ${person.email}`).join(' ');
  return typed.reduce((total, word) => {
    if (hay.startsWith(word)) return total;
    if (` ${hay}`.includes(` ${word}`)) return total * 0.6;
    // In mezzo a una parola: sotto chiunque inizi così, per quanto poco frequentato.
    return word.length > 1 && hay.includes(word) ? total * 1e-6 : 0;
  }, 1);
}

export function suggestRecipients(
  candidates: Candidate[],
  typed: string,
  exclude: string[],
  count = 8
): Candidate[] {
  const query = words(typed);
  if (query.length === 0) return [];
  const taken = new Set(exclude.map(addressKey));
  return candidates
    .filter((c) => !taken.has(addressKey(c.email)) && (c.isContact || !isMachine(c.email)))
    .map((candidate) => ({ candidate, weight: fit(query, candidate) * candidate.score }))
    .filter((found) => found.weight > 0)
    .sort((a, b) => b.weight - a.weight)
    .slice(0, count)
    .map((found) => found.candidate);
}

/** Posizioni delle virgole che separano gli indirizzi, non quelle dentro un nome. */
function separators(value: string): number[] {
  const found: number[] = [];
  let quoted = false;
  let angle = false;
  for (let i = 0; i < value.length; i++) {
    const c = value[i];
    if (c === '"' && value[i - 1] !== '\\') quoted = !quoted;
    else if (quoted) continue;
    else if (c === '<') angle = true;
    else if (c === '>') angle = false;
    else if (c === ',' && !angle) found.push(i);
  }
  return found;
}

/** L'indirizzo sotto il cursore, e dove comincia e finisce nel campo. */
export function addressAt(value: string, caret: number) {
  const commas = separators(value);
  const before = commas.filter((i) => i < caret).pop();
  const start = before === undefined ? 0 : before + 1;
  const end = commas.find((i) => i >= caret) ?? value.length;
  return { start, end, text: value.slice(start, end).trim() };
}

/** Gli indirizzi (senza nomi) scritti in un campo. */
export function addressesIn(value: string): string[] {
  const edges = [-1, ...separators(value), value.length];
  return edges
    .slice(1)
    .map((end, i) => parseAddress(value.slice(edges[i] + 1, end)).email)
    .filter(Boolean);
}

/** Sostituisce l'indirizzo sotto il cursore, lasciando il campo pronto per il successivo. */
export function insertAddress(value: string, caret: number, email: string) {
  const { start, end } = addressAt(value, caret);
  const head = `${value.slice(0, start)}${start ? ' ' : ''}${email}, `;
  return { value: head + value.slice(end + 1).trimStart(), caret: head.length };
}
