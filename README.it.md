<p align="center">
  <img src="src-tauri/icons/128x128@2x.png" width="128" alt="Icona di Open Mail App">
</p>

<h1 align="center">Open Mail App</h1>

<p align="center"><a href="README.md">English</a> · <strong>Italiano</strong></p>

<p align="center">
  Replica fedele per <strong>Linux</strong> dell'interfaccia grafica di <strong>macOS Mail.app</strong>,<br>
  costruita con <strong>Tauri v2 (Rust)</strong>, <strong>React</strong>, <strong>TypeScript</strong> e <strong>Vite</strong>.
</p>

<p align="center">
  <img src="docs/screenshots/principale-chiaro.webp" alt="Finestra principale: barra laterale, elenco dei messaggi e lettore con anteprima di un allegato PDF">
</p>

## Schermate
Catturate in modalità demo, con dati di esempio.

### Tema scuro
![Finestra principale con il tema scuro](docs/screenshots/principale-scuro.webp)

### Composizione e impostazioni
| Composizione | Impostazioni |
|---|---|
| ![Nuovo messaggio con barra di formattazione e firma](docs/screenshots/composizione.webp) | ![Impostazioni, scheda Generali](docs/screenshots/impostazioni.webp) |

## Funzionalità principali

- **Lingue**: italiano e inglese, scelta in *Generali* o al primo avvio. Il correttore riconosce la lingua in cui scrivi (la puoi scegliere a mano; per ora solo su Linux, con i dizionari Hunspell installati) e le intestazioni di risposta e inoltro la seguono
- **Rubriche**: quella locale e quella remota di ogni account con password (CardDAV), attivabile in Impostazioni › Scrittura. La password della posta si usa per la rubrica solo dopo conferma. Aruba è riconosciuta (`syncdav.aruba.it`); gli altri server si cercano sul dominio. Gmail, Outlook e Proton usano solo la locale.
- **Foto dei contatti** da file o link `https` (JPEG, PNG, WebP, GIF fino a 10 MB), salvata come JPEG 400×400 senza metadati; compare qualunque fonte sia scelta. Sui messaggi in Indesiderata o non autenticati non si mostra nessuna foto.
- **Foto dei mittenti** (Impostazioni › Vista): solo iniziali (predefinito), rubrica CardDAV, Gravatar o entrambe. Gravatar riceve l'impronta SHA-256 dell'indirizzo del mittente e il tuo IP; non viene interrogato per la posta indesiderata o non autenticata. I contatti Google (OAuth) non sono supportati.
- **Layout a 3 colonne** (barra laterale, lista messaggi, lettore) fedele a macOS Mail.app, con finestra senza cornice e controlli finestra in stile macOS o standard
- **Barra dei menu** con le voci del Mail originale: di sistema, sempre visibile (predefinita; su Linux e Windows sta dentro la finestra), oppure a comparsa dal bordo superiore (*Generali → Barra dei menu*). Le voci non ancora supportate sono disattivate
- **Posta reale**: IMAP e POP3 in ricezione, SMTP in invio. L'account viene verificato prima di essere aggiunto. Provider predefiniti: iCloud, Microsoft Exchange, Google, Yahoo!, AOL, Aruba, oppure server a scelta
- **Accesso** con password (per iCloud, Google, Yahoo! e AOL serve una *password per app*) oppure **OAuth2** per Google e Microsoft, con un ID client creato da te
- **Sincronizzazione IMAP**: letto, contrassegni, spostamenti e cancellazioni vengono scritti sul server; la nuova posta viene segnalata con una notifica
- **Archivio locale** cifrato con una chiave nel portachiavi di sistema; se il portachiavi manca, l'app lo avvisa e salva senza cifratura
- **Composizione** con formattazione o Markdown, firme, allegati (fino a 25 MB), *annulla invio* e *invia più tardi* (l'app deve essere aperta)
- **Modelli**: testi pronti, con oggetto facoltativo, da inserire mentre si scrive
- **Organizzazione**: VIP, contrassegni colorati, caselle smart, regole, menu contestuali
- **OpenPGP** (tramite `gpg`), risposta agli inviti di calendario, rubrica CardDAV, importazione ed esportazione `.eml` / `.mbox`, collegamenti `mailto:`
- **In background**: chiudendo la finestra l'app può restare attiva nell'area di notifica e avvisare della nuova posta (lo chiede la prima volta; si cambia in *Generali*). Sempre da *Generali* si può avviarla all'accesso, anche ridotta a icona (non nel Flatpak)
- **Privacy**: l'HTML dei messaggi è ripulito e isolato, i contenuti remoti sono bloccati finché non li carichi
- **Codici di accesso**: il codice di verifica di un messaggio si copia con un clic
- **Regole**: mostrano quanti messaggi ricevuti corrispondono e si possono applicare a quelli esistenti
- **Newsletter** (menu *Finestra*): l'elenco di chi le manda, con disiscrizione, archiviazione e «sempre letta»
- **Disiscrizione**: dove il mittente lo permette (RFC 8058) basta un clic, dopo conferma, senza aprire il browser
- **Messaggi sospetti**: un avviso segnala i mittenti che imitano un’azienda o un dominio che conosci (imparato dalla tua posta), anche solo nel marchio mostrato, e quelli non confermati dal servizio di posta (DMARC); i collegamenti che portano altrove chiedono conferma e perdono il tracciamento. Dall’avviso si può bloccare il mittente o fidarsi (l’elenco è in *Impostazioni → Indesiderata*). Tutto avviene in locale
- **Elenchi di siti malevoli** (*Impostazioni → Sicurezza*, spenti di default): Phishing.Database, Phishing Army, OpenPhish e URLhaus, anche più di uno insieme. L’app scarica l’elenco intero e confronta sul computer mittenti e collegamenti; un sito segnalato dà un avviso e chiede conferma al clic. Ogni servizio ha le sue condizioni d’uso, che spetta a chi lo attiva rispettare. URLhaus richiede una chiave personale, conservata nel portachiavi
- **Suggerimenti dei destinatari**: rubrica e persone a cui hai già scritto, ordinate per frequenza e recenza, cercate per nome o indirizzo
- **Impostazioni** (`Ctrl+,`): Generali, Account, Indesiderata, Sicurezza, Font e colori, Vista, Composizione, Firme, Regole, Privacy, IA / MCP, Aggiornamenti. Da *Generali* si può ripristinare l'app
- **Primo avvio**: l'app parte vuota; la procedura guidata si può completare o saltare, e la **modalità demo** usa dati di esempio senza salvarli
- **Aggiornamenti**: all'avvio l'app controlla se c'è una nuova versione e la propone in una card in basso a destra; AppImage, tar.gz, Windows e macOS la installano con un clic (il file viene verificato con l'impronta SHA-256 di GitHub), deb, rpm e Flatpak aprono la pagina per scaricarla

### Limiti noti
- I messaggi oltre 50 MB restano sul server: si scarica solo l'intestazione
- Su Wayland la barra dei menu a comparsa richiede XWayland
- L'icona nell'area di notifica si apre con un clic; su GNOME serve il doppio clic, perché col singolo l'estensione AppIndicator mostra il menu

## Installazione dal tar.gz
Estrai l'archivio ed esegui lo script: installa programma, icona e voce nel menu in `~/.local`, senza `sudo`. Le dipendenze di esecuzione (`webkit2gtk-4.1`, GTK 3) vanno installate con il gestore dei pacchetti.
```bash
tar -xzf open-mail-app-*.tar.gz
```
```bash
./open-mail-app-*/install.sh
```

## Requisiti su Linux
- **Node.js** >= 18 e **pnpm**
- **Rust / Cargo**
- Dipendenze di sistema Tauri (`webkit2gtk-4.1`, `libgtk-3-dev`, `pkg-config`)
- Un portachiavi di sistema (GNOME Keyring, KWallet o compatibile) per password e cifratura
- `gpg`, solo per OpenPGP
- Per l'icona nell'area di notifica su GNOME serve l'estensione AppIndicator; senza un'area di notifica la finestra viene solo ridotta a icona

## Avvio in sviluppo
```bash
pnpm install
pnpm start
```

### Ponte per il browser

Per usare il backend vero (accesso, IMAP, SMTP) dall'anteprima nel browser, con `npm run dev` già
avviato, lancia `npm run bridge` e apri `http://localhost:5173/#bridge=TOKEN`; il token cambia a ogni
avvio ed è scritto in `~/.config/com.loris.mail-linux.bridge/bridge-token`. Il ponte esiste solo nelle
build di debug con la feature `bridge`, ascolta su `127.0.0.1:5199` e usa dati separati dall'app
installata. Chi ha il token legge la tua posta: chiudi la finestra del ponte quando hai finito.

## Build produzione
```bash
pnpm build
pnpm tauri build
```

## Rami e release
| Release | Versione | Nei file | Tag | Ramo |
|---|---|---|---|---|
| Beta | `0.0.18b` | `0.0.18-b` | `beta` (unico, si sposta) | `staging` |
| Stable | `0.0.18` | `0.0.18` | `v0.0.18` | `main` |

La stable è la beta senza il suffisso `b`; a ogni stable su `staging` si riparte con la beta successiva (`0.0.19-b`). Pubblicare la stable `X.Y.Z` rimuove le beta fino a `X.Y.Z`.

Si lavora su `staging`; quando una versione è pronta si porta su `main` e si crea il tag stable. La compilazione rifiuta un tag che non sta sul ramo giusto. La versione di una beta (`X.Y.Zb`) è nel titolo della release; a compilazione riuscita la release si pubblica da sola (se una piattaforma fallisce resta in bozza).

Per provare la compilazione di una sola piattaforma, senza tag né release:

```bash
gh workflow run release.yml --ref staging -f prova=linux-x86_64
```

## Verificare un file scaricato
Le release compilate da GitHub includono un'attestazione di provenienza. Con la [GitHub CLI](https://cli.github.com/):
```bash
gh attestation verify NOME_DEL_FILE --repo MaydayAlaska/open-mail-app
```

## Architettura SOLID

Queste regole valgono anche per gli assistenti IA: vedi [AGENTS.md](AGENTS.md).

La codebase è organizzata secondo i 5 principi **SOLID**:

- **S — Single Responsibility Principle (SRP)**: ogni modulo ha una sola responsabilità:
  - `src/components/Sidebar.tsx`: navigazione caselle, sezioni collassabili e barra attività.
  - `src/components/MessageList.tsx`: elenco messaggi e controlli filtro/composizione.
  - `src/components/MessageViewer.tsx`: lettura email, azioni toolbar e ricerca.
  - `src/components/SearchBar.tsx`, `SettingsModal.tsx`, `AddAccountModal.tsx`, `ComposeModal.tsx`, `ContextMenu.tsx`, `WindowControls.tsx`, `MacSelect.tsx`: ciascuno incapsula un solo widget/flusso.
  - `src/hooks/useActivity.ts`: gestione isolata dello stato e dei timer di avanzamento.
  - `src/utils/contextMenuBuilders.ts`: costruzione pura delle voci dei menu contestuali.
- **O — Open/Closed Principle (OCP)**: tab delle impostazioni (`TABS`), provider account (`PROVIDERS`), voci menu (`ContextMenuEntry`) e opzioni `MacSelect` sono guidati da strutture dati estensibili senza modificare la logica di rendering.
- **L — Liskov Substitution Principle (LSP)**: varianti intercambiabili come `WindowControls` (`apple` / `standard`), `MacSelect<T>` generico e le diverse tipologie di `ContextMenuEntry` rispettano un contratto uniforme.
- **I — Interface Segregation Principle (ISP)**: ogni componente riceve esclusivamente le props e le callback strettamente necessarie alla propria vista.
- **D — Dependency Inversion Principle (DIP)**: i componenti UI dipendono da interfacce TypeScript (`EmailMessage`, `MailboxItem`, `MailAccount`, `MailSettings`) e callback iniettate, restando disaccoppiati dal runtime Tauri e dal backend di posta.

## Regole per i Pacchetti Personalizzati (`.zip`)

I pacchetti caricati restano in elenco (icone in *Generali*, font in *Font e colori*): da lì si sceglie quale usare o si eliminano. Ricaricarne uno con lo stesso nome lo sostituisce.

### Pacchetto Icone (`.zip`)
- Formato richiesto: **`.zip`** (max **20 MB** per il pacchetto e **512 KB** per icona, formati supportati `.svg` e `.png`).
- Può includere un `manifest.json` opzionale:
  ```json
  {
    "name": "Mio Pacchetto Icone",
    "version": "1.0.0",
    "icons": {
      "inbox": "icons/inbox.svg",
      "sent": "icons/sent.svg"
    }
  }
  ```
- In assenza di `manifest.json`, i file devono chiamarsi come gli `id` delle icone (`.svg` o `.png`, in qualsiasi cartella dello `.zip`).
- **Si può sostituire ogni icona dell'app.** Quelle che il pacchetto non ha restano quelle di **Lucide**: un pacchetto può contenere anche una sola icona.
- Le icone del pacchetto prendono il colore del testo (come una maschera): usa forme piene o a tratto, senza colori propri.
- Caselle della barra laterale: `inbox`, `vip`, `flagged`, `drafts`, `sent`, `archive`, `junk`, `trash`, `smart_today`.
- Tutte le altre icone (`src/data/appIcons.ts` è l'elenco completo; un'icona nuova si aggiunge lì):

| `id` | Dove compare |
|---|---|
| `reply` | Barra: Rispondi; modalità risposta nella composizione |
| `replyAll` | Barra: Rispondi a tutti |
| `forward` | Barra: Inoltra |
| `archive` | Barra: Archivia (e casella Archivio) |
| `trash` | Barra: Elimina; elenco dei pacchetti (e casella Cestino) |
| `junk` | Barra: Indesiderata (e casella Indesiderata) |
| `move` | Barra: Sposta in… |
| `flag` | Contrassegno: barra, menu, elenco, ricerca (se manca, usa `flagged`) |
| `filter` | Elenco: filtra non letti |
| `more` | Elenco e barra laterale: altre azioni |
| `sidebar` | Mostra/nascondi la barra laterale |
| `refresh` | Elenco: Ricevi nuovi messaggi |
| `compose` | Elenco: Nuovo messaggio |
| `outbox` | Barra laterale: Posta in uscita |
| `folder` | Barra laterale: cartella |
| `smartFolder` | Barra laterale: modifica casella smart |
| `attachment` | Graffetta: elenco, intestazione, ricerca, composizione |
| `mailbox` | Intestazione del messaggio: casella |
| `contentLight` | Messaggio: mostra il contenuto con sfondo chiaro (solo tema scuro) |
| `contentDark` | Messaggio: mostra il contenuto con sfondo scuro (solo tema scuro) |
| `chevronDown` | Menu a tendina, sezioni chiuse, allegati |
| `chevronUp` | Cerca nel messaggio: precedente |
| `chevronRight` | Sottomenu, sezioni, allegati |
| `chevronsUpDown` | Menu a scelta (MacSelect) |
| `check` | Voce selezionata nei menu e nelle liste |
| `plus` | Pulsante «+» |
| `minus` | Pulsante «−» |
| `close` | Chiudi (schede, ricerca, aiuto, regole) |
| `search` | Campi di ricerca |
| `user` | Ricerca: mittente |
| `mail` | Ricerca: oggetto |
| `document` | Ricerca: testo; allegati di testo |
| `file` | Allegato generico |
| `fileArchive` | Allegato compresso |
| `fileImage` | Allegato immagine |
| `send` | Composizione: Invia |
| `sendLater` | Composizione: Invia più tardi |
| `preview` | Composizione: anteprima |
| `markdown` | Composizione: modalità Markdown |
| `image` | Composizione e firme: inserisci immagine |
| `headerFields` | Composizione: campi intestazione |
| `emoji` | Composizione: emoji |
| `link` | Firme: collegamento |
| `bold` | Formato: grassetto |
| `italic` | Formato: corsivo |
| `underline` | Formato: sottolineato |
| `strikethrough` | Formato: barrato |
| `alignLeft` | Formato: allinea a sinistra |
| `alignCenter` | Formato: centra |
| `alignRight` | Formato: allinea a destra |
| `list` | Formato: elenco puntato |
| `clearFormat` | Formato: cancella formattazione |
| `settingsGeneral` | Impostazioni: Generali |
| `settingsAccounts` | Impostazioni: Account |
| `settingsJunk` | Impostazioni: Indesiderata |
| `settingsFonts` | Impostazioni: Font e Colori (di serie è il testo «Aa») |
| `settingsView` | Impostazioni: Vista |
| `settingsCompose` | Impostazioni: Scrittura |
| `settingsSignatures` | Impostazioni: Firme |
| `settingsTemplates` | Impostazioni: Modelli |
| `settingsRules` | Impostazioni: Regole |
| `settingsSecurity` | Impostazioni: Sicurezza |
| `settingsPrivacy` | Impostazioni: Privacy |
| `settingsMcp` | Impostazioni: IA / MCP |
| `settingsUpdates` | Impostazioni: Aggiornamenti |
| `addressBook` | Barra laterale: Rubrica |
| `categoryAll` | Categorie: Tutte |
| `categoryPrimary` | Categorie: Principale |
| `categorySocial` | Categorie: Social |
| `categoryTransactions` | Categorie: Transazioni |
| `categoryUpdates` | Categorie: Aggiornamenti |
| `categoryPromotions` | Categorie: Promozioni |
| `help` | Aiuto: domanda |
| `helpApp` | Aiuto: voce dell’app |
| `windowMinimize` | Finestra: riduci a icona (stile standard) |
| `windowMaximize` | Finestra: ingrandisci (stile standard) |
| `windowClose` | Finestra: chiudi (stile standard) |

### Pacchetto Font (`.zip` o file singolo)
- Formato richiesto: **`.zip`** (max **20 MB**; oppure file singolo `.ttf`, `.otf`, `.woff`, `.woff2`; ogni font max **15 MB**).
- Se `.zip`, può contenere un `manifest.json` (`{ "family": "Nome Font", "file": "font.woff2" }`) oppure il primo file font valido nell'archivio.

## Pattern GoF & Struttura Modulare

- **Strategy**: `SidebarIcon.tsx` (`sf` / `lucide` / `tabler` / `custom`), `WindowControls.tsx` (`apple` / `standard`), `mcpClient.ts` (`http` / `stdio`).
- **Command**: `src/hooks/useMailActions.ts` centralizza tutte le mutazioni sulle email (`moveMessage`, `copyMessage`, `toggleFlag`, `setFlagColor`, `sendMessage`) condivise tra Toolbar, Menu contestuale e Composizione.
- **Adapter**: `src/utils/mcpClient.ts` (adatta HTTP JSON-RPC e Tauri stdio) e `src/utils/packageLoader.ts` (adatta `.zip` e file singoli).
- **Composite**: `Sidebar.tsx` (sezioni → caselle → sotto-caselle) e `ContextMenu.tsx` (voci → sottomenu).
- **Factory**: `src/utils/contextMenuBuilders.ts`.
- **Hooks SRP**: `useTheme.ts`, `useMailFilter.ts`, `useMailActions.ts`, `useActivity.ts`.
- **Componenti modulari**: tab Impostazioni separate in `src/components/settings/` (`GeneralTab`, `AccountsTab`, `SignaturesTab`, `RulesTab`, `ContactsSettings`, `McpTab`, `UpdatesTab`, `AppearanceAndComposeTabs`) e barra formattazione in `src/components/compose/ComposeFormatBar.tsx`.
