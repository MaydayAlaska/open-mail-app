# Graph Report - mail-linux  (2026-12-15)

## Corpus Check
- 183 files · ~133,985 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 1705 nodes · 4477 edges · 87 communities (69 shown, 18 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 86 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d362a3c6`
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
- Open Mail App
- crypt.rs
- useMenuCommands
- release-cleanup.yml
- mailBackend.ts
- html.rs
- AddAccountModal.tsx
- invite.rs
- ComposeModal.tsx
- pop3.rs
- local.rs
- react
- desktop.rs
- useExtendedCommands.ts
- AccountRef
- SettingsModal.tsx
- compose
- MenuDialogs.tsx
- lib.rs
- XOauth2
- attachment_parts
- EmailMessage
- @tauri-apps/api
- tauri.macos.conf.json
- types.ts
- AttachmentArea.tsx
- extras.rs
- MenuBar.tsx
- storage.ts
- MailState
- publish-release.sh
- env
- useDesktop.ts
- HtmlBody.tsx
- IconSetSetting.tsx
- useUpdater.ts
- linux.rs
- FontSetting.tsx
- useMailSync.ts
- message.json
- spam.ts
- FindBar.tsx
- utf7.rs
- sortRows.ts
- contents
- jobs
- install.sh
- MailAccount

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 92 edges
2. `Store` - 85 edges
3. `react` - 80 edges
4. `MailSettings` - 51 edges
5. `EmailMessage` - 51 edges
6. `MailState` - 45 edges
7. `MailboxId` - 44 edges
8. `call()` - 43 edges
9. `Delta` - 42 edges
10. `MailAccount` - 40 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts

## Import Cycles
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`

## Communities (87 total, 18 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (42): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0 (+34 more)

### Community 1 - "build-tauri"
Cohesion: 0.25
Nodes (7): env, TAG, name, on, push, permissions, tags

### Community 2 - "parse_message"
Cohesion: 0.15
Nodes (18): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+10 more)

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
Cohesion: 0.10
Nodes (23): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write(), ARG (+15 more)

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
Nodes (16): ATTACHMENT_LIMIT, attachment_part(), classifies_folders_by_name(), classify_mailbox(), INLINE_LIMIT, KEYRING_SERVICE, live_smtp_roundtrip(), text_header! (+8 more)

### Community 11 - "Novità"
Cohesion: 0.05
Nodes (42): 0.0.10b, 0.0.11b, 0.0.12b, 0.0.13b, 0.0.14b, 0.0.15b, 0.0.16b, 0.0.17b (+34 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "mcp.rs"
Cohesion: 0.05
Nodes (53): enable_spell_checking(), open_message_window(), speak(), stop_speaking(), pgp_round_trip(), a_server_error_is_not_a_success(), answer(), command_line() (+45 more)

### Community 20 - "sync.rs"
Cohesion: 0.15
Nodes (43): ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds, delete() (+35 more)

### Community 21 - "fake_imap.py"
Cohesion: 0.15
Nodes (7): accept(), args(), Box, serve(), uids(), accept(), serve()

### Community 22 - "env"
Cohesion: 0.33
Nodes (11): steps, steps, steps, steps, steps, id, if, name (+3 more)

### Community 23 - "tag"
Cohesion: 0.20
Nodes (10): prova, tag, workflow_dispatch, default, description, type, default, description (+2 more)

### Community 24 - "build-tauri"
Cohesion: 0.25
Nodes (8): if, needs, runs-on, strategy, build-tauri, include, fail-fast, matrix

### Community 25 - ".parse"
Cohesion: 0.17
Nodes (12): check_signed(), a_password_only_goes_to_its_servers(), entry(), find_password(), forget_password(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted(), password_for() (+4 more)

### Community 26 - "updater.rs"
Cohesion: 0.08
Nodes (42): appimage_entries_are_removed(), command(), open(), outside(), another_appimage_is_left_alone(), appimage_is_replaced_in_place(), Asset, binary_is_replaced_from_the_archive() (+34 more)

### Community 27 - "checksums"
Cohesion: 0.29
Nodes (7): if, needs, permissions, runs-on, checksums, attestations, id-token

### Community 29 - "oauth.rs"
Cohesion: 0.15
Nodes (22): oauth_login(), host_key(), seal_password(), store_password(), access_token(), allowed(), CACHE, callback() (+14 more)

### Community 30 - "App.tsx"
Cohesion: 0.08
Nodes (45): App(), errorText(), handleWindowControl(), MailApp(), AddAccountModal(), FavoritesBar(), MessageViewer(), Onboarding() (+37 more)

### Community 31 - "Open Mail App"
Cohesion: 0.09
Nodes (20): Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura, Avvio in sviluppo (+12 more)

### Community 32 - "crypt.rs"
Cohesion: 0.12
Nodes (3): KEY_ENTRY, MAGIC, Vault

### Community 33 - "useMenuCommands"
Cohesion: 0.22
Nodes (18): compose(), exec(), useMenuCommands(), capitalize(), Direction, editorOf(), exec(), lowerCase() (+10 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.15
Nodes (31): RFC-5322, sameMessage(), useMailActions(), UseMailActionsParams, account(), attachmentPreview(), call(), deleteMail() (+23 more)

### Community 36 - "html.rs"
Cohesion: 0.21
Nodes (10): sanitize_html(), base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images() (+2 more)

### Community 37 - "AddAccountModal.tsx"
Cohesion: 0.10
Nodes (31): AccountAssistant(), AccountAssistantProps, AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), POP_SERVERS, PROVIDERS, REMOVE_AFTER (+23 more)

### Community 38 - "invite.rs"
Cohesion: 0.16
Nodes (19): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+11 more)

### Community 39 - "ComposeModal.tsx"
Cohesion: 0.08
Nodes (38): ComposeFormatBar(), ComposeModal(), laterOptions(), QUICK_EMOJIS, ListDetails, MessageList(), MessageListProps, exec() (+30 more)

### Community 40 - "pop3.rs"
Cohesion: 0.12
Nodes (12): imap_login(), tls_connector(), now_ms(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox (+4 more)

### Community 43 - "local.rs"
Cohesion: 0.22
Nodes (20): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+12 more)

### Community 44 - "react"
Cohesion: 0.22
Nodes (12): react, DocDialog(), CATEGORY_HELP, ExtendedDialog, ExtendedDialogs(), plain(), QuickOpenDialog(), RelatedDialog() (+4 more)

### Community 45 - "desktop.rs"
Cohesion: 0.13
Nodes (17): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+9 more)

### Community 46 - "useExtendedCommands.ts"
Cohesion: 0.16
Nodes (25): emit(), errorText(), useExtendedCommands(), Place, same(), useHistory(), useTabs(), CATEGORIES (+17 more)

### Community 47 - "AccountRef"
Cohesion: 0.48
Nodes (9): AccountRef, add_message(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync(), mail_transfer() (+1 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.11
Nodes (37): lucide-react, ComposeFormatBarProps, ConditionsEditor(), MacSelect(), MacSelectOption, MacSelectProps, ComposeTab(), FontsTab() (+29 more)

### Community 49 - "compose"
Cohesion: 0.21
Nodes (10): angled(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment, OutgoingMail (+2 more)

### Community 50 - "MenuDialogs.tsx"
Cohesion: 0.10
Nodes (32): ActivityDialog(), describe(), Check, ConnectionDialog(), DocDialogProps, MenuDialogs(), MenuDialogsProps, PreviousRecipientsDialog() (+24 more)

### Community 51 - "lib.rs"
Cohesion: 0.12
Nodes (21): attachment_parts(), Content, dispatch_outbox(), emit(), mail_attachment(), mail_content(), mail_load(), mail_outbox_cancel() (+13 more)

### Community 53 - "attachment_parts"
Cohesion: 0.23
Nodes (9): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), can_open(), hand_over(), is_invisible(), safe_name(), choose_and_write() (+1 more)

### Community 54 - "EmailMessage"
Cohesion: 0.24
Nodes (17): AttachmentPreviews, errorText(), InviteCard(), MessageServices, ProtectedBar(), MessageViewerProps, SearchBar(), SearchBarProps (+9 more)

### Community 55 - "@tauri-apps/api"
Cohesion: 0.35
Nodes (10): @tauri-apps/api, useAutostart(), Choice, useCloseBehavior(), autostartEnabled(), closeWindow(), hideToTray(), markTrayNewMail() (+2 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "types.ts"
Cohesion: 0.16
Nodes (22): Props, MenuDialog, BoxOption, PrefTab, SidebarProps, IconPack, LUCIDE_MAP, SidebarIcon() (+14 more)

### Community 58 - "AttachmentArea.tsx"
Cohesion: 0.18
Nodes (16): Architettura SOLID, AttachmentArea(), canPreview(), copyPicture(), Icon(), isImage(), Preview(), ContextMenu() (+8 more)

### Community 59 - "extras.rs"
Cohesion: 0.16
Nodes (17): Check, check(), invite_reply(), mail_diagnose(), open_protected(), Opened, pgp_open(), deliver() (+9 more)

### Community 60 - "MenuBar.tsx"
Cohesion: 0.16
Nodes (22): HelpSearchPanel(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode, MENUS (+14 more)

### Community 61 - "storage.ts"
Cohesion: 0.21
Nodes (16): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+8 more)

### Community 62 - "MailState"
Cohesion: 0.23
Nodes (5): mail_forget_password(), MailState, mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 64 - "env"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 65 - "useDesktop.ts"
Cohesion: 0.36
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 66 - "HtmlBody.tsx"
Cohesion: 0.33
Nodes (10): darken(), darkWanted(), flip(), HtmlBody(), light(), page(), parse(), policy() (+2 more)

### Community 67 - "IconSetSetting.tsx"
Cohesion: 0.38
Nodes (6): BUILTINS, IconSetSetting(), IconSetSettingProps, preview(), PREVIEW_BOXES, selectIconPackage()

### Community 68 - "useUpdater.ts"
Cohesion: 0.18
Nodes (19): UpdatesTab(), UpdatesTabProps, APP_VERSION, UpdateActions(), UpdateCard(), Options, UpdatePhase, Updater (+11 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_unread(), open(), pixmap(), remove(), show_icon(), create() (+4 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.10
Nodes (36): BUILTINS, FontPackageSample(), FontSetting(), FontSettingProps, fontSize(), sample(), BuiltinChoice, PackageList() (+28 more)

### Community 71 - "useMailSync.ts"
Cohesion: 0.35
Nodes (10): applyDelta(), connectionKey(), errorText(), INTERVALS_MS, localFields(), useMailSync(), listenMail(), loadMail() (+2 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 74 - "FindBar.tsx"
Cohesion: 0.42
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 75 - "utf7.rs"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 77 - "contents"
Cohesion: 0.22
Nodes (9): permissions, needs, permissions, uses, with, cleanup, contents, release_id (+1 more)

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): jobs, plan, publish, matrix, outputs, runs-on, needs, permissions (+1 more)

### Community 87 - "MailAccount"
Cohesion: 0.13
Nodes (17): MailAccount, Props, ComposeModalProps, OpenedWindow, OnboardingProps, OnboardingResult, Step, Prompt (+9 more)

## Knowledge Gaps
- **9 isolated node(s):** `Windows`, `mail-linux`, `RFC-5322`, `Never`, `WhenRemovedFromInbox` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 439 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `App.tsx`, `mailBackend.ts`, `AddAccountModal.tsx`, `ComposeModal.tsx`, `useExtendedCommands.ts`, `SettingsModal.tsx`, `MenuDialogs.tsx`, `EmailMessage`, `@tauri-apps/api`, `types.ts`, `AttachmentArea.tsx`, `MenuBar.tsx`, `storage.ts`, `useDesktop.ts`, `HtmlBody.tsx`, `IconSetSetting.tsx`, `useUpdater.ts`, `FontSetting.tsx`, `useMailSync.ts`, `FindBar.tsx`, `MailAccount`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `MailApp()` (e.g. with `handleWindowControl()` and `fromRemote()`) actually correct?**
  _`MailApp()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Windows`, `mail-linux`, `RFC-5322` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05279034690799397 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `crypt.rs`, `pop3.rs`, `local.rs`, `lib.rs`, `sync.rs`, `MailState`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `parse_message` be split into smaller, more focused modules?**
  _Cohesion score 0.14761904761904762 - nodes in this community are weakly interconnected._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._