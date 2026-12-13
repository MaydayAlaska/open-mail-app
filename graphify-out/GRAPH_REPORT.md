# Graph Report - mail-linux  (2026-12-13)

## Corpus Check
- 94 files · ~100,341 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 2, .desktop 2, .xml 2)

## Summary
- 1063 nodes · 2729 edges · 54 communities (47 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.77)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4a9dcef6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- react
- oauth.rs
- csp
- build-tauri
- with
- sfIcons.ts
- Store
- compilerOptions
- com.loris.OpenMailApp.yml
- mail.rs
- Open Mail App
- default.json
- pnpm-workspace.yaml
- lib.rs
- mail-linux
- 2. Funzionalità di Mail e stato della nostra app
- sync.rs
- fake_imap.py
- steps
- tag
- include
- .parse
- env
- create-release
- imap.sh
- html.rs
- App.tsx
- parse_message
- ComposeModal.tsx
- compose
- release-cleanup.yml
- mailBackend.ts
- oauth.rs
- backendAvailable
- pgp.rs
- types.ts
- pop3.rs
- react
- EmailMessage
- Delta
- SettingsModal.tsx
- storage.ts
- sync_folder
- useMailSync.ts
- useDesktop.ts
- packageLoader.ts
- useMailActions.ts
- UpdatesTab.tsx
- XOauth2
- RemoteMessage

## God Nodes (most connected - your core abstractions)
1. `Store` - 81 edges
2. `MailApp()` - 54 edges
3. `react` - 39 edges
4. `MailState` - 37 edges
5. `Delta` - 37 edges
6. `EmailMessage` - 32 edges
7. `call()` - 32 edges
8. `AccountRef` - 29 edges
9. `MailSettings` - 28 edges
10. `MacSelect()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx
- `Architettura SOLID` --references--> `MacSelect()`  [INFERRED]
  README.md → src/components/MacSelect.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx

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

## Communities (54 total, 7 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (35): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^0.460.0, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.57.0, @tauri-apps/api@^2.2.0 (+27 more)

### Community 1 - "react"
Cohesion: 0.18
Nodes (20): HtmlBody(), page(), policy(), errorText(), InviteCard(), MessageServices, ProtectedBar(), Props (+12 more)

### Community 2 - "oauth.rs"
Cohesion: 0.07
Nodes (28): KEY_ENTRY, MAGIC, Vault, store_password(), access_token(), allowed(), CACHE, callback() (+20 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (33): app, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist (+25 more)

### Community 4 - "build-tauri"
Cohesion: 0.14
Nodes (15): needs, permissions, runs-on, if, needs, permissions, runs-on, env (+7 more)

### Community 5 - "with"
Cohesion: 0.20
Nodes (10): with, args, cache, node-version, persist-credentials, ref, releaseId, targets (+2 more)

### Community 7 - "Store"
Cohesion: 0.08
Nodes (10): an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job(), Location, outbox_sends_once_and_only_when_due() (+2 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.06
Nodes (15): ATTACHMENT_LIMIT, classifies_folders_by_name(), classify_mailbox(), entry(), find_password(), forget_password(), INLINE_LIMIT, KEYRING_SERVICE (+7 more)

### Community 11 - "Open Mail App"
Cohesion: 0.20
Nodes (9): Avvio in sviluppo, Build produzione, Funzionalità principali, Open Mail App, Pacchetto Font (`.zip` o file singolo), Pacchetto Icone (`.zip`), Pattern GoF & Struttura Modulare, Regole per i Pacchetti Personalizzati (`.zip`) (+1 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "lib.rs"
Cohesion: 0.05
Nodes (72): is_from_line(), Launch, launched(), mail_export(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened(), read_eml() (+64 more)

### Community 19 - "2. Funzionalità di Mail e stato della nostra app"
Cohesion: 0.10
Nodes (20): 0. Risposta breve su POP3, 1. Cosa è stato analizzato, 2. Funzionalità di Mail e stato della nostra app, 3. Piano di implementazione, 4. Nota legale, Account e protocolli, Analisi di Mail2.app: resoconto e piano, Fase 1: la posta resta coerente con il server (+12 more)

### Community 20 - "sync.rs"
Cohesion: 0.17
Nodes (32): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+24 more)

### Community 21 - "fake_imap.py"
Cohesion: 0.15
Nodes (7): accept(), args(), Box, serve(), uids(), accept(), serve()

### Community 22 - "steps"
Cohesion: 0.33
Nodes (9): steps, steps, steps, id, if, name, run, shell (+1 more)

### Community 23 - "tag"
Cohesion: 0.22
Nodes (9): tag, on, push, workflow_dispatch, tags, default, description, required (+1 more)

### Community 24 - "include"
Cohesion: 0.25
Nodes (8): strategy, bundle_args, os, platform, target, include, fail-fast, matrix

### Community 25 - ".parse"
Cohesion: 0.19
Nodes (11): check_signed(), mail_store_password(), a_password_only_goes_to_its_servers(), host_key(), is_multipart_encrypted(), password_for(), read_password(), seal_password() (+3 more)

### Community 26 - "env"
Cohesion: 0.29
Nodes (7): GH_TOKEN, GITHUB_TOKEN, PLATFORM, RELEASE_ID, TARGET, VITE_ENABLE_SF_SYMBOLS, env

### Community 27 - "create-release"
Cohesion: 0.40
Nodes (5): outputs, permissions, runs-on, create-release, release_id

### Community 29 - "html.rs"
Cohesion: 0.22
Nodes (8): base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images(), removes_active_content()

### Community 30 - "App.tsx"
Cohesion: 0.09
Nodes (30): App(), errorText(), MailApp(), ContextMenu(), MessageList(), MessageViewer(), Prompt, PromptDialog() (+22 more)

### Community 31 - "parse_message"
Cohesion: 0.16
Nodes (15): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+7 more)

### Community 32 - "ComposeModal.tsx"
Cohesion: 0.22
Nodes (14): ComposeFormatBar(), ComposeFormatBarProps, ComposeModal(), laterOptions(), QUICK_EMOJIS, ATTACHMENT_LIMIT, attachmentType(), decodedSize() (+6 more)

### Community 33 - "compose"
Cohesion: 0.21
Nodes (10): angled(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment, OutgoingMail (+2 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.10
Nodes (20): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+12 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.14
Nodes (31): account(), call(), cancelOutbox(), ConnectionCheck, diagnose(), exportMail(), FolderAction, folderOp() (+23 more)

### Community 36 - "oauth.rs"
Cohesion: 0.15
Nodes (18): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+10 more)

### Community 37 - "backendAvailable"
Cohesion: 0.18
Nodes (14): AccountAssistant(), AddAccountModal(), isArubaFreeAddress(), Onboarding(), ContactsSettings(), useOutbox(), backendAvailable(), fetchContacts() (+6 more)

### Community 38 - "pgp.rs"
Cohesion: 0.15
Nodes (16): pgp_round_trip(), address(), armored(), decrypt(), encrypted_block(), find(), gpg(), intact() (+8 more)

### Community 39 - "types.ts"
Cohesion: 0.16
Nodes (20): Architettura SOLID, ContextMenuEntry, Sidebar(), SidebarProps, IconPack, LUCIDE_MAP, SidebarIcon(), SidebarIconProps (+12 more)

### Community 40 - "pop3.rs"
Cohesion: 0.14
Nodes (9): tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session, sync() (+1 more)

### Community 41 - "react"
Cohesion: 0.13
Nodes (21): react, AccountAssistantProps, AddAccountModalProps, ARUBA_FREE_SERVERS, MailAccount, POP_SERVERS, PROVIDERS, REMOVE_AFTER (+13 more)

### Community 42 - "EmailMessage"
Cohesion: 0.16
Nodes (17): lucide-react, ContextMenuProps, FLAG_COLORS, MessageListProps, MessageViewerProps, SearchBar(), SearchBarProps, SearchToken (+9 more)

### Community 43 - "Delta"
Cohesion: 0.22
Nodes (19): mail_import(), append(), delete(), folder(), folder_op(), get(), next_id(), prepare() (+11 more)

### Community 44 - "SettingsModal.tsx"
Cohesion: 0.17
Nodes (25): ConditionsEditor(), MacSelect(), AccountsTab(), ComposeTab(), FontsTab(), TabProps, ViewerTab(), GeneralTab() (+17 more)

### Community 45 - "storage.ts"
Cohesion: 0.27
Nodes (12): @tauri-apps/api, usePersistedProfile(), clearProfile(), emptyProfile(), getStore(), inTauri(), loadProfile(), migrate() (+4 more)

### Community 46 - "sync_folder"
Cohesion: 0.32
Nodes (10): Folder, folder_op(), leaf_name(), list_folders(), refresh_destination(), refresh_folders(), sync_all(), sync_folder() (+2 more)

### Community 47 - "useMailSync.ts"
Cohesion: 0.38
Nodes (9): applyDelta(), errorText(), INTERVALS_MS, localFields(), useMailSync(), listenMail(), loadMail(), syncMail() (+1 more)

### Community 48 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 49 - "packageLoader.ts"
Cohesion: 0.27
Nodes (9): GeneralTabProps, FontPackManifest, IconPackManifest, parseFontPackage(), parseIconPackZip(), readEntry(), readManifest(), uint8ToDataUrl() (+1 more)

### Community 50 - "useMailActions.ts"
Cohesion: 0.31
Nodes (9): sameMessage(), useMailActions(), UseMailActionsParams, Attachment, deleteMail(), MailDelta, SendPayload, setMailFlags() (+1 more)

### Community 51 - "UpdatesTab.tsx"
Cohesion: 0.39
Nodes (6): UpdatesTabProps, APP_VERSION, compareVersions(), findUpdate(), GithubRelease, parseVersion()

### Community 53 - "RemoteMessage"
Cohesion: 0.36
Nodes (4): RemoteMessage, inbox(), in_box(), subject()

## Knowledge Gaps
- **6 isolated node(s):** `mail-linux`, `Never`, `WhenRemovedFromInbox`, `Create`, `Rename` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 292 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `oauth.rs`, `pop3.rs`, `Delta`, `sync_folder`, `lib.rs`, `sync.rs`, `RemoteMessage`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **What connects `mail-linux`, `Never`, `WhenRemovedFromInbox` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06970128022759602 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `react`, `ComposeModal.tsx`, `backendAvailable`, `types.ts`, `EmailMessage`, `SettingsModal.tsx`, `storage.ts`, `useMailSync.ts`, `useDesktop.ts`, `packageLoader.ts`, `useMailActions.ts`, `UpdatesTab.tsx`, `App.tsx`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `oauth.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.06693877551020408 - nodes in this community are weakly interconnected._
- **Why does `RemoteMessage` connect `RemoteMessage` to `oauth.rs`, `Store`, `mail.rs`, `Delta`, `lib.rs`, `sync.rs`, `parse_message`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._