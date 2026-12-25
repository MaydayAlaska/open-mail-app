# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 213 files · ~161,169 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2183 nodes · 5581 edges · 100 communities (88 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 111 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `48d85565`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- sender_check.rs
- csp
- create-release
- with
- profile.rs
- Store
- compilerOptions
- com.loris.OpenMailApp.yml
- mail.rs
- CHANGELOG.md
- default.json
- pnpm-workspace.yaml
- mcp.rs
- mail-linux
- sfIcons.ts
- sync.rs
- fake_imap.py
- steps
- prova
- build-tauri
- extras.rs
- updater.rs
- contents
- imap.sh
- oauth.rs
- MailApp
- ExtendedDialogs.tsx
- useMailSync.ts
- backendAvailable
- release-cleanup.yml
- mailBackend.ts
- html.rs
- App.tsx
- invite.rs
- Open Mail App
- smtp_limit.rs
- Delta
- compose
- desktop.rs
- ThreadMessage.tsx
- useUpdater.ts
- react
- parse_message
- react
- lib.rs
- extras.rs
- pgp.rs
- AttachmentArea.tsx
- MailState
- tauri.macos.conf.json
- types.ts
- ComposeModal.tsx
- XOauth2
- MenuBar.tsx
- useExtendedCommands.ts
- Endpoint
- storage.ts
- dates.ts
- useDesktop.ts
- smtp_transport
- EmailMessage
- MessageWindow.tsx
- linux.rs
- FontSetting.tsx
- McpTab
- message.json
- spam.ts
- useMenuBar.ts
- Open Mail App
- contents
- jobs
- FindBar.tsx
- install.sh
- 0.0.10b
- 0.0.12b
- 0.0.20b
- MailState
- compose
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- senderTrust
- 0.0.11b
- 0.0.13b
- EmailMessage
- SignaturesTab
- spam.ts
- XOauth2
- attachments.ts

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 125 edges
2. `react` - 94 edges
3. `Store` - 85 edges
4. `EmailMessage` - 65 edges
5. `backendAvailable()` - 58 edges
6. `AppIcon()` - 55 edges
7. `MailSettings` - 52 edges
8. `call()` - 50 edges
9. `MailState` - 45 edges
10. `MailAccount` - 43 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx
- `Architettura SOLID` --references--> `MacSelect()`  [INFERRED]
  README.md → src/components/MacSelect.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `WindowControls()`  [INFERRED]
  README.md → src/components/WindowControls.tsx

## Import Cycles
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/invite.rs -> src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/invite.rs`

## Communities (100 total, 12 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (37): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0 (+29 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "sender_check.rs"
Cohesion: 0.07
Nodes (59): a_link_that_names_another_place_is_seen(), archive(), check_sender(), CLAIMS, clean(), COMPANIES, Contact, COUNTERS (+51 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (34): app, macOSPrivateApi, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl (+26 more)

### Community 4 - "create-release"
Cohesion: 0.29
Nodes (7): if, outputs, permissions, runs-on, create-release, release_id, version

### Community 5 - "with"
Cohesion: 0.12
Nodes (16): with, args, cache, key, name, node-version, path, persist-credentials (+8 more)

### Community 6 - "profile.rs"
Cohesion: 0.10
Nodes (24): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write(), ARG (+16 more)

### Community 7 - "Store"
Cohesion: 0.07
Nodes (16): RemoteAttachment, RemoteMessage, inbox(), an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk() (+8 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.05
Nodes (13): ATTACHMENT_LIMIT, attachment_part(), classifies_folders_by_name(), classify_mailbox(), entry(), forget_password(), INLINE_LIMIT, KEYRING_SERVICE (+5 more)

### Community 11 - "CHANGELOG.md"
Cohesion: 0.11
Nodes (17): 0.0.17b, 0.0.19b, 0.0.21b, 0.0.22b, 0.0.23b, 0.0.25b, 0.0.27b, 0.0.30b (+9 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "mcp.rs"
Cohesion: 0.09
Nodes (31): enable_spell_checking(), open_message_window(), speak(), stop_speaking(), a_server_error_is_not_a_success(), answer(), command_line(), commands_are_shown_whole() (+23 more)

### Community 20 - "sync.rs"
Cohesion: 0.17
Nodes (35): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+27 more)

### Community 21 - "fake_imap.py"
Cohesion: 0.15
Nodes (7): accept(), args(), Box, serve(), uids(), accept(), serve()

### Community 22 - "steps"
Cohesion: 0.35
Nodes (11): steps, steps, steps, steps, steps, id, if, name (+3 more)

### Community 23 - "prova"
Cohesion: 0.20
Nodes (10): prova, tag, workflow_dispatch, default, description, type, default, description (+2 more)

### Community 24 - "build-tauri"
Cohesion: 0.25
Nodes (8): if, needs, runs-on, strategy, build-tauri, include, fail-fast, matrix

### Community 25 - "extras.rs"
Cohesion: 0.25
Nodes (8): check_signed(), a_password_only_goes_to_its_servers(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted(), password_for(), Sealed, signed_boundary(), signed_extra_parts()

### Community 26 - "updater.rs"
Cohesion: 0.05
Nodes (54): ask(), appimage_entries_are_removed(), command(), open(), outside(), allowed(), is_plain_http(), only_plain_http_asks_for_confirmation() (+46 more)

### Community 27 - "contents"
Cohesion: 0.22
Nodes (9): permissions, permissions, publish, attestations, contents, id-token, needs, permissions (+1 more)

### Community 29 - "oauth.rs"
Cohesion: 0.05
Nodes (38): KEY_ENTRY, MAGIC, Vault, oauth_cancel(), oauth_login(), oauth_reopen(), find_password(), store_password() (+30 more)

### Community 30 - "MailApp"
Cohesion: 0.08
Nodes (48): errorText(), MailApp(), addContact(), announce(), composeFrom(), confirmEmpty(), deleteFolder(), deleteRow() (+40 more)

### Community 31 - "ExtendedDialogs.tsx"
Cohesion: 0.15
Nodes (13): CATEGORY_HELP, ExtendedDialog, ExtendedDialogs(), typing(), Props, BoxOption, plain(), QuickOpenDialog() (+5 more)

### Community 32 - "useMailSync.ts"
Cohesion: 0.30
Nodes (11): applyDelta(), connectionKey(), errorText(), INTERVALS_MS, localFields(), Options, useMailSync(), listenMail() (+3 more)

### Community 33 - "backendAvailable"
Cohesion: 0.08
Nodes (30): removeAccount(), resetAllData(), AccountAssistant(), handleCancelOauth(), handleCreate(), handleOpenUrl(), handleReopenOauth(), AddAccountModal() (+22 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.09
Nodes (47): RFC-5322, Shortcuts, typing(), useDesktop(), useShortcuts(), sameMessage(), useMailActions(), useOutbox() (+39 more)

### Community 36 - "html.rs"
Cohesion: 0.12
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 37 - "App.tsx"
Cohesion: 0.08
Nodes (29): handleWindowControl(), NO_ICONS, AppIconsProvider, FavoritesBar(), WindowControlsSideProvider, DEMO_ACCOUNTS, DEMO_MESSAGES, DEMO_SIGNATURES (+21 more)

### Community 38 - "invite.rs"
Cohesion: 0.15
Nodes (19): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+11 more)

### Community 39 - "Open Mail App"
Cohesion: 0.07
Nodes (29): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura (+21 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.07
Nodes (37): host_key(), seal_password(), tls_connector(), live_pop(), MAX_MESSAGE, Removal, AfterDays, Never (+29 more)

### Community 43 - "Delta"
Cohesion: 0.20
Nodes (18): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+10 more)

### Community 44 - "compose"
Cohesion: 0.19
Nodes (11): angled(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), images_in_the_text_travel_as_related_parts_and_come_back(), OutgoingAttachment (+3 more)

### Community 45 - "desktop.rs"
Cohesion: 0.13
Nodes (17): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+9 more)

### Community 46 - "ThreadMessage.tsx"
Cohesion: 0.09
Nodes (37): AttachmentPreviews, darken(), flip(), HtmlBody(), wire(), light(), page(), parse() (+29 more)

### Community 47 - "useUpdater.ts"
Cohesion: 0.22
Nodes (14): UpdatesTab(), UpdatesTabProps, APP_VERSION, UpdateActions(), UpdateCard(), Options, UpdatePhase, Updater (+6 more)

### Community 48 - "react"
Cohesion: 0.07
Nodes (54): react, AppIcon(), CustomIcons, ComposeFormatBar(), ComposeFormatBarProps, ComposeModalProps, QUICK_EMOJIS, ContentSchemeButton() (+46 more)

### Community 49 - "parse_message"
Cohesion: 0.34
Nodes (10): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+2 more)

### Community 50 - "react"
Cohesion: 0.12
Nodes (22): compose(), exec(), useMenuCommands(), goTo(), stepBox(), stepUnread(), capitalize(), Direction (+14 more)

### Community 51 - "lib.rs"
Cohesion: 0.11
Nodes (23): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), can_open(), Content, dispatch_outbox(), hand_over(), is_invisible() (+15 more)

### Community 52 - "extras.rs"
Cohesion: 0.15
Nodes (19): Check, check(), invite_reply(), mail_diagnose(), open_protected(), Opened, pgp_open(), deliver() (+11 more)

### Community 53 - "pgp.rs"
Cohesion: 0.13
Nodes (19): pgp_round_trip(), armored(), choose_key(), decrypt(), encrypted_block(), find(), gpg(), intact() (+11 more)

### Community 54 - "AttachmentArea.tsx"
Cohesion: 0.15
Nodes (14): AttachmentArea(), entries(), events(), canPreview(), copyPicture(), Icon(), isImage(), Preview() (+6 more)

### Community 55 - "MailState"
Cohesion: 0.16
Nodes (9): attachment_parts(), mail_forget_password(), mail_preview(), MailState, mail_rebuild(), mail_redirect(), mail_strip_attachments(), choose_and_write() (+1 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "types.ts"
Cohesion: 0.09
Nodes (35): Architettura SOLID, ContextMenuEntry, ContextMenuProps, FLAG_COLORS, MenuDialog, PrefTab, Sidebar(), renderSection() (+27 more)

### Community 58 - "ComposeModal.tsx"
Cohesion: 0.06
Nodes (45): ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), payload(), storeDraft(), triggerSend(), laterOptions() (+37 more)

### Community 60 - "MenuBar.tsx"
Cohesion: 0.05
Nodes (54): @tauri-apps/api, HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps (+46 more)

### Community 61 - "useExtendedCommands.ts"
Cohesion: 0.08
Nodes (36): remind(), emit(), errorText(), Params, useExtendedCommands(), find(), openInWindow(), priority() (+28 more)

### Community 62 - "Endpoint"
Cohesion: 0.15
Nodes (18): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+10 more)

### Community 63 - "storage.ts"
Cohesion: 0.21
Nodes (16): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+8 more)

### Community 64 - "dates.ts"
Cohesion: 0.40
Nodes (11): PreviousRecipientsDialogProps, daysBetween(), fullDate(), headerDate(), isToday(), listDateTime(), listLabel(), parse() (+3 more)

### Community 65 - "useDesktop.ts"
Cohesion: 0.67
Nodes (3): 0.0.8b, Novità, Sicurezza

### Community 66 - "smtp_transport"
Cohesion: 0.29
Nodes (6): live_smtp_roundtrip(), redirect(), resent(), smtp_transport(), test_smtp(), address()

### Community 67 - "EmailMessage"
Cohesion: 0.09
Nodes (29): organize(), ConditionsEditor(), ListDetails, MessageList(), MessageListProps, SearchBarProps, SearchToken, SmartMailboxDialog() (+21 more)

### Community 68 - "MessageWindow.tsx"
Cohesion: 0.14
Nodes (15): App(), MessageWindow(), OpenedWindow, Prompt, PromptDialog(), useSafeLinks(), ThemePreference, useTheme() (+7 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.06
Nodes (54): AppIconProps, BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize(), sample() (+46 more)

### Community 71 - "McpTab"
Cohesion: 0.36
Nodes (7): McpTab(), addServer(), patchServer(), removeServer(), runTest(), updateServers(), testMcpConnection()

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 75 - "useMenuBar.ts"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "Open Mail App"
Cohesion: 0.34
Nodes (13): Delta, Folder, folder_op(), has_gmail_ext(), leaf_name(), list_folders(), rebuild(), refresh_destination() (+5 more)

### Community 77 - "contents"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 79 - "FindBar.tsx"
Cohesion: 0.20
Nodes (9): FindBar(), FindCommand, selection(), MessageViewer(), SearchBar(), findRanges(), Highlighting, paint() (+1 more)

### Community 83 - "0.0.10b"
Cohesion: 0.29
Nodes (7): 0.0.10b, Aspetto, Correzioni, Lettura, Menu, Posta, Scrittura

### Community 84 - "0.0.12b"
Cohesion: 0.40
Nodes (5): 0.0.12b, Aspetto, Impostazioni, Lettura, Linux

### Community 85 - "0.0.20b"
Cohesion: 0.40
Nodes (5): 0.0.20b, Area di notifica, Barra laterale, Finestre e allegati, Menu del clic destro

### Community 86 - "MailState"
Cohesion: 0.08
Nodes (36): ActivityDialog(), describe(), AccountAssistantProps, AddAccountModalProps, ARUBA_FREE_SERVERS, MailAccount, POP_SERVERS, REMOVE_AFTER (+28 more)

### Community 87 - "compose"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 89 - "0.0.14b"
Cohesion: 0.50
Nodes (4): 0.0.14b, Aspetto, Linux, Pacchetti personalizzati

### Community 90 - "0.0.15b"
Cohesion: 0.50
Nodes (4): 0.0.15b, Avvio, Finestra, Icone

### Community 91 - "0.0.16b"
Cohesion: 0.50
Nodes (4): 0.0.16b, Aggiornamenti, Area di notifica, Messaggi

### Community 92 - "0.0.18b"
Cohesion: 0.50
Nodes (4): 0.0.18b, Firme, Messaggi, Sicurezza

### Community 93 - "0.0.22"
Cohesion: 0.50
Nodes (4): 0.0.22, App, Posta, Privacy e sicurezza

### Community 94 - "0.0.9b"
Cohesion: 0.50
Nodes (4): 0.0.9b, Demo, Distribuzione, Interfaccia

### Community 98 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 99 - "0.0.13b"
Cohesion: 0.67
Nodes (3): 0.0.13b, Aggiornamenti, Pacchetti personalizzati

### Community 104 - "EmailMessage"
Cohesion: 0.67
Nodes (3): 0.0.26b, Correzioni, Finestra

### Community 107 - "SignaturesTab"
Cohesion: 0.67
Nodes (3): 0.0.31b, Barra dei menu, Correzioni

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "XOauth2"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

### Community 121 - "attachments.ts"
Cohesion: 0.14
Nodes (20): Props, handleAttachFiles(), useSizeLimit(), Attachment, ATTACHMENT_LIMIT, attachmentType(), decodedSize(), formatBytes() (+12 more)

## Knowledge Gaps
- **18 isolated node(s):** `Imitates`, `Mixed`, `SaysOther`, `NotFrom`, `Shows` (+13 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 580 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `ExtendedDialogs.tsx`, `useMailSync.ts`, `backendAvailable`, `mailBackend.ts`, `App.tsx`, `Open Mail App`, `ThreadMessage.tsx`, `useUpdater.ts`, `AttachmentArea.tsx`, `types.ts`, `ComposeModal.tsx`, `MenuBar.tsx`, `useExtendedCommands.ts`, `storage.ts`, `dates.ts`, `EmailMessage`, `MessageWindow.tsx`, `FontSetting.tsx`, `FindBar.tsx`, `MailState`, `attachments.ts`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **What connects `Imitates`, `Mixed`, `SaysOther` to the rest of the system?**
  _18 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06090808416389812 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `sync.rs`, `oauth.rs`, `smtp_limit.rs`, `Delta`, `lib.rs`, `MailState`, `Open Mail App`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.06696428571428571 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `ExtendedDialogs.tsx`, `useMailSync.ts`, `backendAvailable`, `mailBackend.ts`, `App.tsx`, `ThreadMessage.tsx`, `useUpdater.ts`, `react`, `react`, `AttachmentArea.tsx`, `types.ts`, `ComposeModal.tsx`, `MenuBar.tsx`, `useExtendedCommands.ts`, `storage.ts`, `EmailMessage`, `MessageWindow.tsx`, `FontSetting.tsx`, `FindBar.tsx`, `MailState`, `senderTrust`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._