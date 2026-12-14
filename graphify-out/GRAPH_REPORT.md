# Graph Report - mail-linux  (2026-12-14)

## Corpus Check
- 111 files · ~106,685 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .xml 3, (none) 2, .desktop 2)

## Summary
- 1180 nodes · 3043 edges · 59 communities (50 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `42d2da17`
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
- AddAccountModal.tsx
- types.ts
- SettingsModal.tsx
- pop3.rs
- main.tsx
- rules.ts
- invite.rs
- ComposeModal.tsx
- useMailSync.ts
- MailAccount
- useMenuBar.ts
- MenuBar.tsx
- packageLoader.ts
- XOauth2
- UpdatesTab.tsx
- Endpoint
- useDesktop.ts
- tauri.macos.conf.json
- spam.ts
- backendAvailable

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

## Communities (59 total, 9 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (35): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^0.460.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.57.0 (+27 more)

### Community 1 - "release.yml"
Cohesion: 0.40
Nodes (4): env, TAG, name, permissions

### Community 2 - "oauth.rs"
Cohesion: 0.07
Nodes (25): KEY_ENTRY, MAGIC, Vault, oauth_login(), forget_password(), host_key(), access_token(), allowed() (+17 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (34): app, macOSPrivateApi, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl (+26 more)

### Community 4 - "build-tauri"
Cohesion: 0.22
Nodes (9): needs, permissions, runs-on, permissions, permissions, build-tauri, attestations, contents (+1 more)

### Community 5 - "with"
Cohesion: 0.18
Nodes (11): with, args, cache, node-version, persist-credentials, ref, releaseId, subject-path (+3 more)

### Community 6 - "storage.ts"
Cohesion: 0.22
Nodes (15): DEFAULT_SETTINGS, hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile(), emptyProfile() (+7 more)

### Community 7 - "Store"
Cohesion: 0.06
Nodes (32): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), save_folders() (+24 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.07
Nodes (9): ATTACHMENT_LIMIT, classifies_folders_by_name(), classify_mailbox(), INLINE_LIMIT, KEYRING_SERVICE, NET_TIMEOUT, RAW, RemoteAttachment (+1 more)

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
Cohesion: 0.12
Nodes (28): a_server_error_is_not_a_success(), answer(), command_line(), commands_are_shown_whole(), confirm(), endpoint(), event_answer(), http() (+20 more)

### Community 20 - "sync.rs"
Cohesion: 0.12
Nodes (49): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+41 more)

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
Cohesion: 0.18
Nodes (12): mail_store_password(), a_password_only_goes_to_its_servers(), entry(), find_password(), internal_keyring_entries_are_never_sent(), password_for(), read_password(), seal_password() (+4 more)

### Community 26 - "env"
Cohesion: 0.29
Nodes (7): GH_TOKEN, GITHUB_TOKEN, PLATFORM, RELEASE_ID, TARGET, VITE_ENABLE_SF_SYMBOLS, env

### Community 27 - "checksums"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, outputs, runs-on, jobs, checksums, create-release (+1 more)

### Community 29 - "lib.rs"
Cohesion: 0.06
Nodes (67): is_from_line(), Launch, launched(), mail_export(), mail_import(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened() (+59 more)

### Community 30 - "App.tsx"
Cohesion: 0.11
Nodes (30): App(), errorText(), handleWindowControl(), MailApp(), ContextMenu(), Prompt, PromptDialog(), useActivity() (+22 more)

### Community 31 - "parse_message"
Cohesion: 0.16
Nodes (15): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+7 more)

### Community 32 - "pgp.rs"
Cohesion: 0.12
Nodes (21): check_signed(), pgp_round_trip(), address(), armored(), choose_key(), decrypt(), encrypted_block(), find() (+13 more)

### Community 33 - "compose"
Cohesion: 0.21
Nodes (9): angled(), build_message(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), live_smtp_roundtrip(), OutgoingAttachment, OutgoingMail (+1 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.10
Nodes (20): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+12 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.16
Nodes (31): sameMessage(), useMailActions(), Attachment, account(), attachmentPdf(), call(), deleteMail(), diagnose() (+23 more)

### Community 36 - "html.rs"
Cohesion: 0.24
Nodes (9): sanitize_html(), base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images() (+1 more)

### Community 37 - "AddAccountModal.tsx"
Cohesion: 0.12
Nodes (23): AccountAssistant(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), POP_SERVERS, PROVIDERS (+15 more)

### Community 38 - "types.ts"
Cohesion: 0.06
Nodes (65): Architettura SOLID, lucide-react, react, ContextMenuEntry, ContextMenuProps, FLAG_COLORS, HtmlBody(), page() (+57 more)

### Community 39 - "SettingsModal.tsx"
Cohesion: 0.19
Nodes (18): ComposeTab(), FontsTab(), TabProps, ViewerTab(), McpTab(), McpTabProps, SignaturesTab(), UpdatesTabProps (+10 more)

### Community 40 - "pop3.rs"
Cohesion: 0.14
Nodes (9): tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session, sync() (+1 more)

### Community 43 - "main.tsx"
Cohesion: 0.31
Nodes (5): ThemePreference, useTheme(), active(), initVibrancy(), syncWindowTheme()

### Community 44 - "rules.ts"
Cohesion: 0.18
Nodes (16): ConditionsEditor(), AddressList(), JunkTab(), Props, RulesTab(), SmartMailboxDialog(), inSmart(), Condition (+8 more)

### Community 45 - "invite.rs"
Cohesion: 0.10
Nodes (25): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+17 more)

### Community 46 - "ComposeModal.tsx"
Cohesion: 0.28
Nodes (12): ComposeModal(), laterOptions(), QUICK_EMOJIS, ATTACHMENT_LIMIT, attachmentType(), decodedSize(), formatBytes(), fromFile() (+4 more)

### Community 47 - "useMailSync.ts"
Cohesion: 0.33
Nodes (10): applyDelta(), errorText(), INTERVALS_MS, localFields(), Options, useMailSync(), listenMail(), loadMail() (+2 more)

### Community 48 - "MailAccount"
Cohesion: 0.23
Nodes (10): MailAccount, ComposeModalProps, AccountsTabProps, SignaturesTabProps, MailSignature, SettingsModalProps, DEMO_ACCOUNTS, DEMO_MESSAGES (+2 more)

### Community 49 - "useMenuBar.ts"
Cohesion: 0.30
Nodes (10): @tauri-apps/api, inTauri(), MenuBarMode, MenuView, PREDEFINED, resized(), setStrip(), useHoverMenu() (+2 more)

### Community 50 - "MenuBar.tsx"
Cohesion: 0.38
Nodes (8): MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode, MENUS, Commands, shortcutLabel()

### Community 51 - "packageLoader.ts"
Cohesion: 0.27
Nodes (9): GeneralTab(), GeneralTabProps, FontPackManifest, IconPackManifest, parseIconPackZip(), readEntry(), readManifest(), uint8ToDataUrl() (+1 more)

### Community 53 - "UpdatesTab.tsx"
Cohesion: 0.43
Nodes (6): UpdatesTab(), APP_VERSION, compareVersions(), findUpdate(), GithubRelease, parseVersion()

### Community 54 - "Endpoint"
Cohesion: 0.29
Nodes (10): Check, check(), mail_diagnose(), mail_test_connection(), Endpoint, send_mail(), smtp_transport(), test_imap() (+2 more)

### Community 55 - "useDesktop.ts"
Cohesion: 0.38
Nodes (6): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, takeLaunchTargets()

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 61 - "backendAvailable"
Cohesion: 0.26
Nodes (10): ContactsSettings(), useOutbox(), useSafePaste(), backendAvailable(), fetchContacts(), listenOutbox(), loadOutbox(), OutboxItem (+2 more)

## Knowledge Gaps
- **6 isolated node(s):** `mail-linux`, `Never`, `WhenRemovedFromInbox`, `Create`, `Delete` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 307 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `pop3.rs`, `oauth.rs`, `sync.rs`, `lib.rs`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `mail-linux`, `Never`, `WhenRemovedFromInbox` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06538461538461539 - nodes in this community are weakly interconnected._
- **Why does `react` connect `types.ts` to `package.json`, `mailBackend.ts`, `AddAccountModal.tsx`, `storage.ts`, `SettingsModal.tsx`, `main.tsx`, `rules.ts`, `ComposeModal.tsx`, `useMailSync.ts`, `MailAccount`, `useMenuBar.ts`, `MenuBar.tsx`, `packageLoader.ts`, `UpdatesTab.tsx`, `useDesktop.ts`, `backendAvailable`, `App.tsx`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `oauth.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.06560283687943262 - nodes in this community are weakly interconnected._
- **Why does `MailboxId` connect `types.ts` to `mailBackend.ts`, `SettingsModal.tsx`, `rules.ts`, `MailAccount`, `sfIcons.ts`, `packageLoader.ts`, `App.tsx`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._