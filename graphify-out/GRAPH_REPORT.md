# Graph Report - mail-linux  (2026-12-14)

## Corpus Check
- 106 files · ~107,804 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .xml 3, (none) 2, .desktop 2)

## Summary
- 1157 nodes · 2994 edges · 60 communities (51 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.77)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ae6f2269`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- oauth.rs
- csp
- build-tauri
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
- compose
- release-cleanup.yml
- mailBackend.ts
- html.rs
- backendAvailable
- types.ts
- MacSelect
- pop3.rs
- backendAvailable
- ComposeModal.tsx
- invite.rs
- rules.ts
- useMailSync.ts
- SettingsModal.tsx
- useMenuBar.ts
- MailSettings
- react
- XOauth2
- UpdatesTab.tsx
- smtp_transport
- store.rs
- AccountsTab.tsx
- local.rs
- RemoteMessage
- useDesktop.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 82 edges
2. `MailApp()` - 63 edges
3. `react` - 43 edges
4. `MailState` - 38 edges
5. `Delta` - 37 edges
6. `call()` - 34 edges
7. `EmailMessage` - 32 edges
8. `AccountRef` - 30 edges
9. `MailSettings` - 29 edges
10. `MacSelect()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MacSelect()`  [INFERRED]
  README.md → src/components/MacSelect.tsx
- `Architettura SOLID` --references--> `WindowControls()`  [INFERRED]
  README.md → src/components/WindowControls.tsx
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts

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

## Communities (60 total, 9 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (37): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^0.460.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.57.0 (+29 more)

### Community 1 - "release.yml"
Cohesion: 0.40
Nodes (4): env, TAG, name, permissions

### Community 2 - "oauth.rs"
Cohesion: 0.08
Nodes (22): KEY_ENTRY, MAGIC, Vault, store_password(), access_token(), allowed(), CACHE, callback() (+14 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (33): app, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist (+25 more)

### Community 4 - "build-tauri"
Cohesion: 0.22
Nodes (9): needs, permissions, runs-on, permissions, permissions, build-tauri, attestations, contents (+1 more)

### Community 5 - "with"
Cohesion: 0.18
Nodes (11): with, args, cache, node-version, persist-credentials, ref, releaseId, subject-path (+3 more)

### Community 6 - "storage.ts"
Cohesion: 0.20
Nodes (16): DEFAULT_SETTINGS, hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile(), emptyProfile() (+8 more)

### Community 7 - "Store"
Cohesion: 0.12
Nodes (4): Item, Location, outbox_sends_once_and_only_when_due(), Store

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.06
Nodes (13): ATTACHMENT_LIMIT, classifies_folders_by_name(), classify_mailbox(), entry(), find_password(), forget_password(), INLINE_LIMIT, KEYRING_SERVICE (+5 more)

### Community 11 - "Open Mail App"
Cohesion: 0.10
Nodes (19): Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura, Avvio in sviluppo (+11 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "mcp.rs"
Cohesion: 0.11
Nodes (28): a_server_error_is_not_a_success(), answer(), command_line(), commands_are_shown_whole(), confirm(), endpoint(), event_answer(), http() (+20 more)

### Community 20 - "sync.rs"
Cohesion: 0.11
Nodes (56): Check, check(), mail_diagnose(), mail_test_connection(), Endpoint, imap_login(), ImapSession, test_imap() (+48 more)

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
Cohesion: 0.19
Nodes (11): check_signed(), mail_store_password(), a_password_only_goes_to_its_servers(), host_key(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted(), password_for(), seal_password() (+3 more)

### Community 26 - "env"
Cohesion: 0.29
Nodes (7): GH_TOKEN, GITHUB_TOKEN, PLATFORM, RELEASE_ID, TARGET, VITE_ENABLE_SF_SYMBOLS, env

### Community 27 - "checksums"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, outputs, runs-on, jobs, checksums, create-release (+1 more)

### Community 29 - "lib.rs"
Cohesion: 0.06
Nodes (65): is_from_line(), Launch, launched(), mail_export(), mail_import(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened() (+57 more)

### Community 30 - "App.tsx"
Cohesion: 0.09
Nodes (36): App(), errorText(), handleWindowControl(), MailApp(), AddAccountModal(), ContextMenu(), Prompt, PromptDialog() (+28 more)

### Community 31 - "parse_message"
Cohesion: 0.16
Nodes (15): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+7 more)

### Community 32 - "pgp.rs"
Cohesion: 0.11
Nodes (21): pgp_round_trip(), address(), an_unverified_key_is_used_only_when_it_is_the_only_one(), armored(), choose_key(), decrypt(), encrypted_block(), find() (+13 more)

### Community 33 - "compose"
Cohesion: 0.22
Nodes (9): angled(), build_message(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment, OutgoingMail, send_mail() (+1 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.10
Nodes (20): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+12 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.15
Nodes (33): sameMessage(), useMailActions(), UseMailActionsParams, Attachment, account(), attachmentPdf(), call(), deleteMail() (+25 more)

### Community 36 - "html.rs"
Cohesion: 0.22
Nodes (9): sanitize_html(), base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images() (+1 more)

### Community 37 - "backendAvailable"
Cohesion: 0.23
Nodes (11): AccountAssistant(), AccountAssistantProps, AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), POP_SERVERS, PROVIDERS, RemoveAfter (+3 more)

### Community 38 - "types.ts"
Cohesion: 0.06
Nodes (58): ContextMenuEntry, ContextMenuProps, FLAG_COLORS, HtmlBody(), page(), policy(), errorText(), InviteCard() (+50 more)

### Community 39 - "MacSelect"
Cohesion: 0.22
Nodes (15): MacSelect(), ComposeTab(), FontsTab(), ViewerTab(), GeneralTab(), SignaturesTab(), SettingsModal(), FontPackManifest (+7 more)

### Community 40 - "pop3.rs"
Cohesion: 0.14
Nodes (9): tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session, sync() (+1 more)

### Community 43 - "backendAvailable"
Cohesion: 0.36
Nodes (7): useOutbox(), useSafePaste(), backendAvailable(), listenOutbox(), loadOutbox(), OutboxItem, sanitizeHtml()

### Community 44 - "ComposeModal.tsx"
Cohesion: 0.21
Nodes (15): lucide-react, ComposeFormatBar(), ComposeFormatBarProps, ComposeModal(), laterOptions(), QUICK_EMOJIS, ATTACHMENT_LIMIT, attachmentType() (+7 more)

### Community 45 - "invite.rs"
Cohesion: 0.15
Nodes (18): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+10 more)

### Community 46 - "rules.ts"
Cohesion: 0.22
Nodes (13): ConditionsEditor(), AddressList(), JunkTab(), Props, RulesTab(), SmartMailboxDialog(), Condition, ConditionField (+5 more)

### Community 47 - "useMailSync.ts"
Cohesion: 0.38
Nodes (9): applyDelta(), errorText(), INTERVALS_MS, localFields(), useMailSync(), listenMail(), loadMail(), syncMail() (+1 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.24
Nodes (10): ContactsSettings(), McpTab(), McpTabProps, PrefTab, TABS, fetchContacts(), McpServerConfig, McpTestResult (+2 more)

### Community 49 - "useMenuBar.ts"
Cohesion: 0.19
Nodes (18): @tauri-apps/api, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode, MENUS, inTauri() (+10 more)

### Community 50 - "MailSettings"
Cohesion: 0.23
Nodes (11): Architettura SOLID, MailAccount, ComposeModalProps, OnboardingProps, OnboardingResult, TabProps, GeneralTabProps, SignaturesTabProps (+3 more)

### Community 51 - "react"
Cohesion: 0.27
Nodes (8): react, MacSelectOption, MacSelectProps, MessageList(), Onboarding(), Step, WindowControls(), WindowControlsProps

### Community 53 - "UpdatesTab.tsx"
Cohesion: 0.36
Nodes (7): UpdatesTab(), UpdatesTabProps, APP_VERSION, compareVersions(), findUpdate(), GithubRelease, parseVersion()

### Community 54 - "smtp_transport"
Cohesion: 0.50
Nodes (3): live_smtp_roundtrip(), smtp_transport(), test_smtp()

### Community 55 - "store.rs"
Cohesion: 0.12
Nodes (8): an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job(), private_data_replaces_the_old_contacts_entry(), SEALED_COLUMNS

### Community 56 - "AccountsTab.tsx"
Cohesion: 0.32
Nodes (7): REMOVE_AFTER, AccountsTab(), AccountsTabProps, describeStatus(), SettingsModalProps, SyncStatus, ConnectionCheck

### Community 58 - "local.rs"
Cohesion: 0.22
Nodes (17): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), save_folders() (+9 more)

### Community 60 - "RemoteMessage"
Cohesion: 0.31
Nodes (4): RemoteMessage, inbox(), in_box(), subject()

### Community 61 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

## Knowledge Gaps
- **6 isolated node(s):** `mail-linux`, `Never`, `WhenRemovedFromInbox`, `Create`, `Rename` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 302 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `oauth.rs`, `pop3.rs`, `sync.rs`, `store.rs`, `local.rs`, `RemoteMessage`, `lib.rs`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **What connects `mail-linux`, `Never`, `WhenRemovedFromInbox` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0627177700348432 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `mailBackend.ts`, `backendAvailable`, `types.ts`, `MacSelect`, `storage.ts`, `backendAvailable`, `ComposeModal.tsx`, `rules.ts`, `useMailSync.ts`, `SettingsModal.tsx`, `useMenuBar.ts`, `MailSettings`, `UpdatesTab.tsx`, `AccountsTab.tsx`, `useDesktop.ts`, `App.tsx`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `oauth.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.08130081300813008 - nodes in this community are weakly interconnected._
- **Why does `MailboxId` connect `types.ts` to `mailBackend.ts`, `MacSelect`, `rules.ts`, `SettingsModal.tsx`, `MailSettings`, `sfIcons.ts`, `AccountsTab.tsx`, `App.tsx`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._