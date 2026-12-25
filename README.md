<p align="center">
  <img src="src-tauri/icons/128x128@2x.png" width="128" alt="Open Mail App icon">
</p>

<h1 align="center">Open Mail App</h1>

<p align="center"><strong>English</strong> · <a href="README.it.md">Italiano</a></p>

<p align="center">
  A faithful <strong>Linux</strong> replica of the <strong>macOS Mail.app</strong> interface,<br>
  built with <strong>Tauri v2 (Rust)</strong>, <strong>React</strong>, <strong>TypeScript</strong> and <strong>Vite</strong>.
</p>

<p align="center">
  <img src="docs/screenshots/principale-chiaro.webp" alt="Main window: sidebar, message list and reader with a PDF attachment preview">
</p>

## Screenshots
Taken in demo mode, with sample data. The interface shown is the Italian one.

### Dark theme
![Main window with the dark theme](docs/screenshots/principale-scuro.webp)

### Composing and settings
| Composing | Settings |
|---|---|
| ![New message with format bar and signature](docs/screenshots/composizione.webp) | ![Settings, General tab](docs/screenshots/impostazioni.webp) |

## Main features

- **Languages**: English and Italian, chosen in *General* or on first start. The spell checker recognizes the language you write in (you can also pick it; Linux only for now, with the Hunspell dictionaries installed) and reply and forward headers follow it
- **Address books**: the local one and the remote one of each account with a password (CardDAV), enabled in Settings › Composing. The mail password is used for the address book only after you confirm. Aruba is recognized (`syncdav.aruba.it`); other servers are looked up on the domain. Gmail, Outlook and Proton use the local one only.
- **Contact photos** from a file or an `https` link (JPEG, PNG, WebP, GIF up to 10 MB), saved as 400×400 JPEG without metadata; shown whichever source you choose. No photo is shown on junk or unauthenticated messages.
- **Sender photos** (Settings › Viewing): initials only (default), CardDAV address book, Gravatar or both. Gravatar receives the SHA-256 digest of the sender address and your IP; it is not asked about junk or unauthenticated mail. Google (OAuth) contacts are not supported.
- **Three-column layout** (sidebar, message list, reader) faithful to macOS Mail, with a frameless window and macOS or standard window controls
- **Menu bar** with the original Mail items: the system one, always visible (default; on Linux and Windows it sits inside the window), or appearing from the top edge (*General → Menu bar*). Items not supported yet are disabled
- **Real mail**: IMAP and POP3 to receive, SMTP to send. The account is checked before it is added. Preset providers: iCloud, Microsoft Exchange, Google, Yahoo!, AOL, Aruba, or a server of your choice
- **Sign-in** with a password (iCloud, Google, Yahoo! and AOL need an *app password*) or **OAuth2** for Google and Microsoft, with a client ID that you create
- **IMAP sync**: read state, flags, moves and deletions are written to the server; new mail is announced with a notification
- **Local archive** encrypted with a key kept in the system keyring; without a keyring the app warns you and saves without encryption
- **Composing** with formatting or Markdown, signatures, attachments (up to 25 MB), *undo send* and *send later* (the app must be open)
- **Templates**: ready-made texts, with an optional subject, to insert while writing
- **Organizing**: VIPs, colored flags, smart mailboxes, rules, context menus
- **OpenPGP** (through `gpg`), replies to calendar invitations, CardDAV address book, `.eml` / `.mbox` import and export, `mailto:` links
- **In the background**: when you close the window the app can stay active in the notification area and tell you about new mail (it asks the first time; change it in *General*). From *General* you can also start it at login, minimized if you like (not in the Flatpak)
- **Privacy**: message HTML is cleaned and isolated, remote content is blocked until you load it
- **Sign-in codes**: the verification code in a message is copied with one click
- **Rules**: they show how many received messages match and can be applied to existing ones
- **Newsletters** (*Window* menu): who sends them, with unsubscribe, archive and “always read”
- **Unsubscribe**: where the sender allows it (RFC 8058) one click is enough, after you confirm, without opening the browser
- **Suspicious messages**: a warning flags senders imitating a company or a domain you know (learned from your mail), even just through the brand shown, and those your mail service could not confirm (DMARC); links leading elsewhere ask for confirmation and lose their tracking. From the warning you can block or trust the sender (the list is in *Settings → Junk*). Everything happens on your computer
- **Lists of malicious sites** (*Settings → Security*, off by default): Phishing.Database, Phishing Army, OpenPhish and URLhaus, one or several together. The app downloads the whole list and compares senders and links on your computer; a listed site raises a warning and asks for confirmation on click. Each service has its own terms of use, which whoever enables it must respect. URLhaus requires a personal key, kept in the keyring
- **Recipient suggestions**: address book and people you have written to, ordered by frequency and recency, searched by name or address
- **Settings** (`Ctrl+,`): General, Accounts, Junk, Security, Fonts & Colors, Viewing, Composing, Signatures, Rules, Privacy, AI / MCP, Updates. From *General* you can reset the app
- **First start**: the app begins empty; you can complete or skip the assistant, and **demo mode** uses sample data without saving it
- **Updates**: at startup the app looks for a new version and offers it in a card at the bottom right; AppImage, tar.gz, Windows and macOS install it with one click (the file is checked against GitHub's SHA-256 digest), deb, rpm and Flatpak open the download page

### Known limits

- Messages over 50 MB stay on the server: only the header is downloaded
- On Wayland the pop-up menu bar requires XWayland
- The notification area icon opens with one click; on GNOME it needs a double click, because with a single one the AppIndicator extension shows the menu

## Installing from the tar.gz
Extract the archive and run the script: it installs the program, icon and menu entry in `~/.local`, without `sudo`. The runtime dependencies (`webkit2gtk-4.1`, GTK 3) must be installed with your package manager.
```bash
tar -xzf open-mail-app-*.tar.gz
```
```bash
./open-mail-app-*/install.sh
```

## Linux requirements

- **Node.js** >= 18 and **pnpm**
- **Rust / Cargo**
- Tauri system dependencies (`webkit2gtk-4.1`, `libgtk-3-dev`, `pkg-config`)
- A system keyring (GNOME Keyring, KWallet or compatible) for passwords and encryption
- `gpg`, only for OpenPGP
- The notification area icon on GNOME needs the AppIndicator extension; without a notification area the window is only minimized

## Running in development
```bash
pnpm install
pnpm start
```

### Browser bridge

To use the real backend (sign-in, IMAP, SMTP) from the browser preview, with `npm run dev` already
running, start `npm run bridge` and open `http://localhost:5173/#bridge=TOKEN`; the token changes at every
start and is written to `~/.config/com.loris.mail-linux.bridge/bridge-token`. The bridge exists only in
debug builds with the `bridge` feature, listens on `127.0.0.1:5199` and uses data separate from the
installed app. Whoever has the token reads your mail: close the bridge window when you are done.

## Production build
```bash
pnpm build
pnpm tauri build
```

## Branches and releases
| Release | Version | In the files | Tag | Branch |
|---|---|---|---|---|
| Beta | `0.0.18b` | `0.0.18-b` | `beta` (only one, it moves) | `staging` |
| Stable | `0.0.18` | `0.0.18` | `v0.0.18` | `main` |

The stable release is the beta without the `b` suffix; after each stable, `staging` restarts with the next beta (`0.0.19-b`). Publishing stable `X.Y.Z` removes the betas up to `X.Y.Z`.

Work happens on `staging`; when a version is ready it is brought to `main` and the stable tag is created. The build rejects a tag that is not on the right branch. The version of a beta (`X.Y.Zb`) is in the release title; when the build succeeds the release publishes itself (if a platform fails it stays a draft).

To try the build of a single platform, with no tag or release:

```bash
gh workflow run release.yml --ref staging -f prova=linux-x86_64
```

## Verifying a downloaded file
Releases built by GitHub include a provenance attestation. With the [GitHub CLI](https://cli.github.com/):
```bash
gh attestation verify FILE_NAME --repo MaydayAlaska/open-mail-app
```

## SOLID architecture

These rules apply to AI assistants too: see [AGENTS.md](AGENTS.md) (in Italian).

The codebase follows the five **SOLID** principles:

- **S — Single Responsibility Principle (SRP)**: each module has one responsibility:
  - `src/components/Sidebar.tsx`: mailbox navigation, collapsible sections and activity bar.
  - `src/components/MessageList.tsx`: message list and filter/compose controls.
  - `src/components/MessageViewer.tsx`: reading mail, toolbar actions and search.
  - `src/components/SearchBar.tsx`, `SettingsModal.tsx`, `AddAccountModal.tsx`, `ComposeModal.tsx`, `ContextMenu.tsx`, `WindowControls.tsx`, `MacSelect.tsx`: each wraps a single widget or flow.
  - `src/hooks/useActivity.ts`: progress state and timers, on their own.
  - `src/utils/contextMenuBuilders.ts`: pure construction of context menu entries.
- **O — Open/Closed Principle (OCP)**: settings tabs (`TABS`), account providers (`PROVIDERS`), menu entries (`ContextMenuEntry`) and `MacSelect` options are driven by data structures, extensible without touching the rendering logic.
- **L — Liskov Substitution Principle (LSP)**: interchangeable variants such as `WindowControls` (`apple` / `standard`), the generic `MacSelect<T>` and the kinds of `ContextMenuEntry` share one contract.
- **I — Interface Segregation Principle (ISP)**: each component receives only the props and callbacks its view needs.
- **D — Dependency Inversion Principle (DIP)**: UI components depend on TypeScript interfaces (`EmailMessage`, `MailboxItem`, `MailAccount`, `MailSettings`) and injected callbacks, decoupled from the Tauri runtime and the mail backend.

## Custom package rules (`.zip`)

Uploaded packages stay listed (icons in *General*, fonts in *Fonts & Colors*): from there you choose which to use or delete them. Uploading one with the same name replaces it.

### Icon pack (`.zip`)
- Required format: **`.zip`** (max **20 MB** for the pack and **512 KB** per icon, `.svg` and `.png` supported).
- It may include an optional `manifest.json`:
  ```json
  {
    "name": "My Icon Pack",
    "version": "1.0.0",
    "icons": {
      "inbox": "icons/inbox.svg",
      "sent": "icons/sent.svg"
    }
  }
  ```
- Without `manifest.json`, files must be named after the icon `id`s (`.svg` or `.png`, in any folder of the `.zip`).
- **Every icon in the app can be replaced.** Those the pack lacks remain **Lucide** ones: a pack may even contain a single icon.
- Pack icons take the text color (like a mask): use filled or stroked shapes, without colors of their own.
- Sidebar mailboxes: `inbox`, `vip`, `flagged`, `drafts`, `sent`, `archive`, `junk`, `trash`, `smart_today`.
- All the other icons (`src/data/appIcons.ts` is the full list; a new icon is added there):

| `id` | Where it appears |
|---|---|
| `reply` | Toolbar: Reply; reply mode while composing |
| `replyAll` | Toolbar: Reply All |
| `forward` | Toolbar: Forward |
| `archive` | Toolbar: Archive (and the Archive mailbox) |
| `trash` | Toolbar: Delete; package list (and the Trash mailbox) |
| `junk` | Toolbar: Junk (and the Junk mailbox) |
| `move` | Toolbar: Move to… |
| `flag` | Flag: toolbar, menu, list, search (if missing, `flagged` is used) |
| `filter` | List: filter unread |
| `more` | List and sidebar: more actions |
| `sidebar` | Show/hide the sidebar |
| `refresh` | List: Get New Mail |
| `compose` | List: New Message |
| `outbox` | Sidebar: Outbox |
| `folder` | Sidebar: folder |
| `smartFolder` | Sidebar: edit smart mailbox |
| `attachment` | Paperclip: list, header, search, composing |
| `mailbox` | Message header: mailbox |
| `contentLight` | Message: show the content on a light background (dark theme only) |
| `contentDark` | Message: show the content on a dark background (dark theme only) |
| `chevronDown` | Drop-down menus, collapsed sections, attachments |
| `chevronUp` | Find in message: previous |
| `chevronRight` | Submenus, sections, attachments |
| `chevronsUpDown` | Choice menus (MacSelect) |
| `check` | Selected item in menus and lists |
| `plus` | “+” button |
| `minus` | “−” button |
| `close` | Close (tabs, search, help, rules) |
| `search` | Search fields |
| `user` | Search: sender |
| `mail` | Search: subject |
| `document` | Search: text; text attachments |
| `file` | Generic attachment |
| `fileArchive` | Compressed attachment |
| `fileImage` | Image attachment |
| `send` | Composing: Send |
| `sendLater` | Composing: Send Later |
| `preview` | Composing: preview |
| `markdown` | Composing: Markdown mode |
| `image` | Composing and signatures: insert image |
| `headerFields` | Composing: header fields |
| `emoji` | Composing: emoji |
| `link` | Signatures: link |
| `bold` | Format: bold |
| `italic` | Format: italic |
| `underline` | Format: underline |
| `strikethrough` | Format: strikethrough |
| `alignLeft` | Format: align left |
| `alignCenter` | Format: center |
| `alignRight` | Format: align right |
| `list` | Format: bulleted list |
| `clearFormat` | Format: clear formatting |
| `settingsGeneral` | Settings: General |
| `settingsAccounts` | Settings: Accounts |
| `settingsJunk` | Settings: Junk |
| `settingsFonts` | Settings: Fonts & Colors (the default is the text “Aa”) |
| `settingsView` | Settings: Viewing |
| `settingsCompose` | Settings: Composing |
| `settingsSignatures` | Settings: Signatures |
| `settingsTemplates` | Settings: Templates |
| `settingsRules` | Settings: Rules |
| `settingsSecurity` | Settings: Security |
| `settingsPrivacy` | Settings: Privacy |
| `settingsMcp` | Settings: AI / MCP |
| `settingsUpdates` | Settings: Updates |
| `addressBook` | Sidebar: Contacts |
| `categoryAll` | Categories: All |
| `categoryPrimary` | Categories: Primary |
| `categorySocial` | Categories: Social |
| `categoryTransactions` | Categories: Transactions |
| `categoryUpdates` | Categories: Updates |
| `categoryPromotions` | Categories: Promotions |
| `help` | Help: question |
| `helpApp` | Help: app entry |
| `windowMinimize` | Window: minimize (standard style) |
| `windowMaximize` | Window: maximize (standard style) |
| `windowClose` | Window: close (standard style) |

### Font pack (`.zip` or single file)
- Required format: **`.zip`** (max **20 MB**; or a single `.ttf`, `.otf`, `.woff`, `.woff2` file; each font max **15 MB**).
- A `.zip` may contain a `manifest.json` (`{ "family": "Font Name", "file": "font.woff2" }`), otherwise the first valid font file in the archive is used.

## GoF patterns and modular structure

- **Strategy**: `SidebarIcon.tsx` (`sf` / `lucide` / `tabler` / `custom`), `WindowControls.tsx` (`apple` / `standard`), `mcpClient.ts` (`http` / `stdio`).
- **Command**: `src/hooks/useMailActions.ts` centralizes every mutation on mail (`moveMessage`, `copyMessage`, `toggleFlag`, `setFlagColor`, `sendMessage`), shared by toolbar, context menu and composing.
- **Adapter**: `src/utils/mcpClient.ts` (adapts HTTP JSON-RPC and Tauri stdio) and `src/utils/packageLoader.ts` (adapts `.zip` and single files).
- **Composite**: `Sidebar.tsx` (sections → mailboxes → sub-mailboxes) and `ContextMenu.tsx` (entries → submenus).
- **Factory**: `src/utils/contextMenuBuilders.ts`.
- **SRP hooks**: `useTheme.ts`, `useMailFilter.ts`, `useMailActions.ts`, `useActivity.ts`.
- **Modular components**: separate Settings tabs in `src/components/settings/` (`GeneralTab`, `AccountsTab`, `SignaturesTab`, `RulesTab`, `ContactsSettings`, `McpTab`, `UpdatesTab`, `AppearanceAndComposeTabs`) and the format bar in `src/components/compose/ComposeFormatBar.tsx`.
