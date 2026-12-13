# Analisi di Mail2.app: resoconto e piano

## 0. Risposta breve su POP3

**Sì, Mail 16.0 prevede POP3.**

| Prova | Dove |
|---|---|
| Classe di scripting `pop account` (`MFPOPAccount`): "A POP email account" | `Resources/Mail.sdef` |
| Proprietà `delete mail on server`, `delayed message deletion interval`, `delete messages when moved from inbox`, `big message warning size` | `Resources/Mail.sdef` |
| Opzione "Rimuovi la copia dal server dopo aver recuperato un messaggio" (dopo un giorno, una settimana, un mese, quando si toglie dalla posta in arrivo) | `PreferencesWindow.loctable` |
| Pannello quota POP: elenco dei messaggi sul server e "Rimuovi dal server" | `POPQuota.nib`, `POPQuota.loctable` |
| Conferme di cancellazione dal server POP | `AccountInfoStrings.loctable`, `Localizable.loctable` |
| `POPAccountInformationController` | stringhe del binario |

Autenticazioni previste dal dizionario di scripting: password, APOP, MD5, NTLM, Kerberos 5, external, token Apple, nessuna.

## 1. Cosa è stato analizzato

- Mail 16.0 (build 3901.200.71.1.16), per macOS 27.2 o successivo, arm64e/arm64.
- SHA-256 di `Contents/MacOS/Mail`: `ee3676dd301dc9719d593198bab136789eea81e5b6de02b1ae8d245d5f349132`
- Analisi **statica**: `Info.plist`, `Mail.sdef`, App Intents, `.loctable` in italiano, elenco dei nib, stringhe del binario.

**Limiti**
- La logica di posta sta in framework di sistema (`Mail`, `MailCore`, `EmailDaemon`, `MailUI`…) che **non sono nel bundle**. Si vede cosa fa l'app, non come lo fa.
- REA non ha aperto il binario (nessuna slice x86_64), quindi niente decompilazione.
- L'app non è stata eseguita. Una stringa prova che la funzione è prevista, non come si comporta.

## 2. Funzionalità di Mail e stato della nostra app

Legenda: ✅ presente · 🟡 parziale o solo interfaccia · ❌ assente

### Account e protocolli
| Funzionalità | Stato | Nota |
|---|---|---|
| IMAP con TLS | ✅ | |
| SMTP con TLS/STARTTLS | ✅ | |
| POP3 | ✅ | |
| Exchange Web Services, LDAP | ❌ | |
| OAuth2 (Google, Microsoft) | 🟡 | serve un ID client proprio; non provato con i provider veri |
| Password nel portachiavi | ✅ | |
| Server SMTP multipli con ripiego | ❌ | |
| Diagnosi connessione e log | 🟡 | diagnosi sì, log no |
| Quote IMAP/POP/Exchange | 🟡 | solo IMAP |

### Sincronizzazione e archivio
| Funzionalità | Stato | Nota |
|---|---|---|
| Scaricare la posta | ✅ | tutti i messaggi, tutte le cartelle |
| Cartelle personalizzate (crea, rinomina, elimina, sottocartelle) | 🟡 | non si creano ancora sottocartelle |
| Letto, contrassegno, sposta, elimina **sul server** | ✅ | il colore del contrassegno resta solo in locale |
| Copia degli inviati e bozze sul server | 🟡 | bozze senza allegati |
| Notifiche immediate (IDLE) | ✅ | solo sulla posta in arrivo |
| Archivio locale, uso offline, "Uscita" | 🟡 | si legge offline; le modifiche offline non vengono accodate |
| Importazione ed esportazione (mbox, altri client) | 🟡 | mbox ed eml |
| Ricostruzione indice | ❌ | |

### Lettura
| Funzionalità | Stato | Nota |
|---|---|---|
| Tre colonne, anteprima, non letti | ✅ | |
| Messaggi HTML e immagini | ✅ | ripuliti e isolati |
| Blocco contenuti remoti e protezione privacy | 🟡 | bloccati di default; l’IP non viene nascosto |
| Conversazioni | ✅ | collegate dalle intestazioni, non dall’oggetto |
| Allegati: aprire, salvare, anteprima rapida | 🟡 | manca l’anteprima rapida |
| Intestazioni complete, sorgente, finestra separata | ❌ | |
| Stampa, esporta PDF | ✅ | dalla finestra di stampa di sistema |
| Inviti di calendario, biglietti Wallet | 🟡 | si risponde agli inviti; niente calendario né Wallet |

### Scrittura e invio
| Funzionalità | Stato | Nota |
|---|---|---|
| A, Cc, Ccn, Rispondi a, priorità | 🟡 | la priorità non viene inviata |
| Testo formattato / HTML in uscita | ✅ | |
| Markdown | ✅ | non presente in Mail |
| Firme (per account, casuali, sequenziali) | 🟡 | casuale e sequenziale non applicate |
| Allegati in uscita | ✅ | fino a 25 MB |
| Invio programmato | 🟡 | solo ad app aperta, orari prefissati |
| Annulla invio (10, 30 s) | ✅ | |
| Bozze automatiche | ❌ | si salvano chiudendo la finestra |
| Rispondi, rispondi a tutti, inoltra | ✅ | |
| Inoltra come allegato, reindirizza | ❌ | |
| Avvisi (oggetto vuoto, allegato dimenticato) | ❌ | |
| Suggerimento destinatari e contatti | ✅ | inviati e rubrica CardDAV |
| Ortografia | 🟡 | quella della webview |

### Organizzazione
| Funzionalità | Stato | Nota |
|---|---|---|
| Ricerca con filtri | 🟡 | solo sui messaggi scaricati |
| Caselle intelligenti con criteri | ✅ |  |
| Regole (condizioni e azioni) | ✅ | |
| VIP | ✅ | |
| Contrassegni colorati | 🟡 | solo in locale |
| Posta indesiderata, mittenti bloccati | ✅ | |
| Disiscrizione dalle mailing list | ✅ |  |
| "Ricordamelo" e "Da ricontattare" | 🟡 | solo "Ricordamelo" |
| Silenzia conversazione | 🟡 | solo il segno |
| Ordinamento per colonne | ❌ | |

### Sicurezza
| Funzionalità | Stato |
|---|---|
| Firma e cifratura S/MIME | ❌ |
| Firma e cifratura OpenPGP | ✅ |
| Indicatori di firma e cifratura | 🟡 |

### Sistema e personalizzazione
| Funzionalità | Stato | Nota |
|---|---|---|
| Impostazioni (generali, account, font, vista, composizione, firme) | 🟡 | diverse opzioni non hanno effetto |
| Tema chiaro e scuro, set di icone, font | ✅ | |
| Scorciatoie da tastiera e barra menu | 🟡 | scorciatoie sì, barra menu no |
| Barra strumenti personalizzabile, barra preferiti | ❌ | |
| Notifiche, suoni, numero sull'icona | ✅ | il numero dipende dal desktop |
| Collegamenti `mailto:` e apertura di `.eml` | ✅ | con il pacchetto installato |
| Automazione (AppleScript, Comandi rapidi) | 🟡 | noi abbiamo MCP |

### Funzioni legate ai servizi Apple (fuori dal piano)
Mail Drop, Nascondi la mia email, riassunti e categorie intelligenti, risposte rapide, Siri, Handoff, estensioni MailKit, Spotlight.
Alternative possibili su Linux: categorie con regole locali, riassunti tramite MCP.

## 3. Piano di implementazione

Ogni fase si rilascia da sola. L'ordine segue le dipendenze.

### Fase 1: la posta resta coerente con il server
**Stato: realizzata, provata solo contro un server finto (`src-tauri/tests/imap.sh`), non con un account vero.**

Senza questa, l'app può far credere di aver eliminato o spostato messaggi.
1. Operazioni IMAP: `STORE` (letto, contrassegno), `MOVE`/`COPY`+`EXPUNGE`.
2. `APPEND` degli inviati e delle bozze.
3. Archivio locale in SQLite, sincronizzazione per `UIDVALIDITY` e UID, senza il limite di 50.
4. Tutte le cartelle, con crea, rinomina, elimina.
5. IDLE.

**Fatto quando:** una modifica fatta qui si vede nella webmail e viceversa.

### Fase 2: leggere e scrivere davvero
**Stato: realizzata, non provata nella finestra desktop né con un account vero.**

1. HTML sanificato in un iframe isolato, contenuti remoti bloccati di default.
2. Allegati: scaricare, aprire, salvare, inviare.
3. Invio `multipart/alternative` (testo e HTML).
4. Annulla invio, invio programmato, casella Uscita.
5. Conversazioni (`Message-ID`, `References`).

**Sicurezza:** questa fase porta contenuto di terzi nell'interfaccia. Serve un assessment prima del rilascio.

### Fase 3: POP3
**Stato: realizzata, provata solo contro un server POP finto.**

1. Modulo `pop3.rs`: TLS sulla porta 995, `USER`/`PASS`, `UIDL`, `TOP`, `RETR`, `DELE`.
2. Stato solo locale (richiede l'archivio della fase 1).
3. Opzioni di Mail: non rimuovere, subito, dopo 1 giorno, 1 settimana, 1 mese, quando esce dalla posta in arrivo.
4. Avviso per messaggi grandi e scelta IMAP/POP nella procedura guidata (Aruba: `pop3s.aruba.it:995`).

**Fatto quando:** non si riscaricano messaggi già presi e nulla viene cancellato dal server senza l'opzione scelta.

### Fase 4: organizzazione
**Stato: realizzata. La ricerca resta locale sui messaggi scaricati: FTS5 e ricerca sul server non sono stati fatti.**

Ricerca sull'archivio (SQLite FTS5 e ricerca sul server), regole, caselle intelligenti, VIP, mittenti bloccati, disiscrizione (`List-Unsubscribe`), "Ricordamelo", filtro antispam.

### Fase 5: integrazione Linux
**Stato: realizzata (notifiche, badge, scorciatoie, `mailto:`, `.eml`, mbox, stampa). Non fatti: menu a barra e suoni propri (si usa il suono del tema di sistema). Da provare nel desktop.**

Notifiche, numero sull'icona, suoni propri, scorciatoie, menu, `mailto:`, `.eml`, importazione ed esportazione mbox, stampa e PDF.

### Fase 6: avanzate
**Stato: in parte. Fatti: OAuth2 (richiede un ID client registrato dall’utente, mai provato con Google o Microsoft), OpenPGP tramite gpg, quote, diagnosi, inviti, rubrica CardDAV in sola lettura. Non fatti: S/MIME, sincronizzazione calendari CalDAV, Exchange (EWS/Graph).**

OAuth2, S/MIME (o PGP, più diffuso su Linux), quote, diagnosi connessione, CalDAV/CardDAV per inviti e contatti, Exchange.

OAuth2 va anticipato alla fase 1 se Microsoft 365 è un obiettivo.

## 4. Nota legale
Replicare le funzioni è un conto. Icone, suoni e altri file estratti da Mail sono di Apple e non vanno distribuiti: per le release servono risorse proprie.
