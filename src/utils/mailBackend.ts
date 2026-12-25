import type { SenderContact } from './senderContacts';
import type { MailAccount } from '../components/AddAccountModal';
import type { SignatureInfo } from './protected';
import { sanitizeSignatureHtml } from './signatureHtml';
import type { Attachment, EmailMessage, MailboxId, MailFolder } from '../types';

/** Il backend IMAP/SMTP esiste solo nell'app desktop, non nell'anteprima nel browser. */
export const backendAvailable = () =>
  typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;

/** Dice al backend la lingua dei testi che mostra da sé (area di notifica). */
export async function setBackendLanguage(code: string): Promise<void> {
  if (backendAvailable()) await call<void>('set_language', { code });
}

async function call<T>(cmd: string, args: Record<string, unknown>): Promise<T> {
  const { invoke } = await import('@tauri-apps/api/core');
  try {
    return await invoke<T>(cmd, args);
  } catch (err) {
    // I comandi Rust restituiscono già un messaggio leggibile.
    throw new Error(typeof err === 'string' ? err : err instanceof Error ? err.message : String(err));
  }
}

const incoming = (a: Pick<MailAccount, 'incomingServer' | 'incomingPort' | 'accountType'>) => ({
  host: a.incomingServer,
  port: a.incomingPort ?? (a.accountType === 'POP' ? 995 : 993),
});
const outgoing = (a: Pick<MailAccount, 'outgoingServer' | 'outgoingPort'>) => ({
  host: a.outgoingServer,
  port: a.outgoingPort ?? 587,
});
const protocolOf = (a: MailAccount) => (a.accountType === 'POP' ? 'pop' : null);

export const userOf = (a: Pick<MailAccount, 'email' | 'username'>) => a.username || a.email;

export const testConnection = (a: MailAccount, password: string) =>
  call<void>('mail_test_connection', {
    protocol: protocolOf(a),
    auth: a.auth ?? null,
    accountId: a.id,
    incoming: incoming(a),
    outgoing: outgoing(a),
    username: userOf(a),
    password,
  });

/** La password resta legata ai server indicati: non può essere inviata altrove. */
export const storePassword = (accountId: string, password: string, incoming: string, outgoing?: string) =>
  call<void>('mail_store_password', { accountId, password, incoming, outgoing: outgoing ?? null });
/** Perché la posta salvata sul computer non è disponibile, se è così. */
export const storeWarning = () => call<string | null>('mail_store_warning', {});
export const forgetPassword = (accountId: string) =>
  call<void>('mail_forget_password', { accountId });

/** Quel che è cambiato per un account dall'ultima volta. */
export interface MailDelta {
  accountId: string;
  upserted: EmailMessage[];
  removed: string[];
  /** Gli id della posta appena arrivata. */
  arrived?: string[];
  folders: MailFolder[] | null;
}

export type FolderAction =
  | { op: 'create'; name: string }
  | { op: 'rename'; folder: string; name: string }
  | { op: 'delete'; folder: string };

const account = (a: MailAccount) => ({
  accountId: a.id,
  incoming: incoming(a),
  username: userOf(a),
  protocol: protocolOf(a),
  removeAfter: a.removeAfter ?? null,
  auth: a.auth ?? null,
});

/** La copia locale, senza contattare il server. */
export const loadMail = (accountId: string) => call<MailDelta>('mail_load', { accountId });

/** Le novità arrivano con `listenMail`, man mano che vengono scaricate. */
export const syncMail = (a: MailAccount) => call<void>('mail_sync', { account: account(a) });

export const watchMail = (a: MailAccount) => call<void>('mail_watch', { account: account(a) });

export const setMailFlags = (
  a: MailAccount,
  ids: string[],
  flags: { seen?: boolean; flagged?: boolean }
) => call<MailDelta>('mail_set_flags', { account: account(a), ids, ...flags });

export const transferMail = (a: MailAccount, ids: string[], mailbox: MailboxId, copy: boolean) =>
  call<MailDelta>('mail_transfer', { account: account(a), ids, mailbox, copy });

export const deleteMail = (a: MailAccount, ids: string[]) =>
  call<MailDelta>('mail_delete', { account: account(a), ids });

export const folderOp = (a: MailAccount, action: FolderAction) =>
  call<void>('mail_folder', { account: account(a), action });

export async function listenMail(
  onDelta: (delta: MailDelta) => void,
  onChanged: (accountId: string) => void
): Promise<() => void> {
  const { listen } = await import('@tauri-apps/api/event');
  const stops = await Promise.all([
    listen<MailDelta>('mail-delta', (e) => onDelta(e.payload)),
    listen<string>('mail-changed', (e) => onChanged(e.payload)),
  ]);
  return () => stops.forEach((stop) => stop());
}

const splitAddresses = (list: string) =>
  list
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

export interface SendPayload {
  priority?: 'normal' | 'high' | 'low';
  fromAccount: MailAccount;
  to: string;
  cc: string;
  bcc: string;
  replyTo: string;
  subject: string;
  body: string;
  attachments: Attachment[];
  html?: string;
  inReplyTo?: string;
  references?: string[];
  /** Millisecondi Unix, per l'invio programmato. */
  scheduledAt?: number;
  scheduledLabel?: string;
  pgp?: PgpOptions;
}

export interface OutgoingMail {
  priority: string | null;
  fromName: string;
  fromEmail: string;
  to: string[];
  cc: string[];
  bcc: string[];
  replyTo: string | null;
  subject: string;
  body: string;
  html: string | null;
  attachments: { name: string; contentType: string; data: string }[];
  inReplyTo: string | null;
  references: string[];
  pgp: PgpOptions | null;
}

export interface PgpOptions {
  sign: boolean;
  encrypt: boolean;
}

/** Quel che serve per spedire un messaggio, ora o più tardi. */
export interface SendJob {
  account: ReturnType<typeof account>;
  outgoing: { host: string; port: number };
  mail: OutgoingMail;
  draftId: string | null;
}

export interface OutboxItem {
  id: string;
  sendAt: number;
  state: 'waiting' | 'sending' | 'failed';
  error: string | null;
  job: SendJob;
}

const outgoingMail = (p: SendPayload): OutgoingMail => ({
  fromName: p.fromAccount.name,
  fromEmail: p.fromAccount.email,
  to: splitAddresses(p.to),
  cc: splitAddresses(p.cc),
  bcc: splitAddresses(p.bcc),
  replyTo: p.replyTo || null,
  subject: p.subject,
  body: p.body,
  html: p.html ?? null,
  attachments: p.attachments
    .filter((a) => a.data !== undefined)
    .map((a) => ({ name: a.name, contentType: a.contentType ?? '', data: a.data! })),
  inReplyTo: p.inReplyTo ?? null,
  references: p.references ?? [],
  pgp: p.pgp && (p.pgp.sign || p.pgp.encrypt) ? p.pgp : null,
  priority: p.priority && p.priority !== 'normal' ? p.priority : null,
});

export const sendJob = (p: SendPayload, draftId?: string): SendJob => ({
  account: account(p.fromAccount),
  outgoing: outgoing(p.fromAccount),
  mail: outgoingMail(p),
  draftId: draftId ?? null,
});

/** Invia subito e, se il messaggio nasceva da una bozza, la toglie dal server. */
export const sendMail = (job: SendJob) =>
  call<{ warning: string | null; delta: MailDelta | null }>('mail_send', { job });

export const queueMail = (job: SendJob, sendAt: number) =>
  call<string>('mail_queue', { job, sendAt: Math.round(sendAt) });
export const loadOutbox = () => call<OutboxItem[]>('mail_outbox', {});
export const cancelOutbox = (id: string) => call<SendJob>('mail_outbox_cancel', { id });
export const retryOutbox = (id: string) => call<void>('mail_outbox_retry', { id });

export const saveDraft = (p: SendPayload, replaceId?: string) =>
  call<MailDelta>('mail_save_draft', {
    account: account(p.fromAccount),
    mail: outgoingMail(p),
    replaceId: replaceId ?? null,
  });

/** Apre l'allegato o lo salva nei Download; torna il percorso del file. */
export const openAttachment = (a: MailAccount, id: string, index: number, save: boolean) =>
  call<string>('mail_attachment', { account: account(a), id, index, save });

/** Il contenuto di un allegato PDF o immagine, per l'anteprima. */
export const attachmentPreview = (a: MailAccount, id: string, index: number) =>
  call<ArrayBuffer>('mail_preview', { account: account(a), id, index });

/** Gli allegati di esempio della demo: aprirli e salvarli funziona come con quelli veri. */
export const demoAttachment = (name: string, mode: 'open' | 'download' | 'saveAs') =>
  call<string | null>('demo_attachment', { name, mode });

/** "Salva allegato…": torna il percorso, o null se l'utente annulla. */
export const saveAttachmentAs = (a: MailAccount, id: string, index: number) =>
  call<string | null>('mail_attachment_save_as', { account: account(a), id, index });

/** HTML da modificare e allegati di un messaggio, per riaprirlo o inoltrarlo. */
export const loadContent = (a: MailAccount, id: string) =>
  call<{ html: string | null; attachments: OutgoingMail['attachments'] }>('mail_content', {
    account: account(a),
    id,
  });

export const sanitizeHtml = (html: string) => call<string>('sanitize_html', { html });

/** Le firme si puliscono nel backend; nell'anteprima nel browser resta la pulizia locale. */
export const sanitizeSignature = (html: string) =>
  backendAvailable() ? call<string>('sanitize_signature', { html }) : Promise.resolve(sanitizeSignatureHtml(html));
/** Il limite di dimensione del server di posta in uscita; nell'anteprima e nella demo non c'è un server. */
export const sizeLimit = (a: MailAccount): Promise<{ bytes: number; declared: boolean }> =>
  backendAvailable() && !a.demo
    ? call('mail_size_limit', { outgoing: outgoing(a) })
    : Promise.resolve({ bytes: 10 * 1024 * 1024, declared: false });
export const openLink = (url: string) => call<void>('open_link', { url });

export interface SenderWarningInfo {
  title: string;
  text: string;
  /** Forte: anche i collegamenti del messaggio chiedono conferma. */
  strong: boolean;
  /** Fidandosi del mittente l'avviso sparisce. */
  excused: boolean;
}

export const unsubscribeOneClick = (url: string) => call<void>('unsubscribe', { url });

export const findCode = (subject: string, body: string) =>
  call<string | null>('find_code', { subject, body });

export const learnSenders = (contacts: SenderContact[], own: string[]) =>
  call<void>('learn_senders', { contacts, own });

export const checkSender = (message: {
  name: string;
  address: string;
  subject: string;
  html: string | null;
  unproven: boolean;
  trusted: boolean;
}) => call<SenderWarningInfo | null>('check_sender', message);

export interface BlocklistStatus {
  id: string;
  name: string;
  description: string;
  terms: string;
  termsUrl: string;
  needsKey: boolean;
  hasKey: boolean;
  entries: number;
  /** Secondi dal 1970; `null` se non è mai stato scaricato. */
  updated: number | null;
  error: string | null;
}

export const blocklistStatus = () => call<BlocklistStatus[]>('blocklist_status', {});

export const blocklistSync = (enabled: string[], force?: string) =>
  call<BlocklistStatus[]>('blocklist_sync', { enabled, force: force ?? null });

export const blocklistSetKey = (id: string, key: string) => call<void>('blocklist_set_key', { id, key });

/** `url` senza tracciamento; `said` è il sito scritto nel testo, se il collegamento porta altrove. */
export const inspectLink = (url: string, shown: string) =>
  call<{ url: string; said: string | null; real: string | null; listed: string | null }>('inspect_link', { url, shown });

export async function listenOutbox(
  onChange: () => void,
  onWarning: (message: string) => void
): Promise<() => void> {
  const { listen } = await import('@tauri-apps/api/event');
  const stops = await Promise.all([
    listen('mail-outbox', () => onChange()),
    listen<string>('mail-warning', (e) => onWarning(e.payload)),
  ]);
  return () => stops.forEach((stop) => stop());
}

export interface LaunchTarget {
  mailto: string | null;
  message: EmailMessage | null;
  error: string | null;
}

export const takeLaunchTargets = () => call<LaunchTarget[]>('take_launch_targets', {});
export const notify = (title: string, body: string) => call<void>('notify', { title, body });
export const setBadge = (count: number) => call<void>('set_badge', { count });

/** Salva nei Download un `.eml` o un `.mbox` e torna il percorso. */
export const exportMail = (a: MailAccount, ids: string[], name: string, mbox: boolean) =>
  call<string>('mail_export', { account: account(a), ids, name, mbox });

/** Il messaggio originale intero (RFC 5322), in base64. */
export const mailSource = (a: MailAccount, id: string) =>
  call<string>('mail_source', { account: account(a), id });

/** `data` è il file in base64. */
export const importMail = (a: MailAccount, mailbox: string, data: string) =>
  call<MailDelta>('mail_import', { account: account(a), mailbox, data });

export const oauthLogin = (a: MailAccount, clientId: string, clientSecret: string) =>
  call<void>('oauth_login', {
    accountId: a.id,
    provider: a.provider,
    clientId,
    clientSecret,
    email: a.email,
  });

export const reopenOauth = () => call<void>('oauth_reopen', {});
export const cancelOauth = () => call<void>('oauth_cancel', {});

export interface OpenedMessage {
  /** Il contenuto decifrato; `null` se il messaggio era solo firmato. */
  message: EmailMessage | null;
  signature: SignatureInfo | null;
}

export const pgpOpen = (a: MailAccount, id: string) =>
  call<OpenedMessage>('pgp_open', { account: account(a), id });

export const inviteReply = (a: MailAccount, id: string, status: string) =>
  call<{ warning: string | null; delta: MailDelta | null }>('invite_reply', {
    account: account(a),
    outgoing: outgoing(a),
    id,
    status,
    fromName: a.name,
    fromEmail: a.email,
  });

export interface ContactDetails {
  firstName?: string;
  lastName?: string;
  phone?: string;
  org?: string;
  note?: string;
}

export interface Contact extends ContactDetails {
  /** Dove sta la scheda sul server e in quale versione; assenti per i contatti locali. */
  href?: string;
  etag?: string;
  /** Il nome da mostrare: nome e cognome uniti, o l'azienda. */
  name: string;
  email: string;
  /** La rubrica da cui viene; assente per i contatti salvati solo sul computer. */
  book?: string;
}

export const senderPhoto = (email: string, sources: string[], books: string[]) =>
  call<string | null>('sender_photo', { email, sources, books });
/** Senza `book` cancella tutte le foto. */
export const clearPhotos = (book?: string) => call<void>('clear_photos', { book: book ?? null });

export const fetchContacts = (book: string, url: string, username: string) =>
  call<Contact[]>('contacts_fetch', { book, url, username });
export const addRemoteContact = (
  book: string,
  url: string,
  username: string,
  contact: Contact,
  photo: string | null
) => {
  const { name, email, book: _book, href: _href, etag: _etag, ...details } = contact;
  return call<void>('contacts_add', { book, url, username, name, email, details, photo });
};
/** `photo` assente: la foto sul server resta; `null`: si toglie. */
export const updateRemoteContact = (
  book: string,
  url: string,
  username: string,
  old: Contact,
  next: Contact,
  photo: string | null | undefined
) => {
  const { name, email, book: _book, href: _href, etag: _etag, ...details } = next;
  return call<void>('contacts_update', {
    book,
    url,
    username,
    href: old.href ?? '',
    etag: old.etag ?? '',
    oldEmail: old.email,
    name,
    email,
    details,
    photo: photo ?? null,
    photoChanged: photo !== undefined,
  });
};
export const deleteRemoteContact = (book: string, url: string, username: string, old: Contact) =>
  call<void>('contacts_delete', { book, url, username, href: old.href ?? '', etag: old.etag ?? '' });
/** Le foto arrivano già convertite in JPEG, come `data:`. */
export const photoFromFile = (data: string) => call<string>('photo_from_file', { data });
export const photoFromLink = (url: string) => call<string>('photo_from_link', { url });
export const chosenPhoto = (email: string) => call<string | null>('chosen_photo', { email });
export const setChosenPhoto = (email: string, data: string | null) => call<void>('set_chosen_photo', { email, data });
export const contactsServers = (a: MailAccount) =>
  a.auth === 'oauth2'
    ? Promise.resolve<string[]>([])
    : call<string[]>('contacts_servers', { email: a.email, incoming: a.incomingServer });
export const enableContacts = (a: MailAccount) =>
  call<string | null>('contacts_enable', { book: a.id, email: a.email, username: userOf(a), incoming: a.incomingServer });

export interface ConnectionCheck {
  name: string;
  ok: boolean;
  detail: string;
}

export const diagnose = (a: MailAccount) =>
  call<ConnectionCheck[]>('mail_diagnose', { account: account(a), outgoing: outgoing(a) });

export const redirectMail = (a: MailAccount, id: string, to: string[]) =>
  call<void>('mail_redirect', { account: account(a), outgoing: outgoing(a), id, from: a.email, to });

export const stripAttachments = (a: MailAccount, id: string) =>
  call<MailDelta>('mail_strip_attachments', { account: account(a), id });

/** Le novità arrivano con `listenMail`, come nella sincronizzazione. */
export const rebuildMailbox = (a: MailAccount, mailbox: string) =>
  call<void>('mail_rebuild', { account: account(a), mailbox });

export const openMessageWindow = (title: string, data: unknown) =>
  call<void>('open_message_window', { title, data });

export const speakText = (text: string) => call<void>('speak', { text });

export const stopSpeaking = () => call<void>('stop_speaking', {});

export interface SpellInfo {
  /** Falso dove il correttore lo gestisce il sistema. */
  supported: boolean;
  dictionaries: string[];
}

export const spellInfo = () => call<SpellInfo>('spell_info', {});
export const detectLanguage = (text: string, candidates: string[]) =>
  call<string | null>('detect_language', { text, candidates });
/** `false` se manca il dizionario; `null` torna al correttore di partenza. */
export const setSpellLanguage = (code: string | null) => call<boolean>('set_spell_language', { code });
