# Open Mail App

Replica fedele per **Linux** dell'interfaccia grafica di **macOS Mail.app**, costruita con **Tauri v2 (Rust)**, **React**, **TypeScript** e **Vite**.

## Funzionalità principali
- **Layout a 3 colonne** (Sidebar, Lista messaggi, Viewer messaggio) fedele a macOS Mail.app
- **Toolbar unificata** con controlli segmentati, filtro non letti, ricerca live e toggle **Dark / Light Mode**
- **Finestra frameless** con controlli finestra macOS e supporto drag-region
- **Impostazioni** (`Generali`, `Account`, `Indesiderata`, `Font e colori`, `Vista`, `Composizione`, `Firme`, `Regole`, `Privacy`) accessibili dall'icona in basso a sinistra nella sidebar
- **Configurazione al primo avvio**: l'app parte vuota, senza account né dati di prova. Una procedura guidata (aspetto, account, firma) può essere completata o saltata; la **modalità demo** carica dati di esempio solo per la sessione, senza salvarli. Account e impostazioni vengono conservati tra un avvio e l'altro (`tauri-plugin-store`); da *Generali* si può ripristinare l'app
- **Posta reale (IMAP/SMTP)** nell'app desktop: l'account viene verificato prima di essere aggiunto, la password è salvata nel portachiavi di sistema (mai nel profilo), gli ultimi 50 messaggi di Inbox, Inviati, Bozze, Cestino, Indesiderata e Archivio sono scaricati all'avvio e a intervalli (*Generali → Verifica la presenza di nuovi messaggi*), l'invio passa dal server SMTP. Limiti attuali: accesso solo con password (per Google, iCloud, Yahoo e AOL serve una *password per app*; Microsoft 365 richiede OAuth2, non ancora supportato), spostamenti/letto/contrassegni restano locali e non vengono scritti sul server, allegati e invio programmato non ancora supportati, nessuna cache su disco dei messaggi
- **Menu contestuali (click destro)** su messaggi e caselle della sidebar
- **Finestra Composizione** con barra formattazione attivabile

## Requisiti su Linux
- **Node.js** >= 18 e **pnpm**
- **Rust / Cargo**
- Dipendenze di sistema Tauri (`webkit2gtk-4.1`, `libgtk-3-dev`, `pkg-config`)

## Avvio in sviluppo
```bash
pnpm install
pnpm start
```

## Build produzione
```bash
pnpm build
pnpm tauri build
```

## Architettura SOLID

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
- **D — Dependency Inversion Principle (DIP)**: i componenti UI dipendono da interfacce TypeScript (`EmailMessage`, `MailboxItem`, `MailAccount`, `MailSettings`) e callback iniettate, restando disaccoppiati dal runtime Tauri o da futuri backend IMAP/SMTP.

## Regole per i Pacchetti Personalizzati (`.zip`)

### Pacchetto Icone (`.zip`)
- Formato richiesto: **`.zip`** (max **5 MB** per il pacchetto e **512 KB** per icona, formati supportati `.svg` e `.png`).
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
- In assenza di `manifest.json`, i file devono chiamarsi come gli ID delle caselle: `inbox`, `vip`, `flagged`, `drafts`, `sent`, `archive`, `junk`, `trash`, `smart_today` (`.svg` o `.png`).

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
- **Componenti modulari**: tab Impostazioni separate in `src/components/settings/` (`GeneralTab`, `AccountsTab`, `SignaturesTab`, `McpTab`, `UpdatesTab`, `AppearanceAndComposeTabs`) e barra formattazione in `src/components/compose/ComposeFormatBar.tsx`.
