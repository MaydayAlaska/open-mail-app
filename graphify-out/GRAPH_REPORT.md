# Graph Report - mail-linux  (2026-12-15)

## Corpus Check
- 177 files · ~130,518 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 1620 nodes · 4355 edges · 88 communities (77 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 82 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8aa1bb11`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- build-tauri
- parse_message
- csp
- create-release
- with
- invite.rs
- Store
- compilerOptions
- com.loris.OpenMailApp.yml
- mail.rs
- Novità
- default.json
- pnpm-workspace.yaml
- mcp.rs
- mail-linux
- sfIcons.ts
- sync.rs
- fake_imap.py
- env
- tag
- build-tauri
- .parse
- updater.rs
- checksums
- imap.sh
- oauth.rs
- App.tsx
- backendAvailable
- pgp.rs
- storage.ts
- release-cleanup.yml
- mailBackend.ts
- html.rs
- AddAccountModal.tsx
- EmailMessage
- ComposeModal.tsx
- pop3.rs
- local.rs
- react
- desktop.rs
- useExtendedCommands.ts
- rules.ts
- SettingsModal.tsx
- crypt.rs
- MenuDialogs.tsx
- lib.rs
- XOauth2
- useMenuCommands
- MessageList.tsx
- @tauri-apps/api
- tauri.macos.conf.json
- types.ts
- Regole per le IA che lavorano su Open Mail App
- Endpoint
- AttachmentArea.tsx
- storage.ts
- Open Mail App
- publish-release.sh
- help.ts
- useDesktop.ts
- sync_folder
- utf7.rs
- useUpdater.ts
- tray.rs
- FontSetting.tsx
- 0.0.12b
- message.json
- spam.ts
- startup.rs
- profile.rs
- 0.0.14b
- contents
- jobs
- 0.0.9b
- install.sh
- 0.0.11b
- 0.0.13b
- HtmlBody.tsx
- IconSetSetting.tsx
- super
- FindBar.tsx
- replyAttachments.ts

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 92 edges
2. `Store` - 85 edges
3. `react` - 78 edges
4. `MailSettings` - 51 edges
5. `EmailMessage` - 51 edges
6. `MailState` - 45 edges
7. `MailboxId` - 44 edges
8. `call()` - 43 edges
9. `Delta` - 42 edges
10. `MailAccount` - 38 edges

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
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`

## Communities (88 total, 11 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (36): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0 (+28 more)

### Community 1 - "build-tauri"
Cohesion: 0.25
Nodes (7): env, TAG, name, on, push, permissions, tags

### Community 2 - "parse_message"
Cohesion: 0.17
Nodes (15): addr_list(), attachment_kind(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type(), listed_parts() (+7 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (34): app, macOSPrivateApi, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl (+26 more)

### Community 4 - "create-release"
Cohesion: 0.29
Nodes (7): if, outputs, permissions, runs-on, create-release, release_id, version

### Community 5 - "with"
Cohesion: 0.12
Nodes (16): with, args, cache, key, name, node-version, path, persist-credentials (+8 more)

### Community 6 - "invite.rs"
Cohesion: 0.15
Nodes (19): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+11 more)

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
Nodes (23): angled(), ATTACHMENT_LIMIT, attachment_part(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), classifies_folders_by_name(), classify_mailbox() (+15 more)

### Community 11 - "Novità"
Cohesion: 0.17
Nodes (11): 0.0.10b, 0.0.8b, Aspetto, Correzioni, Lettura, Menu, Novità, Novità (+3 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "mcp.rs"
Cohesion: 0.09
Nodes (32): enable_spell_checking(), open_message_window(), speak(), stop_speaking(), a_server_error_is_not_a_success(), answer(), command_line(), commands_are_shown_whole() (+24 more)

### Community 20 - "sync.rs"
Cohesion: 0.17
Nodes (33): ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds, delete() (+25 more)

### Community 21 - "fake_imap.py"
Cohesion: 0.15
Nodes (7): accept(), args(), Box, serve(), uids(), accept(), serve()

### Community 22 - "env"
Cohesion: 0.15
Nodes (21): steps, steps, steps, ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM (+13 more)

### Community 23 - "tag"
Cohesion: 0.20
Nodes (10): prova, tag, workflow_dispatch, default, description, type, default, description (+2 more)

### Community 24 - "build-tauri"
Cohesion: 0.25
Nodes (8): if, needs, runs-on, strategy, build-tauri, include, fail-fast, matrix

### Community 25 - ".parse"
Cohesion: 0.24
Nodes (8): a_password_only_goes_to_its_servers(), calendar_text(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted(), password_for(), Sealed, signed_boundary(), signed_extra_parts()

### Community 26 - "updater.rs"
Cohesion: 0.13
Nodes (22): another_appimage_is_left_alone(), appimage_is_replaced_in_place(), Asset, digest_must_match(), download(), download_saves_only_the_expected_file(), DOWNLOADS, find_asset() (+14 more)

### Community 27 - "checksums"
Cohesion: 0.29
Nodes (7): if, needs, permissions, runs-on, checksums, attestations, id-token

### Community 29 - "oauth.rs"
Cohesion: 0.16
Nodes (21): mail_store_password(), host_key(), seal_password(), store_password(), access_token(), allowed(), CACHE, callback() (+13 more)

### Community 30 - "App.tsx"
Cohesion: 0.08
Nodes (51): App(), errorText(), handleWindowControl(), MailApp(), FavoritesBar(), MessageWindow(), PromptDialog(), SmartFolders() (+43 more)

### Community 31 - "backendAvailable"
Cohesion: 0.48
Nodes (5): ThemePreference, useTheme(), active(), initVibrancy(), syncWindowTheme()

### Community 32 - "pgp.rs"
Cohesion: 0.13
Nodes (22): check_signed(), pgp_round_trip(), address(), an_unverified_key_is_used_only_when_it_is_the_only_one(), armored(), choose_key(), decrypt(), encrypted_block() (+14 more)

### Community 33 - "storage.ts"
Cohesion: 0.17
Nodes (22): HelpSearchPanel(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode, MENUS (+14 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.13
Nodes (30): RFC-5322, sameMessage(), useMailActions(), applyDelta(), errorText(), INTERVALS_MS, localFields(), useMailSync() (+22 more)

### Community 36 - "html.rs"
Cohesion: 0.21
Nodes (10): sanitize_html(), base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images() (+2 more)

### Community 37 - "AddAccountModal.tsx"
Cohesion: 0.13
Nodes (18): AccountAssistant(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), POP_SERVERS, PROVIDERS (+10 more)

### Community 38 - "EmailMessage"
Cohesion: 0.23
Nodes (18): AttachmentPreviews, errorText(), InviteCard(), MessageServices, ProtectedBar(), MessageViewer(), MessageViewerProps, SearchBar() (+10 more)

### Community 39 - "ComposeModal.tsx"
Cohesion: 0.14
Nodes (23): ComposeFormatBar(), ComposeModal(), ComposeModalProps, laterOptions(), QUICK_EMOJIS, MailSignature, useSafePaste(), beforeCaret() (+15 more)

### Community 40 - "pop3.rs"
Cohesion: 0.13
Nodes (10): tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session, sync() (+2 more)

### Community 43 - "local.rs"
Cohesion: 0.21
Nodes (21): mail_import(), append(), delete(), folder(), folder_op(), get(), next_id(), prepare() (+13 more)

### Community 44 - "react"
Cohesion: 0.19
Nodes (14): react, DocDialog(), CATEGORY_HELP, ExtendedDialog, ExtendedDialogs(), Props, BoxOption, plain() (+6 more)

### Community 45 - "desktop.rs"
Cohesion: 0.15
Nodes (14): is_from_line(), Launch, launched(), mail_source(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened(), read_eml() (+6 more)

### Community 46 - "useExtendedCommands.ts"
Cohesion: 0.14
Nodes (28): emit(), errorText(), useExtendedCommands(), same(), useHistory(), useTabs(), CATEGORIES, Category (+20 more)

### Community 47 - "rules.ts"
Cohesion: 0.19
Nodes (14): ConditionsEditor(), SearchToken, inSmart(), UseMailFilterParams, addressKey(), Condition, ConditionField, Criteria (+6 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.12
Nodes (33): lucide-react, ComposeFormatBarProps, MacSelect(), MacSelectOption, MacSelectProps, Onboarding(), OnboardingProps, OnboardingResult (+25 more)

### Community 49 - "crypt.rs"
Cohesion: 0.12
Nodes (3): KEY_ENTRY, MAGIC, Vault

### Community 50 - "MenuDialogs.tsx"
Cohesion: 0.16
Nodes (19): ActivityDialog(), describe(), MailAccount, Check, ConnectionDialog(), MenuDialogs(), MenuDialogsProps, OpenedWindow (+11 more)

### Community 51 - "lib.rs"
Cohesion: 0.06
Nodes (64): demo_attachment(), FILES, mail_export(), Check, check(), invite_reply(), mail_diagnose(), oauth_login() (+56 more)

### Community 53 - "useMenuCommands"
Cohesion: 0.22
Nodes (18): compose(), exec(), useMenuCommands(), capitalize(), Direction, editorOf(), exec(), lowerCase() (+10 more)

### Community 54 - "MessageList.tsx"
Cohesion: 0.24
Nodes (14): ListDetails, MessageList(), MessageListProps, Sidebar(), WindowControls(), WindowControlsProps, daysBetween(), fullDate() (+6 more)

### Community 55 - "@tauri-apps/api"
Cohesion: 0.19
Nodes (16): @tauri-apps/api, Prompt, useAutostart(), Choice, Options, useCloseBehavior(), fills(), inTauri() (+8 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "types.ts"
Cohesion: 0.11
Nodes (27): Architettura SOLID, ContextMenuEntry, ContextMenuProps, FLAG_COLORS, MenuDialog, PrefTab, SidebarProps, IconPack (+19 more)

### Community 58 - "Regole per le IA che lavorano su Open Mail App"
Cohesion: 0.22
Nodes (7): Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura

### Community 59 - "Endpoint"
Cohesion: 0.27
Nodes (10): mail_test_connection(), Endpoint, imap_login(), live_smtp_roundtrip(), redirect(), resent(), send_mail(), smtp_transport() (+2 more)

### Community 60 - "AttachmentArea.tsx"
Cohesion: 0.23
Nodes (13): AttachmentArea(), canPreview(), copyPicture(), Icon(), isImage(), Preview(), Props, ContextMenu() (+5 more)

### Community 61 - "storage.ts"
Cohesion: 0.21
Nodes (16): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+8 more)

### Community 62 - "Open Mail App"
Cohesion: 0.15
Nodes (13): Avvio in sviluppo, Build produzione, Funzionalità principali, Installazione dal tar.gz, Limiti noti, Open Mail App, Pacchetto Font (`.zip` o file singolo), Pacchetto Icone (`.zip`) (+5 more)

### Community 64 - "help.ts"
Cohesion: 0.27
Nodes (8): DocDialogProps, HELP_TOPICS, releaseNotes(), TOPICS, Block, plain(), Section, sections()

### Community 65 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 66 - "sync_folder"
Cohesion: 0.36
Nodes (10): Folder, folder_op(), leaf_name(), list_folders(), rebuild(), refresh_destination(), refresh_folders(), sync_all() (+2 more)

### Community 67 - "utf7.rs"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 68 - "useUpdater.ts"
Cohesion: 0.18
Nodes (18): UpdatesTab(), UpdatesTabProps, APP_VERSION, UpdateActions(), UpdateCard(), Options, UpdatePhase, Updater (+10 more)

### Community 69 - "tray.rs"
Cohesion: 0.23
Nodes (9): create(), hide_to_tray(), host_available(), ID, PLAIN, quit_app(), show(), tray_new_mail() (+1 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.10
Nodes (36): BUILTINS, FontPackageSample(), FontSetting(), FontSettingProps, fontSize(), sample(), BuiltinChoice, PackageListProps (+28 more)

### Community 71 - "0.0.12b"
Cohesion: 0.40
Nodes (5): 0.0.12b, Aspetto, Impostazioni, Lettura, Linux

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 74 - "startup.rs"
Cohesion: 0.26
Nodes (8): ARG, ATTEMPTS, autostart_enabled(), autostart_set(), open_window(), PAUSE, supported(), wants_hidden()

### Community 75 - "profile.rs"
Cohesion: 0.35
Nodes (7): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write()

### Community 76 - "0.0.14b"
Cohesion: 0.40
Nodes (5): 0.0.14b, Aspetto, Finestra, Linux, Pacchetti personalizzati

### Community 77 - "contents"
Cohesion: 0.22
Nodes (9): permissions, needs, uses, with, cleanup, contents, release_id, tag (+1 more)

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): jobs, plan, publish, matrix, outputs, runs-on, needs, permissions (+1 more)

### Community 79 - "0.0.9b"
Cohesion: 0.50
Nodes (4): 0.0.9b, Demo, Distribuzione, Interfaccia

### Community 81 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 82 - "0.0.13b"
Cohesion: 0.67
Nodes (3): 0.0.13b, Aggiornamenti, Pacchetti personalizzati

### Community 83 - "HtmlBody.tsx"
Cohesion: 0.33
Nodes (10): darken(), darkWanted(), flip(), HtmlBody(), light(), page(), parse(), policy() (+2 more)

### Community 84 - "IconSetSetting.tsx"
Cohesion: 0.27
Nodes (9): GeneralTabProps, BUILTINS, IconSetSetting(), IconSetSettingProps, preview(), PREVIEW_BOXES, PackageList(), SidebarIcon() (+1 more)

### Community 85 - "super"
Cohesion: 0.27
Nodes (5): appimage_entries_are_removed(), command(), open(), outside(), replace_bundle()

### Community 86 - "FindBar.tsx"
Cohesion: 0.42
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 87 - "replyAttachments.ts"
Cohesion: 0.67
Nodes (3): Attachment, SendPayload, ReplyDraft

## Knowledge Gaps
- **9 isolated node(s):** `TAG`, `mail-linux`, `Never`, `WhenRemovedFromInbox`, `Create` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 406 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `App.tsx`, `backendAvailable`, `storage.ts`, `mailBackend.ts`, `AddAccountModal.tsx`, `EmailMessage`, `ComposeModal.tsx`, `useExtendedCommands.ts`, `rules.ts`, `SettingsModal.tsx`, `MenuDialogs.tsx`, `MessageList.tsx`, `@tauri-apps/api`, `types.ts`, `AttachmentArea.tsx`, `storage.ts`, `help.ts`, `useDesktop.ts`, `useUpdater.ts`, `FontSetting.tsx`, `HtmlBody.tsx`, `IconSetSetting.tsx`, `FindBar.tsx`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `MailApp()` (e.g. with `handleWindowControl()` and `fromRemote()`) actually correct?**
  _`MailApp()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TAG`, `mail-linux`, `Never` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05919661733615222 - nodes in this community are weakly interconnected._
- **Why does `Novità` connect `Novità` to `0.0.12b`, `0.0.14b`, `0.0.9b`, `0.0.11b`, `0.0.13b`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `sync_folder`, `pop3.rs`, `local.rs`, `crypt.rs`, `lib.rs`, `sync.rs`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._