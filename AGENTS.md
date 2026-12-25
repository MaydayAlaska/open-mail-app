# Regole per le IA che lavorano su Open Mail App

Valgono per Claude Code, Gemini CLI, Antigravity e ogni altro agente. Sono **obbligatorie**: ogni
modifica deve rispettare l'architettura descritta nel [README](README.md). Se una richiesta non si
può soddisfare senza violarla, dillo e chiedi prima di procedere.

Stack: Tauri v2 (Rust), React, TypeScript, Vite.

## SOLID

- **Single Responsibility**: un modulo, una responsabilità. Un widget o un flusso per componente; la
  logica con stato in un hook dedicato (`src/hooks/`), le funzioni pure in `src/utils/`.
- **Open/Closed**: estendi i dati, non la logica di rendering. Tab delle impostazioni (`TABS`),
  provider (`PROVIDERS`), voci di menu (`ContextMenuEntry`, `src/data/menus.ts`) e opzioni di
  `MacSelect` sono guidati da strutture dati.
- **Liskov**: le varianti (`WindowControls` `apple`/`standard`, `MacSelect<T>`, i tipi di
  `ContextMenuEntry`) rispettano lo stesso contratto e sono intercambiabili.
- **Interface Segregation**: a ogni componente solo le props e le callback che usa.
- **Dependency Inversion**: i componenti in `src/components/` dipendono da interfacce TypeScript e
  callback iniettate. **Non importano mai `@tauri-apps/*`**: il backend si raggiunge da
  `src/utils/` e `src/hooks/`.

## Pattern GoF

| Pattern | Dove | Regola |
|---|---|---|
| Strategy | `SidebarIcon.tsx`, `WindowControls.tsx`, `utils/mcpClient.ts` | una variante nuova è una nuova strategia, non un `if` sparso |
| Command | `hooks/useMailActions.ts` | ogni mutazione sulle email passa da qui, per toolbar, menu e composizione |
| Adapter | `utils/mcpClient.ts`, `utils/packageLoader.ts` | formati e trasporti esterni si adattano qui |
| Composite | `Sidebar.tsx`, `ContextMenu.tsx` | alberi (sezioni → caselle, voci → sottomenu) |
| Factory | `utils/contextMenuBuilders.ts` | le voci dei menu contestuali si costruiscono qui, in modo puro |

## Struttura

- Le tab delle Impostazioni stanno in `src/components/settings/`, una per file.
- La barra di formattazione sta in `src/components/compose/ComposeFormatBar.tsx`.
- Non aggiungere responsabilità ai file già grandi (`src/App.tsx`, `src-tauri/src/lib.rs`): metti il
  codice nuovo in un hook, un'utility, un componente o un modulo Rust.

## Traduzioni

**Nessun testo visibile è scritto nel codice**, in nessuna lingua: l’app deve funzionare in qualsiasi lingua.

- Frontend: `t('area.chiave')` (`src/i18n/`). Rust: `tr!("area.chiave", nome = valore)`, con i testi in `src-tauri/locales/<codice>.json`. L’italiano è il riferimento: una chiave nuova si aggiunge in `it` e in ogni altra lingua.
- **Aggiungere una lingua** vuol dire aggiungere file, senza toccare il codice: la cartella `src/i18n/<codice>/` (come `en/`: dizionari, `index.ts`, `help.md`, `changelog.md`, `demo.json`) `src-tauri/locales/<codice>.json`, `src-tauri/words/<codice>.json` (le parole che riconoscono il contenuto della posta) e gli allegati della demo in `public/demo/<codice>/`, coi nomi indicati in `demo.json`. Si aggiungono anche le righe `Comment[…]` dei file `.desktop` e i testi `xml:lang` del metainfo Flatpak.
- L’interfaccia può essere da destra a sinistra (`direction: 'rtl'` nella lingua): nel CSS e negli stili usa le proprietà logiche (`margin-inline-start`, `inset-inline-end`, `text-align: start`), mai `left`/`right`; le posizioni calcolate a mano controllano `isRtl()`; le icone che indicano un verso hanno `mirrored`.
- Date, numeri, plurali, ordinamenti e maiuscole usano `locale()`, mai un codice fisso. I plurali hanno le forme di `Intl.PluralRules` (nel Rust si scrivono frasi che non ne richiedono).
- Le parole che riconoscono il contenuto della posta (cartelle, codici di accesso, mittenti, categorie e urgenza) stanno in `src-tauri/words/<codice>.json`, mai nel codice. Valgono tutte insieme, qualunque sia la lingua dell’app: una lingua può avere le sue parole anche senza interfaccia tradotta.
- Un testo tradotto non fa da identificatore e non si salva nel profilo: si confrontano e si salvano `id` e chiavi.
- Le liste definite a livello di modulo (menu, categorie) contengono chiavi, oppure sono funzioni (`tabs()`, `providers()`): il testo si risolve quando si disegna, mai all’importazione.
- `npm run i18n:check` non deve fallire. Dopo aver tradotto dei testi, abbassa il conto con `node scripts/check-i18n.mjs --update`; non usarlo per far passare testi fissi nuovi.

## README

`README.md` è in inglese, `README.it.md` è la versione italiana (l’app la mostra come guida in italiano): una modifica va fatta in entrambi.

## Pacchetti personalizzati

I limiti descritti nel README sono vincoli, non suggerimenti: icone `.zip` (max 20 MB, 512 KB per
icona, `.svg`/`.png`), font `.zip` (max 20 MB) o file singolo (max 15 MB).

## Rami e release

- Si lavora su `staging`. Su `main` arriva solo ciò che è pronto per una release stable.
- Beta: un solo tag `beta`, spostato su `staging` (`git tag -f beta && git push -f origin beta`); la versione `X.Y.Zb` sta nei file e nel titolo. Stable: tag `vX.Y.Z` su `main`. Niente altri tag.
- Numerazione: la stable è la beta senza suffisso. Beta `0.0.18b` (nei file `0.0.18-b`, perché Cargo vuole semver) → stable `0.0.18` (nei file `0.0.18`, tag `v0.0.18`). A ogni stable su `staging` si riparte con la beta successiva (`0.0.19-b`). La beta viene prima della stable con lo stesso numero. Pubblicare la stable `X.Y.Z` cancella le beta fino a `X.Y.Z`.
- Le versioni stanno in `package.json`, `src-tauri/tauri.conf.json` e `src-tauri/Cargo.toml`: cambiarle tutte e tre insieme.
- Ogni versione ha la sua sezione in `CHANGELOG.md` e nel `changelog.md` di ogni lingua: l'app la mostra in Aiuto › Novità di Mail.
- Spingere il tag **pubblica** la release: il workflow lo fa da sé a compilazione riuscita.
- Non creare tag e non pubblicare release senza che venga chiesto.

## Graphify

- Usa sempre **graphify** (`graphify-out/GRAPH_REPORT.md` e `graphify query`) per orientarti nel codice, verificare dipendenze e analizzare l'impatto delle modifiche prima di esplorare o leggere molti file.
- Dopo modifiche al codice, aggiorna il grafo con `graphify update .` (nessun costo API/token LLM).

## Prima di dire che è finito

```bash
npx tsc --noEmit
npm run i18n:check
cd src-tauri && cargo test
graphify update .
```
