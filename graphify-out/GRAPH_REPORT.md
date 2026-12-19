# Graph Report - open-mail-app  (2026-12-19)

## Corpus Check
- 203 files · ~153,166 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2056 nodes · 5274 edges · 106 communities (92 shown, 14 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `909ed72b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- parse_message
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
- env
- prova
- build-tauri
- .parse
- updater.rs
- checksums
- imap.sh
- oauth.rs
- MailApp
- Open Mail App
- useExtendedCommands
- ComposeModal.tsx
- release-cleanup.yml
- mailBackend.ts
- html.rs
- AddAccountModal.tsx
- invite.rs
- ComposeModal
- smtp_limit.rs
- Delta
- react
- desktop.rs
- App.tsx
- AccountRef
- SettingsModal.tsx
- AppIcon
- MenuDialogs.tsx
- lib.rs
- XOauth2
- attachment_parts
- react
- useMenuCommands
- tauri.macos.conf.json
- types.ts
- packageLoader.ts
- extras.rs
- MenuBar.tsx
- storage.ts
- message_ops.rs
- pgp.rs
- MessageWindow.tsx
- useDesktop.ts
- EmailMessage
- sync_folder
- @tauri-apps/api
- linux.rs
- FontSetting.tsx
- HtmlBody.tsx
- message.json
- rules.ts
- compose
- store.rs
- useMailSync.ts
- contents
- jobs
- FindBar.tsx
- install.sh
- smtp_transport
- dependencies
- 0.0.10b
- 0.0.12b
- 0.0.20b
- pdf.ts
- MessageList.tsx
- vite.config.ts
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- replyWithAttachments
- scripts
- threadKeys
- 0.0.11b
- 0.0.13b
- 0.0.21b
- 0.0.8b
- events
- useTabs
- 0.0.26b

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 112 edges
2. `react` - 89 edges
3. `Store` - 85 edges
4. `AppIcon()` - 55 edges
5. `EmailMessage` - 55 edges
6. `backendAvailable()` - 52 edges
7. `MailSettings` - 51 edges
8. `call()` - 47 edges
9. `MailState` - 45 edges
10. `MailAccount` - 43 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `WindowControls()`  [INFERRED]
  README.md → src/components/WindowControls.tsx
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts

## Import Cycles
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/invite.rs -> src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/invite.rs`

## Communities (106 total, 14 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.16
Nodes (16): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, vite@^6.0.1, @vitejs/plugin-react@^4.3.4 (+8 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "parse_message"
Cohesion: 0.14
Nodes (19): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), images_in_the_text_travel_as_related_parts_and_come_back() (+11 more)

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
Cohesion: 0.09
Nodes (10): RemoteMessage, inbox(), an_unreadable_message_is_not_a_missing_one(), contents_are_encrypted_on_disk(), job(), outbox_sends_once_and_only_when_due(), private_data_replaces_the_old_contacts_entry(), Store (+2 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.05
Nodes (11): ATTACHMENT_LIMIT, attachment_part(), classifies_folders_by_name(), classify_mailbox(), INLINE_LIMIT, KEYRING_SERVICE, text_header!, NET_TIMEOUT (+3 more)

### Community 11 - "CHANGELOG.md"
Cohesion: 0.12
Nodes (15): 0.0.17b, 0.0.19b, 0.0.22b, 0.0.23b, 0.0.24b, 0.0.25b, 0.0.27b, Account (+7 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "mcp.rs"
Cohesion: 0.06
Nodes (37): ask(), enable_spell_checking(), open_message_window(), speak(), stop_speaking(), allowed(), is_plain_http(), only_plain_http_asks_for_confirmation() (+29 more)

### Community 20 - "sync.rs"
Cohesion: 0.16
Nodes (38): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+30 more)

### Community 21 - "fake_imap.py"
Cohesion: 0.15
Nodes (7): accept(), args(), Box, serve(), uids(), accept(), serve()

### Community 22 - "env"
Cohesion: 0.14
Nodes (22): steps, steps, steps, ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM (+14 more)

### Community 23 - "prova"
Cohesion: 0.20
Nodes (10): prova, tag, workflow_dispatch, default, description, type, default, description (+2 more)

### Community 24 - "build-tauri"
Cohesion: 0.25
Nodes (8): if, needs, runs-on, strategy, build-tauri, include, fail-fast, matrix

### Community 25 - ".parse"
Cohesion: 0.17
Nodes (13): check_signed(), mail_store_password(), a_password_only_goes_to_its_servers(), entry(), find_password(), internal_keyring_entries_are_never_sent(), password_for(), read_password() (+5 more)

### Community 26 - "updater.rs"
Cohesion: 0.07
Nodes (48): appimage_entries_are_removed(), command(), open(), outside(), an_older_version_is_refused(), another_appimage_is_left_alone(), appimage_is_replaced_in_place(), Asset (+40 more)

### Community 27 - "checksums"
Cohesion: 0.29
Nodes (7): if, needs, permissions, runs-on, checksums, attestations, id-token

### Community 29 - "oauth.rs"
Cohesion: 0.05
Nodes (38): KEY_ENTRY, MAGIC, Vault, oauth_cancel(), oauth_login(), oauth_reopen(), forget_password(), access_token() (+30 more)

### Community 30 - "MailApp"
Cohesion: 0.08
Nodes (46): errorText(), handleWindowControl(), MailApp(), addContact(), composeFrom(), confirmEmpty(), deleteFolder(), dropDraft() (+38 more)

### Community 31 - "Open Mail App"
Cohesion: 0.09
Nodes (21): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura (+13 more)

### Community 32 - "useExtendedCommands"
Cohesion: 0.11
Nodes (23): announce(), removeAccount(), resetAllData(), emit(), errorText(), useExtendedCommands(), find(), openInWindow() (+15 more)

### Community 33 - "ComposeModal.tsx"
Cohesion: 0.15
Nodes (20): importInto(), handleAttachFiles(), ComposeModalProps, QUICK_EMOJIS, MailSignature, beforeCaret(), useSubstitutions(), ATTACHMENT_LIMIT (+12 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.09
Nodes (48): RFC-5322, useCleanSignature(), sameMessage(), useMailActions(), useSizeLimit(), account(), attachmentPreview(), call() (+40 more)

### Community 36 - "html.rs"
Cohesion: 0.12
Nodes (25): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images() (+17 more)

### Community 37 - "AddAccountModal.tsx"
Cohesion: 0.07
Nodes (37): AccountAssistant(), handleCancelOauth(), handleCreate(), handleOpenUrl(), handleReopenOauth(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps (+29 more)

### Community 38 - "invite.rs"
Cohesion: 0.14
Nodes (18): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, date(), event(), ICS (+10 more)

### Community 39 - "ComposeModal"
Cohesion: 0.06
Nodes (39): ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), payload(), storeDraft(), triggerSend(), laterOptions() (+31 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.07
Nodes (42): Check, check(), mail_diagnose(), mail_test_connection(), Endpoint, host_key(), test_imap(), tls_connector() (+34 more)

### Community 43 - "Delta"
Cohesion: 0.22
Nodes (17): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), rewrite() (+9 more)

### Community 44 - "react"
Cohesion: 0.15
Nodes (15): CATEGORY_HELP, ExtendedDialog, ExtendedDialogs(), typing(), Props, FavoritesBar(), BoxOption, plain() (+7 more)

### Community 45 - "desktop.rs"
Cohesion: 0.15
Nodes (18): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+10 more)

### Community 46 - "App.tsx"
Cohesion: 0.10
Nodes (30): organize(), NO_ICONS, PromptDialog(), DEFAULT_SETTINGS, DEMO_ACCOUNTS, DEMO_MESSAGES, DEMO_SIGNATURES, loadDemoFile() (+22 more)

### Community 47 - "AccountRef"
Cohesion: 0.31
Nodes (11): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+3 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.08
Nodes (40): Architettura SOLID, MailAccount, ComposeFormatBar(), ComposeFormatBarProps, MacSelect(), MacSelectOption, MacSelectProps, MenuDialog (+32 more)

### Community 49 - "AppIcon"
Cohesion: 0.11
Nodes (20): AppIcon(), CustomIcons, AttachmentArea(), entries(), canPreview(), copyPicture(), Icon(), isImage() (+12 more)

### Community 50 - "MenuDialogs.tsx"
Cohesion: 0.09
Nodes (34): ActivityDialog(), describe(), Check, ConnectionDialog(), DocDialog(), DocDialogProps, MenuDialogs(), MenuDialogsProps (+26 more)

### Community 51 - "lib.rs"
Cohesion: 0.11
Nodes (24): Content, dispatch_outbox(), mail_content(), mail_forget_password(), mail_load(), mail_outbox(), mail_outbox_cancel(), mail_outbox_retry() (+16 more)

### Community 53 - "attachment_parts"
Cohesion: 0.21
Nodes (12): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), attachment_parts(), can_open(), hand_over(), is_invisible(), mail_attachment() (+4 more)

### Community 54 - "react"
Cohesion: 0.17
Nodes (16): react, Props, Prompt, Params, Place, same(), useHistory(), UseMailActionsParams (+8 more)

### Community 55 - "useMenuCommands"
Cohesion: 0.12
Nodes (22): compose(), exec(), useMenuCommands(), goTo(), stepBox(), stepUnread(), capitalize(), Direction (+14 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "types.ts"
Cohesion: 0.12
Nodes (22): BUILTINS, IconSetSettingProps, preview(), PREVIEW_BOXES, SidebarProps, IconPack, LUCIDE_MAP, SidebarIcon() (+14 more)

### Community 58 - "packageLoader.ts"
Cohesion: 0.15
Nodes (15): AppIconProps, APP_ICON_IDS, APP_ICONS, AppIconDef, AppIconId, FontPackManifest, IconMap, IconPackManifest (+7 more)

### Community 59 - "extras.rs"
Cohesion: 0.30
Nodes (9): contacts_fetch(), invite_reply(), open_protected(), Opened, pgp_open(), deliver(), keeps_sent_copy(), mail_send() (+1 more)

### Community 60 - "MenuBar.tsx"
Cohesion: 0.12
Nodes (27): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode (+19 more)

### Community 61 - "storage.ts"
Cohesion: 0.26
Nodes (14): usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile(), emptyProfile() (+6 more)

### Community 62 - "message_ops.rs"
Cohesion: 0.48
Nodes (3): mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 63 - "pgp.rs"
Cohesion: 0.15
Nodes (19): pgp_round_trip(), armored(), choose_key(), decrypt(), encrypted_block(), find(), gpg(), intact() (+11 more)

### Community 64 - "MessageWindow.tsx"
Cohesion: 0.15
Nodes (14): @fontsource-variable/inter@^5.0.0, react-dom@^18.3.1, @fontsource-variable/inter, react-dom, App(), MessageWindow(), link(), OpenedWindow (+6 more)

### Community 65 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 66 - "EmailMessage"
Cohesion: 0.13
Nodes (26): AttachmentPreviews, ContentSchemeButton(), Props, FLAG_COLORS, HtmlBody(), errorText(), InviteCard(), answer() (+18 more)

### Community 67 - "sync_folder"
Cohesion: 0.64
Nodes (7): Delta, Folder, rebuild(), refresh_destination(), refresh_folders(), sync_all(), sync_folder()

### Community 68 - "@tauri-apps/api"
Cohesion: 0.09
Nodes (32): @tauri-apps/api, GeneralTab(), GeneralTabProps, UpdatesTab(), UpdatesTabProps, APP_VERSION, UpdateActions(), UpdateCard() (+24 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.10
Nodes (36): BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize(), sample(), IconSetSetting() (+28 more)

### Community 71 - "HtmlBody.tsx"
Cohesion: 0.19
Nodes (13): darken(), flip(), wire(), light(), page(), parse(), policy(), Rgb (+5 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "rules.ts"
Cohesion: 0.12
Nodes (22): ConditionsEditor(), SearchToken, AddressList(), JunkTab(), Props, RulesTab(), add(), save() (+14 more)

### Community 74 - "compose"
Cohesion: 0.22
Nodes (9): angled(), build_message(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment, OutgoingMail, send_mail() (+1 more)

### Community 75 - "store.rs"
Cohesion: 0.17
Nodes (5): bytes(), CACHE_VERSION, CANARY, Location, SEALED_COLUMNS

### Community 76 - "useMailSync.ts"
Cohesion: 0.35
Nodes (10): applyDelta(), connectionKey(), errorText(), INTERVALS_MS, localFields(), useMailSync(), listenMail(), loadMail() (+2 more)

### Community 77 - "contents"
Cohesion: 0.22
Nodes (9): permissions, needs, uses, with, cleanup, contents, release_id, tag (+1 more)

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): jobs, plan, publish, matrix, outputs, runs-on, needs, permissions (+1 more)

### Community 79 - "FindBar.tsx"
Cohesion: 0.36
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 81 - "smtp_transport"
Cohesion: 0.29
Nodes (6): live_smtp_roundtrip(), redirect(), resent(), smtp_transport(), test_smtp(), address()

### Community 82 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, jszip@^3.10.2, lucide-react@^1.91.0, react@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0, jszip, lucide-react (+1 more)

### Community 83 - "0.0.10b"
Cohesion: 0.29
Nodes (7): 0.0.10b, Aspetto, Correzioni, Lettura, Menu, Posta, Scrittura

### Community 84 - "0.0.12b"
Cohesion: 0.40
Nodes (5): 0.0.12b, Aspetto, Impostazioni, Lettura, Linux

### Community 85 - "0.0.20b"
Cohesion: 0.40
Nodes (5): 0.0.20b, Area di notifica, Barra laterale, Finestre e allegati, Menu del clic destro

### Community 86 - "pdf.ts"
Cohesion: 0.28
Nodes (7): pdfjs-dist@^6.5.438, pdfjs-dist, asset(), PDF_MAX_PAGES, PDF_MAX_PREVIEWS, pdfjs(), renderPdf()

### Community 87 - "MessageList.tsx"
Cohesion: 0.15
Nodes (17): ListDetails, MessageList(), MessageListProps, MessageViewer(), Onboarding(), Sidebar(), renderSection(), toggleSection() (+9 more)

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

### Community 95 - "replyWithAttachments"
Cohesion: 1.00
Nodes (3): replyWithAttachments(), load(), withFiles()

### Community 96 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, start, tauri

### Community 97 - "threadKeys"
Cohesion: 0.67
Nodes (3): threadKeys(), node(), own()

### Community 98 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 99 - "0.0.13b"
Cohesion: 0.67
Nodes (3): 0.0.13b, Aggiornamenti, Pacchetti personalizzati

### Community 100 - "0.0.21b"
Cohesion: 0.67
Nodes (3): 0.0.21b, Messaggi e interfaccia, Ricezione e sincronizzazione

### Community 101 - "0.0.8b"
Cohesion: 0.67
Nodes (3): 0.0.8b, Novità, Sicurezza

### Community 105 - "0.0.26b"
Cohesion: 0.67
Nodes (3): 0.0.26b, Correzioni, Finestra

## Knowledge Gaps
- **9 isolated node(s):** `TAG`, `mail-linux`, `Never`, `WhenRemovedFromInbox`, `Create` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 548 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `useExtendedCommands`, `ComposeModal.tsx`, `mailBackend.ts`, `AddAccountModal.tsx`, `ComposeModal`, `react`, `App.tsx`, `SettingsModal.tsx`, `AppIcon`, `MenuDialogs.tsx`, `types.ts`, `MenuBar.tsx`, `storage.ts`, `MessageWindow.tsx`, `useDesktop.ts`, `EmailMessage`, `@tauri-apps/api`, `FontSetting.tsx`, `HtmlBody.tsx`, `rules.ts`, `useMailSync.ts`, `FindBar.tsx`, `dependencies`, `MessageList.tsx`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `TAG`, `mail-linux`, `Never` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `parse_message` be split into smaller, more focused modules?**
  _Cohesion score 0.13852813852813853 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `useExtendedCommands`, `ComposeModal.tsx`, `mailBackend.ts`, `AddAccountModal.tsx`, `ComposeModal`, `react`, `App.tsx`, `SettingsModal.tsx`, `AppIcon`, `MenuDialogs.tsx`, `useMenuCommands`, `types.ts`, `MenuBar.tsx`, `storage.ts`, `MessageWindow.tsx`, `useDesktop.ts`, `EmailMessage`, `@tauri-apps/api`, `FontSetting.tsx`, `rules.ts`, `useMailSync.ts`, `MessageList.tsx`, `threadKeys`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `sync.rs`, `oauth.rs`, `smtp_limit.rs`, `Delta`, `desktop.rs`, `lib.rs`, `sync_folder`, `store.rs`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._