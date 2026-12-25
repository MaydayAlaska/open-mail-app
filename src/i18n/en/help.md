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

## Known limits

- Messages over 50 MB stay on the server: only the header is downloaded
- On Wayland the pop-up menu bar requires XWayland
- The notification area icon opens with one click; on GNOME it needs a double click, because with a single one the AppIndicator extension shows the menu

## Linux requirements

- **Node.js** >= 18 and **pnpm**
- **Rust / Cargo**
- Tauri system dependencies (`webkit2gtk-4.1`, `libgtk-3-dev`, `pkg-config`)
- A system keyring (GNOME Keyring, KWallet or compatible) for passwords and encryption
- `gpg`, only for OpenPGP
- The notification area icon on GNOME needs the AppIndicator extension; without a notification area the window is only minimized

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
- The full list of the other icon `id`s is in `src/data/appIcons.ts`.

### Font pack (`.zip` or single file)
- Required format: **`.zip`** (max **20 MB**; or a single `.ttf`, `.otf`, `.woff`, `.woff2` file; each font max **15 MB**).
- A `.zip` may contain a `manifest.json` (`{ "family": "Font Name", "file": "font.woff2" }`), otherwise the first valid font file in the archive is used.
