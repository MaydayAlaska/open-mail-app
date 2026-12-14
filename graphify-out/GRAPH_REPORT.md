# Graph Report - mail-linux  (2026-12-14)

## Corpus Check
- 99 files · ~105,726 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 2, .desktop 2, .xml 2)

## Summary
- 1096 nodes · 2792 edges · 63 communities (51 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `52077869`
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
- store.rs
- types.ts
- pop3.rs
- desktop.rs
- packageLoader.ts
- local.rs
- SettingsModal.tsx
- storage.ts
- ComposeModal.tsx
- useMailSync.ts
- useDesktop.ts
- MenuBar.tsx
- react
- AccountRef
- XOauth2
- MailState
- extras.rs
- useMenuBar.ts
- UpdatesTab.tsx
- RemoteMessage
- smtp_transport
- contents_are_encrypted_on_disk

## God Nodes (most connected - your core abstractions)
1. `Store` - 82 edges
2. `MailApp()` - 62 edges
3. `react` - 41 edges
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
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `MacSelect()`  [INFERRED]
  README.md → src/components/MacSelect.tsx
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts

## Import Cycles
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`

## Communities (63 total, 12 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (35): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^0.460.0, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.57.0, @tauri-apps/api@^2.2.0 (+27 more)

### Community 1 - "ThreadMessage.tsx"
Cohesion: 0.18
Nodes (20): HtmlBody(), page(), policy(), errorText(), InviteCard(), MessageServices, ProtectedBar(), Props (+12 more)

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

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.06
Nodes (12): ATTACHMENT_LIMIT, classifies_folders_by_name(), classify_mailbox(), entry(), forget_password(), INLINE_LIMIT, KEYRING_SERVICE, NET_TIMEOUT (+4 more)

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
Cohesion: 0.10
Nodes (18): attachment_names_stay_inside_the_folder(), can_open(), command_line(), dispatch_outbox(), is_invisible(), mail_attachment(), mail_outbox_retry(), mcp_commands_are_shown_whole() (+10 more)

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
Cohesion: 0.21
Nodes (10): check_signed(), a_password_only_goes_to_its_servers(), calendar_text(), host_key(), is_multipart_encrypted(), password_for(), seal_password(), Sealed (+2 more)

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
Nodes (25): App(), errorText(), handleWindowControl(), MailApp(), ContextMenu(), Prompt, PromptDialog(), DEMO_ACCOUNTS (+17 more)

### Community 31 - "parse_message"
Cohesion: 0.18
Nodes (13): addr_list(), attachment_kind(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type(), listed_parts() (+5 more)

### Community 32 - "pgp.rs"
Cohesion: 0.15
Nodes (16): pgp_round_trip(), address(), armored(), decrypt(), encrypted_block(), find(), gpg(), intact() (+8 more)

### Community 33 - "compose"
Cohesion: 0.20
Nodes (10): angled(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment, OutgoingMail (+2 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.10
Nodes (20): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+12 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.14
Nodes (35): sameMessage(), useMailActions(), Attachment, account(), call(), cancelOutbox(), deleteMail(), diagnose() (+27 more)

### Community 36 - "invite.rs"
Cohesion: 0.11
Nodes (24): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+16 more)

### Community 37 - "backendAvailable"
Cohesion: 0.13
Nodes (21): AccountAssistant(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), POP_SERVERS, PROVIDERS (+13 more)

### Community 38 - "store.rs"
Cohesion: 0.11
Nodes (8): an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, job(), Location, outbox_sends_once_and_only_when_due(), SEALED_COLUMNS

### Community 39 - "types.ts"
Cohesion: 0.10
Nodes (36): Architettura SOLID, lucide-react, ContextMenuEntry, ContextMenuProps, FLAG_COLORS, MessageList(), MessageListProps, MessageViewer() (+28 more)

### Community 40 - "pop3.rs"
Cohesion: 0.13
Nodes (10): tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session, sync() (+2 more)

### Community 41 - "desktop.rs"
Cohesion: 0.17
Nodes (16): is_from_line(), Launch, launched(), mail_export(), mail_import(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened() (+8 more)

### Community 42 - "packageLoader.ts"
Cohesion: 0.26
Nodes (10): GeneralTab(), GeneralTabProps, FontPackManifest, IconPackManifest, parseFontPackage(), parseIconPackZip(), readEntry(), readManifest() (+2 more)

### Community 43 - "local.rs"
Cohesion: 0.20
Nodes (18): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+10 more)

### Community 44 - "SettingsModal.tsx"
Cohesion: 0.12
Nodes (35): MailAccount, MacSelect(), MacSelectOption, MacSelectProps, OnboardingProps, OnboardingResult, Step, AccountsTab() (+27 more)

### Community 45 - "storage.ts"
Cohesion: 0.24
Nodes (12): DEFAULT_SETTINGS, usePersistedProfile(), clearProfile(), emptyProfile(), getStore(), inTauri(), loadProfile(), migrate() (+4 more)

### Community 46 - "ComposeModal.tsx"
Cohesion: 0.19
Nodes (16): ComposeFormatBar(), ComposeFormatBarProps, ComposeModal(), ComposeModalProps, laterOptions(), QUICK_EMOJIS, MailSignature, ATTACHMENT_LIMIT (+8 more)

### Community 47 - "useMailSync.ts"
Cohesion: 0.38
Nodes (9): applyDelta(), errorText(), INTERVALS_MS, localFields(), useMailSync(), listenMail(), loadMail(), syncMail() (+1 more)

### Community 48 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 49 - "MenuBar.tsx"
Cohesion: 0.33
Nodes (9): MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode, MENUS, Commands, fillMenus() (+1 more)

### Community 50 - "react"
Cohesion: 0.21
Nodes (14): react, ConditionsEditor(), SmartMailboxDialog(), inSmart(), useMailFilter(), UseMailFilterParams, Condition, ConditionField (+6 more)

### Community 51 - "AccountRef"
Cohesion: 0.38
Nodes (10): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+2 more)

### Community 53 - "MailState"
Cohesion: 0.19
Nodes (10): attachment_parts(), contacts_load(), contacts_save(), Content, mail_content(), mail_forget_password(), mail_load(), mail_outbox() (+2 more)

### Community 54 - "extras.rs"
Cohesion: 0.15
Nodes (19): Check, check(), invite_reply(), mail_diagnose(), oauth_login(), open_protected(), Opened, pgp_open() (+11 more)

### Community 55 - "useMenuBar.ts"
Cohesion: 0.35
Nodes (10): @tauri-apps/api, inTauri(), MenuBarMode, MenuView, PREDEFINED, resized(), setStrip(), useHoverMenu() (+2 more)

### Community 56 - "UpdatesTab.tsx"
Cohesion: 0.36
Nodes (7): UpdatesTab(), UpdatesTabProps, APP_VERSION, compareVersions(), findUpdate(), GithubRelease, parseVersion()

### Community 57 - "RemoteMessage"
Cohesion: 0.36
Nodes (4): RemoteMessage, inbox(), in_box(), subject()

### Community 58 - "smtp_transport"
Cohesion: 0.40
Nodes (4): live_smtp_roundtrip(), send_mail(), smtp_transport(), test_smtp()

## Knowledge Gaps
- **6 isolated node(s):** `mail-linux`, `Never`, `WhenRemovedFromInbox`, `Create`, `Delete` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 298 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `oauth.rs`, `store.rs`, `pop3.rs`, `local.rs`, `lib.rs`, `sync.rs`, `MailState`, `RemoteMessage`, `contents_are_encrypted_on_disk`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `mail-linux`, `Never`, `WhenRemovedFromInbox` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06970128022759602 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `ThreadMessage.tsx`, `mailBackend.ts`, `backendAvailable`, `types.ts`, `packageLoader.ts`, `SettingsModal.tsx`, `storage.ts`, `ComposeModal.tsx`, `useMailSync.ts`, `useDesktop.ts`, `MenuBar.tsx`, `useMenuBar.ts`, `UpdatesTab.tsx`, `App.tsx`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `oauth.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.07610993657505286 - nodes in this community are weakly interconnected._
- **Why does `Vault` connect `oauth.rs` to `store.rs`, `Store`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._