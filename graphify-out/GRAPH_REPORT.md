# Graph Report - open-mail-app  (2026-12-20)

## Corpus Check
- 203 files · ~153,282 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2057 nodes · 5277 edges · 111 communities (100 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `377d65c4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- backendAvailable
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
- http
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
- Regole per le IA che lavorano su Open Mail App
- useExtendedCommands
- attachments.ts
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
- addressKey
- react
- SignatureEditor.tsx
- MenuDialogs.tsx
- lib.rs
- mcp.rs
- attachment_parts
- useExtendedCommands.ts
- useMenuCommands
- tauri.macos.conf.json
- types.ts
- McpTab.tsx
- link.rs
- MenuBar.tsx
- storage.ts
- Endpoint
- pgp.rs
- MessageWindow.tsx
- useDesktop.ts
- ThreadMessage.tsx
- sync_folder
- @tauri-apps/api
- linux.rs
- FontSetting.tsx
- desktop_extras.rs
- message.json
- rules.ts
- dates.ts
- useMenuBar.ts
- Open Mail App
- contents
- jobs
- FindBar.tsx
- install.sh
- help.ts
- dependencies
- 0.0.10b
- 0.0.12b
- 0.0.20b
- AccountEditForm.tsx
- useBodyImage.ts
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
- substitutions.ts
- MessageHeader.tsx
- 0.0.26b
- recipients.ts
- SignaturesTab
- useSafePaste
- renderMarkdownToHtml
- ExtendedDialogs

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 113 edges
2. `react` - 89 edges
3. `Store` - 85 edges
4. `EmailMessage` - 55 edges
5. `AppIcon()` - 55 edges
6. `backendAvailable()` - 52 edges
7. `MailSettings` - 51 edges
8. `call()` - 47 edges
9. `MailState` - 45 edges
10. `MailAccount` - 43 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `MacSelect()`  [INFERRED]
  README.md → src/components/MacSelect.tsx
- `Architettura SOLID` --references--> `WindowControls()`  [INFERRED]
  README.md → src/components/WindowControls.tsx

## Import Cycles
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/invite.rs -> src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/invite.rs`

## Communities (111 total, 11 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.18
Nodes (14): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, @vitejs/plugin-react@^4.3.4, name (+6 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "backendAvailable"
Cohesion: 0.13
Nodes (24): @tauri-apps/api, removeAccount(), resetAllData(), handleCreate(), isArubaFreeAddress(), useAutostart(), set(), Choice (+16 more)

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
Nodes (15): RemoteMessage, inbox(), an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job() (+7 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.04
Nodes (47): Content, mail_queue(), addr_list(), angled(), attachment_kind(), ATTACHMENT_LIMIT, attachment_part(), build_message() (+39 more)

### Community 11 - "CHANGELOG.md"
Cohesion: 0.12
Nodes (15): 0.0.17b, 0.0.19b, 0.0.22b, 0.0.23b, 0.0.24b, 0.0.25b, 0.0.27b, Account (+7 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "http"
Cohesion: 0.20
Nodes (16): answer(), endpoint(), event_answer(), http(), http_keeps_the_session_and_reads_event_streams(), initialize(), initialized(), is_local() (+8 more)

### Community 20 - "sync.rs"
Cohesion: 0.17
Nodes (34): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+26 more)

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
Cohesion: 0.15
Nodes (16): check_signed(), contacts_fetch(), invite_reply(), open_protected(), Opened, pgp_open(), mail_store_password(), SendResult (+8 more)

### Community 26 - "updater.rs"
Cohesion: 0.07
Nodes (48): appimage_entries_are_removed(), command(), open(), outside(), an_older_version_is_refused(), another_appimage_is_left_alone(), appimage_is_replaced_in_place(), Asset (+40 more)

### Community 27 - "checksums"
Cohesion: 0.29
Nodes (7): if, needs, permissions, runs-on, checksums, attestations, id-token

### Community 29 - "oauth.rs"
Cohesion: 0.05
Nodes (37): KEY_ENTRY, MAGIC, Vault, oauth_cancel(), oauth_login(), oauth_reopen(), store_password(), access_token() (+29 more)

### Community 30 - "MailApp"
Cohesion: 0.07
Nodes (49): errorText(), handleWindowControl(), MailApp(), announce(), composeFrom(), confirmEmpty(), deleteFolder(), deleteRow() (+41 more)

### Community 31 - "Regole per le IA che lavorano su Open Mail App"
Cohesion: 0.20
Nodes (8): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura

### Community 32 - "useExtendedCommands"
Cohesion: 0.09
Nodes (20): emit(), errorText(), useExtendedCommands(), find(), openInWindow(), priority(), readAloud(), redirect() (+12 more)

### Community 33 - "attachments.ts"
Cohesion: 0.28
Nodes (11): ATTACHMENT_LIMIT, attachmentType(), decodedSize(), formatBytes(), fromFile(), fromRemote(), readBase64(), estimateMessageBytes() (+3 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.08
Nodes (55): RFC-5322, handleAttachment(), handleSend(), importInto(), handleCancelOauth(), handleReopenOauth(), runDiagnosis(), sameMessage() (+47 more)

### Community 36 - "html.rs"
Cohesion: 0.12
Nodes (25): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images() (+17 more)

### Community 37 - "AddAccountModal.tsx"
Cohesion: 0.08
Nodes (31): AccountAssistant(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, POP_SERVERS, RemoveAfter, AppPasswordGuide() (+23 more)

### Community 38 - "invite.rs"
Cohesion: 0.16
Nodes (18): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, date(), event(), ICS (+10 more)

### Community 39 - "ComposeModal"
Cohesion: 0.13
Nodes (11): ComposeModal(), bodyHtml(), bodyText(), handleAttachFiles(), handleToolbarMouseDown(), payload(), storeDraft(), triggerSend() (+3 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.08
Nodes (29): host_key(), tls_connector(), MAX_MESSAGE, Session, TIMEOUT, bad_replies_are_refused(), CACHE, cache_key() (+21 more)

### Community 43 - "Delta"
Cohesion: 0.17
Nodes (23): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), rewrite() (+15 more)

### Community 44 - "react"
Cohesion: 0.21
Nodes (8): CATEGORY_HELP, ExtendedDialog, plain(), QuickOpenDialog(), SourceDialog(), Toggle, TogglesDialog(), TOOLBAR_GROUPS

### Community 45 - "desktop.rs"
Cohesion: 0.13
Nodes (17): is_from_line(), Launch, launched(), mail_export(), mail_import(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened() (+9 more)

### Community 46 - "App.tsx"
Cohesion: 0.11
Nodes (23): handleLink(), NO_ICONS, DEMO_ACCOUNTS, DEMO_MESSAGES, DEMO_SIGNATURES, loadDemoFile(), fills(), inTauri() (+15 more)

### Community 47 - "addressKey"
Cohesion: 0.20
Nodes (15): addContact(), remind(), toggleAddress(), CATEGORIES, categoryOf(), isUrgent(), Priority, withPriority() (+7 more)

### Community 48 - "react"
Cohesion: 0.10
Nodes (29): react, REMOVE_AFTER, AppIcon(), AppIconProps, CustomIcons, ComposeFormatBar(), ComposeFormatBarProps, ComposeModalProps (+21 more)

### Community 49 - "SignatureEditor.tsx"
Cohesion: 0.20
Nodes (15): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+7 more)

### Community 50 - "MenuDialogs.tsx"
Cohesion: 0.22
Nodes (12): ActivityDialog(), describe(), Check, ConnectionDialog(), DocDialog(), MenuDialog, MenuDialogs(), MenuDialogsProps (+4 more)

### Community 51 - "lib.rs"
Cohesion: 0.10
Nodes (37): mail_source(), AccountRef, add_message(), attachment_parts(), deliver(), dispatch_outbox(), keeps_sent_copy(), mail_attachment() (+29 more)

### Community 52 - "mcp.rs"
Cohesion: 0.18
Nodes (11): a_server_error_is_not_a_success(), command_line(), commands_are_shown_whole(), MAX_RESPONSE, mcp_stdio_tools(), PROTOCOL, quoted_arguments_stay_together(), split_args() (+3 more)

### Community 53 - "attachment_parts"
Cohesion: 0.25
Nodes (9): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), can_open(), hand_over(), is_invisible(), safe_name(), choose_and_write() (+1 more)

### Community 54 - "useExtendedCommands.ts"
Cohesion: 0.10
Nodes (27): MailAccount, OpenedWindow, Prompt, AccountsTabProps, TabProps, GeneralTabProps, SignaturesTabProps, MailSettings (+19 more)

### Community 55 - "useMenuCommands"
Cohesion: 0.12
Nodes (26): FLAG_COLORS, MENUS, compose(), exec(), useMenuCommands(), goTo(), stepBox(), stepUnread() (+18 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "types.ts"
Cohesion: 0.12
Nodes (30): Architettura SOLID, AttachmentPreviews, ContextMenuEntry, Props, MessageServices, MessageViewerProps, BoxOption, SearchBarProps (+22 more)

### Community 58 - "McpTab.tsx"
Cohesion: 0.22
Nodes (11): McpTab(), addServer(), patchServer(), removeServer(), runTest(), updateServers(), McpTabProps, McpServerConfig (+3 more)

### Community 59 - "link.rs"
Cohesion: 0.24
Nodes (6): ask(), allowed(), is_plain_http(), only_plain_http_asks_for_confirmation(), only_web_addresses_are_allowed(), open_link()

### Community 60 - "MenuBar.tsx"
Cohesion: 0.23
Nodes (14): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode (+6 more)

### Community 61 - "storage.ts"
Cohesion: 0.22
Nodes (15): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+7 more)

### Community 62 - "Endpoint"
Cohesion: 0.15
Nodes (16): Check, check(), mail_diagnose(), emit(), mail_test_connection(), Endpoint, live_smtp_roundtrip(), redirect() (+8 more)

### Community 63 - "pgp.rs"
Cohesion: 0.14
Nodes (21): pgp_round_trip(), address(), an_unverified_key_is_used_only_when_it_is_the_only_one(), armored(), choose_key(), decrypt(), encrypted_block(), find() (+13 more)

### Community 64 - "MessageWindow.tsx"
Cohesion: 0.18
Nodes (9): react-dom@^18.3.1, react-dom, App(), MessageWindow(), link(), Window, active(), initVibrancy() (+1 more)

### Community 65 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 66 - "ThreadMessage.tsx"
Cohesion: 0.07
Nodes (41): AttachmentArea(), entries(), events(), canPreview(), copyPicture(), Icon(), isImage(), Preview() (+33 more)

### Community 67 - "sync_folder"
Cohesion: 0.41
Nodes (11): Delta, Folder, folder_op(), leaf_name(), list_folders(), rebuild(), refresh_destination(), refresh_folders() (+3 more)

### Community 68 - "@tauri-apps/api"
Cohesion: 0.14
Nodes (20): handleOpenUrl(), UpdatesTab(), UpdatesTabProps, APP_VERSION, UpdateActions(), UpdateCard(), Options, UpdatePhase (+12 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.07
Nodes (53): BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize(), sample(), BUILTINS (+45 more)

### Community 71 - "desktop_extras.rs"
Cohesion: 0.23
Nodes (4): enable_spell_checking(), open_message_window(), speak(), stop_speaking()

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "rules.ts"
Cohesion: 0.09
Nodes (27): ConditionsEditor(), ContactsSettings(), AddressList(), JunkTab(), Props, RulesTab(), add(), save() (+19 more)

### Community 74 - "dates.ts"
Cohesion: 0.45
Nodes (10): RelatedDialog(), daysBetween(), fullDate(), headerDate(), isToday(), listDateTime(), listLabel(), parse() (+2 more)

### Community 75 - "useMenuBar.ts"
Cohesion: 0.27
Nodes (10): inTauri(), MenuBarMode, MenuView, PREDEFINED, resized(), setStrip(), useHoverMenu(), useNativeMenu() (+2 more)

### Community 76 - "Open Mail App"
Cohesion: 0.20
Nodes (10): Avvio in sviluppo, Build produzione, Funzionalità principali, Installazione dal tar.gz, Limiti noti, Open Mail App, Pattern GoF & Struttura Modulare, Rami e release (+2 more)

### Community 77 - "contents"
Cohesion: 0.22
Nodes (9): permissions, needs, uses, with, cleanup, contents, release_id, tag (+1 more)

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): jobs, plan, publish, matrix, outputs, runs-on, needs, permissions (+1 more)

### Community 79 - "FindBar.tsx"
Cohesion: 0.20
Nodes (9): FindBar(), FindCommand, selection(), MessageViewer(), SearchBar(), findRanges(), Highlighting, paint() (+1 more)

### Community 81 - "help.ts"
Cohesion: 0.29
Nodes (7): DocDialogProps, HELP_TOPICS, TOPICS, Block, plain(), Section, sections()

### Community 82 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, pdfjs-dist@^6.5.438, react@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0 (+5 more)

### Community 83 - "0.0.10b"
Cohesion: 0.29
Nodes (7): 0.0.10b, Aspetto, Correzioni, Lettura, Menu, Posta, Scrittura

### Community 84 - "0.0.12b"
Cohesion: 0.40
Nodes (5): 0.0.12b, Aspetto, Impostazioni, Lettura, Linux

### Community 85 - "0.0.20b"
Cohesion: 0.40
Nodes (5): 0.0.20b, Area di notifica, Barra laterale, Finestre e allegati, Menu del clic destro

### Community 86 - "AccountEditForm.tsx"
Cohesion: 0.29
Nodes (6): AccountEditForm(), submit(), AccountEditFormProps, update(), fetchContacts(), storePassword()

### Community 87 - "useBodyImage.ts"
Cohesion: 0.43
Nodes (5): isImageFile(), MAX_BODY_IMAGE_BYTES, naturalWidth(), useBodyImage(), readImageAsDataUrl()

### Community 88 - "vite.config.ts"
Cohesion: 0.25
Nodes (3): vite@^6.0.1, vite, pdfAssets()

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

### Community 103 - "substitutions.ts"
Cohesion: 0.43
Nodes (5): beforeCaret(), useSubstitutions(), REPLACEMENTS, substitute(), Substitution

### Community 104 - "MessageHeader.tsx"
Cohesion: 0.33
Nodes (5): Pacchetto Font (`.zip` o file singolo), Pacchetto Icone (`.zip`), Regole per i Pacchetti Personalizzati (`.zip`), Props, headerFields()

### Community 105 - "0.0.26b"
Cohesion: 0.67
Nodes (3): 0.0.26b, Correzioni, Finestra

### Community 106 - "recipients.ts"
Cohesion: 0.53
Nodes (4): PreviousRecipientsDialogProps, parse(), previousRecipients(), Recipient

### Community 107 - "SignaturesTab"
Cohesion: 0.53
Nodes (6): SignaturesTab(), addSignature(), removeSignature(), update(), updateSig(), signatureToText()

### Community 108 - "useSafePaste"
Cohesion: 0.60
Nodes (5): useSafePaste(), imageIn(), insert(), onDrop(), onPaste()

### Community 109 - "renderMarkdownToHtml"
Cohesion: 0.60
Nodes (4): escapeHtml(), renderMarkdownToHtml(), formatInline(), formatText()

## Knowledge Gaps
- **9 isolated node(s):** `TAG`, `mail-linux`, `Windows`, `RFC-5322`, `Never` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 548 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `backendAvailable`, `mailBackend.ts`, `AddAccountModal.tsx`, `react`, `App.tsx`, `SignatureEditor.tsx`, `MenuDialogs.tsx`, `useExtendedCommands.ts`, `useMenuCommands`, `types.ts`, `McpTab.tsx`, `MenuBar.tsx`, `storage.ts`, `MessageWindow.tsx`, `useDesktop.ts`, `ThreadMessage.tsx`, `@tauri-apps/api`, `FontSetting.tsx`, `rules.ts`, `dates.ts`, `useMenuBar.ts`, `FindBar.tsx`, `help.ts`, `dependencies`, `AccountEditForm.tsx`, `useBodyImage.ts`, `substitutions.ts`, `MessageHeader.tsx`, `recipients.ts`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `TAG`, `mail-linux`, `Windows` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `backendAvailable` be split into smaller, more focused modules?**
  _Cohesion score 0.1330049261083744 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `sync.rs`, `oauth.rs`, `smtp_limit.rs`, `Delta`, `desktop.rs`, `lib.rs`, `sync_folder`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `backendAvailable`, `useExtendedCommands`, `mailBackend.ts`, `AddAccountModal.tsx`, `ComposeModal`, `App.tsx`, `addressKey`, `react`, `MenuDialogs.tsx`, `useExtendedCommands.ts`, `useMenuCommands`, `types.ts`, `MenuBar.tsx`, `storage.ts`, `MessageWindow.tsx`, `useDesktop.ts`, `ThreadMessage.tsx`, `@tauri-apps/api`, `FontSetting.tsx`, `rules.ts`, `useMenuBar.ts`, `FindBar.tsx`, `threadKeys`, `recipients.ts`, `ExtendedDialogs`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._