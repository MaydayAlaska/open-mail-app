import { EmailMessage } from '../types';

/**
 * Posta finta della demo che fa scattare gli avvisi sul mittente e sui collegamenti.
 * I domini `.example` sono riservati: non esistono.
 */
type Sample = Pick<EmailMessage, 'fromName' | 'fromEmail' | 'subject' | 'body' | 'date'> & Partial<EmailMessage>;

const mail = (id: string, sample: Sample): EmailMessage => ({
  id,
  accountId: 'acc-icloud',
  mailbox: 'inbox',
  to: ['alex.conti@example.com'],
  preview: sample.body.split('\n')[0],
  unread: true,
  flagged: false,
  ...sample,
});

const page = (content: string) =>
  `<div style="font-family:Arial,sans-serif;background:#ffffff;color:#222;padding:16px">${content}</div>`;

const inbox: Sample[] = [
  {
    fromName: 'Guida di Mail',
    fromEmail: 'guida@example.com',
    subject: 'Prova gli avvisi sulla posta sospetta',
    date: '2026-12-24T18:00:00',
    body: `I messaggi qui sotto sono finti e servono a mostrare gli avvisi: aprili uno alla volta.

• dominio che ne imita un altro, o con lettere di un altro alfabeto
• nome che mostra un indirizzo diverso, o quello di un’azienda
• marchio di un’azienda nel messaggio
• persona o azienda che scrive da un indirizzo insolito
• indirizzo privato che si presenta come una banca
• mittente che il servizio di posta non conferma
• collegamento che porta altrove
• sito presente in un elenco di siti malevoli

Dall’avviso puoi bloccare il mittente o dire “Mi fido”. In Indesiderata trovi la posta filtrata e un mittente bloccato.

Gli elenchi veri si attivano in Impostazioni › Sicurezza: nella demo ne basta uno dimostrativo, con il solo sito sito-pericoloso.example. Il filtro della posta indesiderata si attiva in Impostazioni › Indesiderata e agisce sulla posta in arrivo di un account vero.`,
  },
  {
    fromName: 'PayPal',
    fromEmail: 'servizio@paypa1.example',
    subject: 'Il tuo conto è limitato',
    date: '2026-12-24T17:00:00',
    body: 'Il dominio usa la cifra 1 al posto della lettera l.\n\nAccedi entro 24 ore per riattivare il conto.',
  },
  {
    fromName: 'Ufficio spedizioni',
    // La prima «o» del dominio è cirillica.
    fromEmail: 'avvisi@p\u043este.example',
    subject: 'Pacco in giacenza',
    date: '2026-12-24T16:00:00',
    body: 'Il dominio contiene una lettera di un altro alfabeto, identica alla “o”.\n\nPaga le spese per ricevere il pacco.',
  },
  {
    fromName: 'assistenza@banca.example',
    fromEmail: 'kx7@posta-qualsiasi.example',
    subject: 'Verifica la tua utenza',
    date: '2026-12-24T15:00:00',
    body: 'Il nome del mittente mostra un indirizzo che non è quello da cui arriva il messaggio.',
  },
  {
    fromName: 'Poste Italiane',
    fromEmail: 'info@accesso-sicuro.example',
    subject: 'La tua carta è sospesa',
    date: '2026-12-24T14:00:00',
    body: 'Il nome dice Poste Italiane, ma l’indirizzo non è il loro.',
  },
  {
    fromName: 'Consegne',
    fromEmail: 'consegne@tracking-rapido.example',
    subject: 'Spedizione in attesa',
    date: '2026-12-24T13:00:00',
    body: 'Il messaggio mostra il marchio DHL, ma arriva da un altro dominio.',
    html: page('<h2 style="background:#ffcc00;color:#d40511;padding:8px"><img alt="DHL"> La tua spedizione</h2><p>Il messaggio mostra il marchio DHL, ma arriva da un altro dominio.</p>'),
  },
  {
    fromName: 'Marco Bellini',
    fromEmail: 'marco.bellini.nuovo@gmail.com',
    subject: 'Mi serve un favore urgente',
    date: '2026-12-24T12:00:00',
    body: 'Ciao Alex,\n\nho cambiato indirizzo. Riesci ad anticiparmi 300 euro oggi?',
  },
  {
    fromName: 'Lumenbank',
    fromEmail: 'avvisi@lumen-clienti.example',
    subject: 'Nuovo dispositivo collegato',
    date: '2026-12-24T11:00:00',
    body: 'Di solito Lumenbank scrive da un altro dominio: guarda i loro estratti conto in Archivio.',
  },
  {
    fromName: 'Banca Sicurezza',
    fromEmail: 'banca.sicurezza@libero.it',
    subject: 'Controllo di sicurezza',
    date: '2026-12-24T10:00:00',
    body: 'Un indirizzo gratuito che si presenta come una banca.',
  },
  {
    fromName: 'Amministrazione',
    fromEmail: 'fatture@fornitore.example',
    subject: 'Nuovo IBAN per i pagamenti',
    date: '2026-12-24T09:00:00',
    unproven: true,
    body: 'Il servizio di posta non ha potuto confermare il mittente (DMARC).',
  },
  {
    fromName: 'Area clienti',
    fromEmail: 'clienti@negozio-online.example',
    subject: 'Accedi per vedere il tuo ordine',
    date: '2026-12-23T18:00:00',
    body: 'Il collegamento mostra un sito e porta a un altro.',
    html: page('<p>Il testo del collegamento nomina un sito, ma porta altrove: cliccalo per vedere la conferma.</p><p><a href="http://203.0.113.9/accesso?utm_source=demo">https://www.negozio.example/ordini</a></p>'),
  },
  {
    fromName: 'Premi e sconti',
    fromEmail: 'premi@promozioni.example',
    subject: 'Ritira il tuo buono',
    date: '2026-12-23T17:00:00',
    body: 'Contiene un collegamento a un sito presente in un elenco.',
    html: page('<p>Questo collegamento porta a un sito dell’elenco dimostrativo.</p><p><a href="https://sito-pericoloso.example/buono">Ritira il buono</a></p>'),
  },
];

const junk: Sample[] = [
  {
    fromName: 'Vincite Online',
    fromEmail: 'vincite@premi-subito.example',
    subject: 'HAI VINTO! Ritira il premio',
    date: '2026-12-22T08:00:00',
    body: 'Mittente bloccato: lo trovi in Impostazioni › Indesiderata, fra i mittenti bloccati.',
  },
  {
    fromName: 'Offerte Lampo',
    fromEmail: 'offerte@affari-incredibili.example',
    subject: 'Sconto del 90% solo oggi',
    date: '2026-12-21T08:00:00',
    body: 'La posta che sposti in Indesiderata insegna al filtro, sul tuo computer, che cosa scartare.',
  },
];

/** Gli estratti conto da cui il controllo impara da quale dominio scrive Lumenbank. */
const statements: Sample[] = Array.from({ length: 10 }, (_, i) => ({
  fromName: 'Lumenbank',
  fromEmail: 'estratti@lumenbank.example',
  subject: `Estratto conto n. ${i + 1}`,
  date: `2026-${String(i + 1).padStart(2, '0')}-05T09:00:00`,
  body: 'Il tuo estratto conto è disponibile.',
}));

export const DEMO_BLOCKED_SENDERS = [junk[0].fromEmail];

export const DEMO_SUSPICIOUS_MESSAGES: EmailMessage[] = [
  ...inbox.map((s, i) => mail(`msg-sus-${i}`, s)),
  ...junk.map((s, i) => mail(`msg-junk-${i}`, { ...s, mailbox: 'junk', unread: false })),
  ...statements.map((s, i) => mail(`msg-bank-${i}`, { ...s, mailbox: 'archive', unread: false })),
];
