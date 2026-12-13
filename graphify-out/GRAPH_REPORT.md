# Graph Report - mail-linux  (2026-12-14)

## Corpus Check
- 98 files · ~105,564 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 2, .desktop 2, .xml 2)

## Summary
- 1090 nodes · 2813 edges · 53 communities (46 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.78)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0d920052`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- ThreadMessage.tsx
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
- pgp.rs
- compose
- release-cleanup.yml
- mailBackend.ts
- invite.rs
- backendAvailable
- spam.ts
- types.ts
- pop3.rs
- EmailMessage
- packageLoader.ts
- useOutbox.ts
- SettingsModal.tsx
- storage.ts
- HtmlBody.tsx
- useMailSync.ts
- useDesktop.ts
- MenuBar.tsx
- useMailFilter.ts
- XOauth2
- smtp_transport

## God Nodes (most connected - your core abstractions)
1. `Store` - 81 edges
2. `MailApp()` - 61 edges
3. `react` - 41 edges
4. `MailState` - 37 edges
5. `Delta` - 37 edges
6. `EmailMessage` - 32 edges
7. `call()` - 32 edges
8. `AccountRef` - 29 edges
9. `MailSettings` - 28 edges
10. `MacSelect()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx

## Import Cycles
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`

## Communities (53 total, 7 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (35): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^0.460.0, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.57.0, @tauri-apps/api@^2.2.0 (+27 more)

### Community 1 - "ThreadMessage.tsx"
Cohesion: 0.50
Nodes (6): errorText(), InviteCard(), ProtectedBar(), describeSignature(), inviteDate(), SignatureInfo

### Community 2 - "oauth.rs"
Cohesion: 0.08
Nodes (23): KEY_ENTRY, MAGIC, Vault, find_password(), store_password(), access_token(), allowed(), CACHE (+15 more)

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
Cohesion: 0.05
Nodes (32): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+24 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.06
Nodes (11): ATTACHMENT_LIMIT, classifies_folders_by_name(), classify_mailbox(), entry(), forget_password(), INLINE_LIMIT, KEYRING_SERVICE, NET_TIMEOUT (+3 more)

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
Nodes (68): is_from_line(), Launch, launched(), mail_export(), mail_import(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened() (+60 more)

### Community 19 - "2. Funzionalità di Mail e stato della nostra app"
Cohesion: 0.10
Nodes (20): 0. Risposta breve su POP3, 1. Cosa è stato analizzato, 2. Funzionalità di Mail e stato della nostra app, 3. Piano di implementazione, 4. Nota legale, Account e protocolli, Analisi di Mail2.app: resoconto e piano, Fase 1: la posta resta coerente con il server (+12 more)

### Community 20 - "sync.rs"
Cohesion: 0.15
Nodes (43): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+35 more)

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
Cohesion: 0.24
Nodes (8): base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images(), removes_active_content()

### Community 30 - "App.tsx"
Cohesion: 0.11
Nodes (26): App(), errorText(), handleWindowControl(), MailApp(), ContextMenu(), ContextMenuEntry, ContextMenuProps, FLAG_COLORS (+18 more)

### Community 31 - "parse_message"
Cohesion: 0.16
Nodes (15): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+7 more)

### Community 32 - "pgp.rs"
Cohesion: 0.14
Nodes (16): pgp_round_trip(), address(), armored(), decrypt(), encrypted_block(), find(), gpg(), intact() (+8 more)

### Community 33 - "compose"
Cohesion: 0.20
Nodes (10): Content, angled(), build_message(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment, OutgoingMail (+2 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.10
Nodes (20): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+12 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.14
Nodes (36): sameMessage(), useMailActions(), UseMailActionsParams, account(), call(), cancelOutbox(), deleteMail(), diagnose() (+28 more)

### Community 36 - "invite.rs"
Cohesion: 0.11
Nodes (24): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+16 more)

### Community 37 - "backendAvailable"
Cohesion: 0.18
Nodes (14): AccountAssistant(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), POP_SERVERS, PROVIDERS (+6 more)

### Community 38 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 39 - "types.ts"
Cohesion: 0.20
Nodes (16): Sidebar(), SidebarProps, IconPack, LUCIDE_MAP, SidebarIcon(), SidebarIconProps, TABLER_MAP, MAILBOXES (+8 more)

### Community 40 - "pop3.rs"
Cohesion: 0.14
Nodes (9): tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session, sync() (+1 more)

### Community 41 - "EmailMessage"
Cohesion: 0.39
Nodes (9): MessageServices, MessageViewerProps, SearchBar(), SearchBarProps, SearchToken, Props, UseMailFilterParams, EmailMessage (+1 more)

### Community 42 - "packageLoader.ts"
Cohesion: 0.33
Nodes (8): FontPackManifest, IconPackManifest, parseFontPackage(), parseIconPackZip(), readEntry(), readManifest(), uint8ToDataUrl(), VALID_MAILBOX_IDS

### Community 43 - "useOutbox.ts"
Cohesion: 0.60
Nodes (4): useOutbox(), listenOutbox(), loadOutbox(), OutboxItem

### Community 44 - "SettingsModal.tsx"
Cohesion: 0.05
Nodes (81): Architettura SOLID, lucide-react, react, MailAccount, ComposeFormatBar(), ComposeFormatBarProps, ComposeModal(), ComposeModalProps (+73 more)

### Community 45 - "storage.ts"
Cohesion: 0.24
Nodes (12): DEFAULT_SETTINGS, usePersistedProfile(), clearProfile(), emptyProfile(), getStore(), inTauri(), loadProfile(), migrate() (+4 more)

### Community 46 - "HtmlBody.tsx"
Cohesion: 0.83
Nodes (3): HtmlBody(), page(), policy()

### Community 47 - "useMailSync.ts"
Cohesion: 0.42
Nodes (8): applyDelta(), errorText(), INTERVALS_MS, localFields(), useMailSync(), listenMail(), loadMail(), watchMail()

### Community 48 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 49 - "MenuBar.tsx"
Cohesion: 0.17
Nodes (20): @tauri-apps/api, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode, MENUS, inTauri() (+12 more)

### Community 50 - "useMailFilter.ts"
Cohesion: 0.31
Nodes (11): inSmart(), useMailFilter(), daysBetween(), fullDate(), isToday(), listLabel(), parse(), startOfDay() (+3 more)

### Community 54 - "smtp_transport"
Cohesion: 0.29
Nodes (10): Check, check(), mail_diagnose(), mail_test_connection(), Endpoint, live_smtp_roundtrip(), smtp_transport(), test_imap() (+2 more)

## Knowledge Gaps
- **6 isolated node(s):** `mail-linux`, `Never`, `WhenRemovedFromInbox`, `Create`, `Delete` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 295 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `pop3.rs`, `oauth.rs`, `sync.rs`, `lib.rs`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **What connects `mail-linux`, `Never`, `WhenRemovedFromInbox` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06970128022759602 - nodes in this community are weakly interconnected._
- **Why does `react` connect `SettingsModal.tsx` to `package.json`, `ThreadMessage.tsx`, `mailBackend.ts`, `backendAvailable`, `types.ts`, `EmailMessage`, `useOutbox.ts`, `storage.ts`, `HtmlBody.tsx`, `useMailSync.ts`, `useDesktop.ts`, `MenuBar.tsx`, `useMailFilter.ts`, `App.tsx`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `oauth.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.07610993657505286 - nodes in this community are weakly interconnected._
- **Why does `MailboxId` connect `types.ts` to `mailBackend.ts`, `sfIcons.ts`, `EmailMessage`, `packageLoader.ts`, `SettingsModal.tsx`, `useMailFilter.ts`, `App.tsx`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._