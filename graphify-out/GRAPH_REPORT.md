# Graph Report - mail-linux  (2026-12-14)

## Corpus Check
- 112 files · ~107,115 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .xml 3, (none) 2, .desktop 2)

## Summary
- 1185 nodes · 3047 edges · 63 communities (50 shown, 13 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `070d56c9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- build-tauri
- oauth.rs
- csp
- create-release
- with
- storage.ts
- Store
- compilerOptions
- com.loris.OpenMailApp.yml
- mail.rs
- Open Mail App
- default.json
- pnpm-workspace.yaml
- mcp.rs
- mail-linux
- sfIcons.ts
- sync.rs
- fake_imap.py
- steps
- tag
- include
- .parse
- env
- checksums
- imap.sh
- lib.rs
- App.tsx
- parse_message
- pgp.rs
- Delta
- release-cleanup.yml
- mailBackend.ts
- html.rs
- AddAccountModal.tsx
- types.ts
- ComposeModal.tsx
- pop3.rs
- store.rs
- react
- invite.rs
- SettingsModal
- useMailSync.ts
- SettingsModal.tsx
- useMenuBar.ts
- Sidebar.tsx
- react
- XOauth2
- Endpoint
- MailAccount
- useDesktop.ts
- tauri.macos.conf.json
- main.tsx
- compose
- Vault
- UpdatesTab.tsx
- RemoteMessage
- publish-release.sh

## God Nodes (most connected - your core abstractions)
1. `Store` - 82 edges
2. `MailApp()` - 64 edges
3. `react` - 45 edges
4. `MailState` - 38 edges
5. `Delta` - 37 edges
6. `call()` - 34 edges
7. `EmailMessage` - 32 edges
8. `AccountRef` - 30 edges
9. `MailSettings` - 29 edges
10. `MacSelect()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx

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

## Communities (63 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (35): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^0.460.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.57.0 (+27 more)

### Community 1 - "build-tauri"
Cohesion: 0.20
Nodes (10): needs, permissions, runs-on, env, TAG, jobs, build-tauri, name (+2 more)

### Community 2 - "oauth.rs"
Cohesion: 0.09
Nodes (21): KEY_ENTRY, MAGIC, oauth_login(), access_token(), allowed(), CACHE, callback(), challenge() (+13 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (34): app, macOSPrivateApi, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl (+26 more)

### Community 4 - "create-release"
Cohesion: 0.33
Nodes (6): outputs, permissions, runs-on, create-release, release_id, version

### Community 5 - "with"
Cohesion: 0.18
Nodes (11): with, args, cache, node-version, persist-credentials, ref, releaseId, subject-path (+3 more)

### Community 6 - "storage.ts"
Cohesion: 0.22
Nodes (15): DEFAULT_SETTINGS, hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile(), emptyProfile() (+7 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.06
Nodes (10): ATTACHMENT_LIMIT, classifies_folders_by_name(), classify_mailbox(), INLINE_LIMIT, KEYRING_SERVICE, NET_TIMEOUT, RAW, RemoteAttachment (+2 more)

### Community 11 - "Open Mail App"
Cohesion: 0.10
Nodes (18): Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, Struttura, Avvio in sviluppo, Build produzione (+10 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "mcp.rs"
Cohesion: 0.08
Nodes (35): a_server_error_is_not_a_success(), answer(), command_line(), commands_are_shown_whole(), confirm(), endpoint(), event_answer(), http() (+27 more)

### Community 20 - "sync.rs"
Cohesion: 0.12
Nodes (48): ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds, delete() (+40 more)

### Community 21 - "fake_imap.py"
Cohesion: 0.15
Nodes (7): accept(), args(), Box, serve(), uids(), accept(), serve()

### Community 22 - "steps"
Cohesion: 0.36
Nodes (9): steps, steps, steps, id, if, name, run, shell (+1 more)

### Community 23 - "tag"
Cohesion: 0.22
Nodes (9): tag, on, push, workflow_dispatch, tags, default, description, required (+1 more)

### Community 24 - "include"
Cohesion: 0.25
Nodes (8): strategy, bundle_args, os, platform, target, include, fail-fast, matrix

### Community 25 - ".parse"
Cohesion: 0.13
Nodes (15): check_signed(), mail_store_password(), a_password_only_goes_to_its_servers(), entry(), find_password(), host_key(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted() (+7 more)

### Community 26 - "env"
Cohesion: 0.25
Nodes (8): GH_TOKEN, GITHUB_TOKEN, PLATFORM, RELEASE_ID, TARGET, VERSION, VITE_ENABLE_SF_SYMBOLS, env

### Community 27 - "checksums"
Cohesion: 0.29
Nodes (7): if, needs, permissions, runs-on, checksums, attestations, id-token

### Community 29 - "lib.rs"
Cohesion: 0.06
Nodes (66): is_from_line(), Launch, launched(), mail_export(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened(), read_eml() (+58 more)

### Community 30 - "App.tsx"
Cohesion: 0.10
Nodes (33): App(), errorText(), handleWindowControl(), MailApp(), AddAccountModal(), ContextMenu(), Prompt, PromptDialog() (+25 more)

### Community 31 - "parse_message"
Cohesion: 0.16
Nodes (15): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+7 more)

### Community 32 - "pgp.rs"
Cohesion: 0.12
Nodes (20): pgp_round_trip(), address(), armored(), choose_key(), decrypt(), encrypted_block(), find(), gpg() (+12 more)

### Community 33 - "Delta"
Cohesion: 0.19
Nodes (20): mail_import(), append(), delete(), folder(), folder_op(), get(), next_id(), prepare() (+12 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.10
Nodes (20): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+12 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.17
Nodes (28): sameMessage(), useMailActions(), Attachment, account(), attachmentPdf(), call(), deleteMail(), diagnose() (+20 more)

### Community 36 - "html.rs"
Cohesion: 0.22
Nodes (9): sanitize_html(), base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images() (+1 more)

### Community 37 - "AddAccountModal.tsx"
Cohesion: 0.14
Nodes (20): AccountAssistant(), AccountAssistantProps, AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), POP_SERVERS, PROVIDERS, RemoveAfter (+12 more)

### Community 38 - "types.ts"
Cohesion: 0.07
Nodes (50): SOLID, ContextMenuEntry, ContextMenuProps, FLAG_COLORS, HtmlBody(), page(), policy(), errorText() (+42 more)

### Community 39 - "ComposeModal.tsx"
Cohesion: 0.24
Nodes (14): ComposeModal(), ComposeModalProps, laterOptions(), QUICK_EMOJIS, MailSignature, ATTACHMENT_LIMIT, attachmentType(), decodedSize() (+6 more)

### Community 40 - "pop3.rs"
Cohesion: 0.16
Nodes (10): inbox(), live_pop(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session (+2 more)

### Community 43 - "store.rs"
Cohesion: 0.12
Nodes (10): an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job(), Location, outbox_sends_once_and_only_when_due() (+2 more)

### Community 44 - "react"
Cohesion: 0.24
Nodes (13): ConditionsEditor(), SmartMailboxDialog(), inSmart(), UseMailFilterParams, MailboxId, Condition, ConditionField, Criteria (+5 more)

### Community 45 - "invite.rs"
Cohesion: 0.16
Nodes (18): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+10 more)

### Community 46 - "SettingsModal"
Cohesion: 0.14
Nodes (19): ComposeFormatBar(), ComposeFormatBarProps, MacSelect(), MacSelectOption, MacSelectProps, ComposeTab(), FontsTab(), TabProps (+11 more)

### Community 47 - "useMailSync.ts"
Cohesion: 0.33
Nodes (10): applyDelta(), errorText(), INTERVALS_MS, localFields(), Options, useMailSync(), listenMail(), loadMail() (+2 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.21
Nodes (16): McpTab(), McpTabProps, AddressList(), JunkTab(), Props, RulesTab(), MailSettings, PrefTab (+8 more)

### Community 49 - "useMenuBar.ts"
Cohesion: 0.19
Nodes (18): @tauri-apps/api, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode, MENUS, inTauri() (+10 more)

### Community 50 - "Sidebar.tsx"
Cohesion: 0.19
Nodes (12): Architettura SOLID, Sidebar(), SidebarProps, IconPack, LUCIDE_MAP, SidebarIcon(), SidebarIconProps, TABLER_MAP (+4 more)

### Community 51 - "react"
Cohesion: 0.25
Nodes (10): react, MessageList(), Onboarding(), OnboardingProps, OnboardingResult, Step, WindowControls(), WindowControlsProps (+2 more)

### Community 53 - "Endpoint"
Cohesion: 0.27
Nodes (11): Check, check(), mail_diagnose(), mail_test_connection(), Endpoint, imap_login(), live_smtp_roundtrip(), smtp_transport() (+3 more)

### Community 54 - "MailAccount"
Cohesion: 0.23
Nodes (11): lucide-react, MailAccount, REMOVE_AFTER, AccountsTab(), AccountsTabProps, describeStatus(), SignaturesTab(), SignaturesTabProps (+3 more)

### Community 55 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "main.tsx"
Cohesion: 0.31
Nodes (5): ThemePreference, useTheme(), active(), initVibrancy(), syncWindowTheme()

### Community 58 - "compose"
Cohesion: 0.22
Nodes (9): angled(), build_message(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment, OutgoingMail, send_mail() (+1 more)

### Community 60 - "UpdatesTab.tsx"
Cohesion: 0.36
Nodes (7): UpdatesTab(), UpdatesTabProps, APP_VERSION, compareVersions(), findUpdate(), GithubRelease, parseVersion()

## Knowledge Gaps
- **7 isolated node(s):** `mail-linux`, `Never`, `WhenRemovedFromInbox`, `TAG`, `Create` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 311 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `Delta`, `pop3.rs`, `store.rs`, `RemoteMessage`, `sync.rs`, `Vault`, `lib.rs`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **What connects `mail-linux`, `Never`, `WhenRemovedFromInbox` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06538461538461539 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `mailBackend.ts`, `AddAccountModal.tsx`, `types.ts`, `ComposeModal.tsx`, `storage.ts`, `react`, `SettingsModal`, `useMailSync.ts`, `SettingsModal.tsx`, `useMenuBar.ts`, `Sidebar.tsx`, `MailAccount`, `useDesktop.ts`, `main.tsx`, `UpdatesTab.tsx`, `App.tsx`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `oauth.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.08858858858858859 - nodes in this community are weakly interconnected._
- **Why does `RemoteMessage` connect `RemoteMessage` to `Delta`, `Store`, `pop3.rs`, `mail.rs`, `store.rs`, `invite.rs`, `sync.rs`, `lib.rs`, `parse_message`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._