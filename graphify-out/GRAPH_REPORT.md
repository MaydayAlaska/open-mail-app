# Graph Report - mail-linux  (2026-12-15)

## Corpus Check
- 179 files · ~131,474 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 1667 nodes · 4422 edges · 78 communities (66 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 84 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ed62e67b`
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
- MessageWindow.tsx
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
- categories.ts
- AccountRef
- SettingsModal.tsx
- crypt.rs
- MenuDialogs.tsx
- lib.rs
- XOauth2
- attachment_parts
- MessageList.tsx
- @tauri-apps/api
- tauri.macos.conf.json
- types.ts
- react
- extras.rs
- AttachmentArea.tsx
- storage.ts
- MailState
- publish-release.sh
- useMailSync.ts
- useDesktop.ts
- Vault
- useUpdater.ts
- linux.rs
- FontSetting.tsx
- message.json
- spam.ts
- contents
- jobs
- install.sh
- HtmlBody.tsx
- FindBar.tsx
- useExtendedCommands.ts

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
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx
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

## Communities (78 total, 12 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (35): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0 (+27 more)

### Community 1 - "build-tauri"
Cohesion: 0.25
Nodes (7): env, TAG, name, on, push, permissions, tags

### Community 2 - "parse_message"
Cohesion: 0.16
Nodes (17): addr_list(), attachment_kind(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type(), listed_parts() (+9 more)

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
Cohesion: 0.06
Nodes (42): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+34 more)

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
Nodes (24): angled(), ATTACHMENT_LIMIT, attachment_part(), build_message(), builds_outgoing_message_and_rejects_bad_input(), classifies_folders_by_name(), compose(), content() (+16 more)

### Community 11 - "Novità"
Cohesion: 0.05
Nodes (37): 0.0.10b, 0.0.11b, 0.0.12b, 0.0.13b, 0.0.14b, 0.0.15b, 0.0.16b, 0.0.8b (+29 more)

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
Cohesion: 0.14
Nodes (44): classify_mailbox(), imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT (+36 more)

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
Cohesion: 0.23
Nodes (9): check_signed(), a_password_only_goes_to_its_servers(), calendar_text(), internal_keyring_entries_are_never_sent(), password_for(), read_password(), Sealed, signed_boundary() (+1 more)

### Community 26 - "updater.rs"
Cohesion: 0.08
Nodes (32): appimage_entries_are_removed(), command(), open(), outside(), another_appimage_is_left_alone(), appimage_is_replaced_in_place(), Asset, binary_is_replaced_from_the_archive() (+24 more)

### Community 27 - "checksums"
Cohesion: 0.29
Nodes (7): if, needs, permissions, runs-on, checksums, attestations, id-token

### Community 29 - "oauth.rs"
Cohesion: 0.15
Nodes (23): oauth_login(), mail_store_password(), host_key(), seal_password(), store_password(), access_token(), allowed(), CACHE (+15 more)

### Community 30 - "App.tsx"
Cohesion: 0.08
Nodes (45): App(), errorText(), handleWindowControl(), MailApp(), AddAccountModal(), FavoritesBar(), MessageList(), MessageViewer() (+37 more)

### Community 31 - "MessageWindow.tsx"
Cohesion: 0.22
Nodes (11): MessageWindow(), OpenedWindow, ThreadMessage(), ThemePreference, useTheme(), Window, openAttachment(), openLink() (+3 more)

### Community 32 - "pgp.rs"
Cohesion: 0.13
Nodes (21): pgp_round_trip(), address(), an_unverified_key_is_used_only_when_it_is_the_only_one(), armored(), choose_key(), decrypt(), encrypted_block(), find() (+13 more)

### Community 33 - "storage.ts"
Cohesion: 0.10
Nodes (42): HelpSearchPanel(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, PrefTab, MenuNode (+34 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.12
Nodes (42): RFC-5322, useExtendedCommands(), sameMessage(), useMailActions(), account(), attachmentPreview(), call(), deleteMail() (+34 more)

### Community 36 - "html.rs"
Cohesion: 0.21
Nodes (10): sanitize_html(), base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images() (+2 more)

### Community 37 - "AddAccountModal.tsx"
Cohesion: 0.24
Nodes (9): AccountAssistant(), AccountAssistantProps, AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), POP_SERVERS, PROVIDERS, RemoveAfter (+1 more)

### Community 38 - "EmailMessage"
Cohesion: 0.32
Nodes (11): AttachmentPreviews, errorText(), InviteCard(), MessageServices, ProtectedBar(), MessageViewerProps, Props, OpenedMessage (+3 more)

### Community 39 - "ComposeModal.tsx"
Cohesion: 0.16
Nodes (21): ComposeFormatBar(), ComposeModal(), ComposeModalProps, laterOptions(), QUICK_EMOJIS, MailSignature, beforeCaret(), useSubstitutions() (+13 more)

### Community 40 - "pop3.rs"
Cohesion: 0.16
Nodes (4): tls_connector(), MAX_MESSAGE, Session, TIMEOUT

### Community 43 - "local.rs"
Cohesion: 0.15
Nodes (28): mail_import(), append(), delete(), folder(), folder_op(), get(), next_id(), prepare() (+20 more)

### Community 44 - "react"
Cohesion: 0.21
Nodes (11): CATEGORY_HELP, ExtendedDialog, ExtendedDialogs(), Props, BoxOption, plain(), QuickOpenDialog(), SourceDialog() (+3 more)

### Community 45 - "desktop.rs"
Cohesion: 0.17
Nodes (16): is_from_line(), Launch, launched(), mail_export(), mail_source(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened() (+8 more)

### Community 46 - "categories.ts"
Cohesion: 0.40
Nodes (9): CATEGORIES, Category, categoryOf(), isUrgent(), Priority, withPriority(), listView(), ListViewOptions (+1 more)

### Community 47 - "AccountRef"
Cohesion: 0.31
Nodes (11): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+3 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.08
Nodes (51): lucide-react, REMOVE_AFTER, ComposeFormatBarProps, ConditionsEditor(), MacSelect(), MacSelectOption, MacSelectProps, AccountsTab() (+43 more)

### Community 50 - "MenuDialogs.tsx"
Cohesion: 0.12
Nodes (24): ActivityDialog(), describe(), Check, ConnectionDialog(), DocDialog(), DocDialogProps, MenuDialog, MenuDialogs() (+16 more)

### Community 51 - "lib.rs"
Cohesion: 0.13
Nodes (18): Content, dispatch_outbox(), mail_content(), mail_load(), mail_outbox_cancel(), mail_outbox_retry(), mail_preview(), mail_store_warning() (+10 more)

### Community 53 - "attachment_parts"
Cohesion: 0.21
Nodes (11): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), attachment_parts(), can_open(), hand_over(), is_invisible(), mail_attachment() (+3 more)

### Community 54 - "MessageList.tsx"
Cohesion: 0.22
Nodes (15): ListDetails, MessageListProps, RelatedDialog(), SearchBar(), SearchBarProps, SearchToken, UseMailFilterParams, daysBetween() (+7 more)

### Community 55 - "@tauri-apps/api"
Cohesion: 0.18
Nodes (18): @tauri-apps/api, useAutostart(), Choice, Options, useCloseBehavior(), useOutbox(), useSafePaste(), autostartEnabled() (+10 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "types.ts"
Cohesion: 0.14
Nodes (19): preview(), Sidebar(), SidebarProps, IconPack, LUCIDE_MAP, SidebarIcon(), SidebarIconProps, TABLER_MAP (+11 more)

### Community 58 - "react"
Cohesion: 0.23
Nodes (10): react, Onboarding(), OnboardingProps, OnboardingResult, Step, WindowControls(), WindowControlsProps, fills() (+2 more)

### Community 59 - "extras.rs"
Cohesion: 0.15
Nodes (20): Check, check(), invite_reply(), mail_diagnose(), open_protected(), Opened, pgp_open(), deliver() (+12 more)

### Community 60 - "AttachmentArea.tsx"
Cohesion: 0.07
Nodes (36): Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura, Avvio in sviluppo (+28 more)

### Community 61 - "storage.ts"
Cohesion: 0.22
Nodes (15): DEFAULT_SETTINGS, hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile(), emptyProfile() (+7 more)

### Community 62 - "MailState"
Cohesion: 0.23
Nodes (4): mail_forget_password(), MailState, mail_rebuild(), mail_redirect()

### Community 64 - "useMailSync.ts"
Cohesion: 0.38
Nodes (9): applyDelta(), errorText(), INTERVALS_MS, localFields(), useMailSync(), listenMail(), loadMail(), syncMail() (+1 more)

### Community 65 - "useDesktop.ts"
Cohesion: 0.36
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 67 - "Vault"
Cohesion: 0.15
Nodes (10): Vault, entry(), find_password(), forget_password(), ALPHABET, decode(), decode_run(), encode() (+2 more)

### Community 68 - "useUpdater.ts"
Cohesion: 0.21
Nodes (14): UpdateActions(), UpdateCard(), Options, UpdatePhase, useUpdater(), canInstallUpdates(), installUpdate(), restartToUpdate() (+6 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_unread(), open(), pixmap(), remove(), show_icon(), create() (+4 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.09
Nodes (41): BUILTINS, FontPackageSample(), FontSetting(), FontSettingProps, fontSize(), sample(), BUILTINS, IconSetSettingProps (+33 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 77 - "contents"
Cohesion: 0.22
Nodes (9): permissions, needs, uses, with, cleanup, contents, release_id, tag (+1 more)

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): jobs, plan, publish, matrix, outputs, runs-on, needs, permissions (+1 more)

### Community 83 - "HtmlBody.tsx"
Cohesion: 0.33
Nodes (10): darken(), darkWanted(), flip(), HtmlBody(), light(), page(), parse(), policy() (+2 more)

### Community 86 - "FindBar.tsx"
Cohesion: 0.42
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 87 - "useExtendedCommands.ts"
Cohesion: 0.16
Nodes (21): Architettura SOLID, MailAccount, Prompt, emit(), errorText(), Params, Place, same() (+13 more)

## Knowledge Gaps
- **10 isolated node(s):** `TAG`, `mail-linux`, `Never`, `WhenRemovedFromInbox`, `Create` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 426 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `App.tsx`, `MessageWindow.tsx`, `storage.ts`, `mailBackend.ts`, `AddAccountModal.tsx`, `EmailMessage`, `ComposeModal.tsx`, `react`, `SettingsModal.tsx`, `MenuDialogs.tsx`, `MessageList.tsx`, `@tauri-apps/api`, `types.ts`, `AttachmentArea.tsx`, `storage.ts`, `useMailSync.ts`, `useDesktop.ts`, `useUpdater.ts`, `FontSetting.tsx`, `HtmlBody.tsx`, `FindBar.tsx`, `useExtendedCommands.ts`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `MailApp()` (e.g. with `handleWindowControl()` and `fromRemote()`) actually correct?**
  _`MailApp()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TAG`, `mail-linux`, `Never` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06538461538461539 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `Vault`, `pop3.rs`, `local.rs`, `lib.rs`, `sync.rs`, `MailState`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._