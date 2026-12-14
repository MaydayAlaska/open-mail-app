# Graph Report - mail-linux  (2026-12-14)

## Corpus Check
- 101 files · ~105,620 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .xml 3, (none) 2, .desktop 2)

## Summary
- 1100 nodes · 2807 edges · 67 communities (54 shown, 13 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.78)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8cbe93f0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- oauth.rs
- csp
- build-tauri
- with
- rules.ts
- Store
- compilerOptions
- com.loris.OpenMailApp.yml
- mail.rs
- Open Mail App
- default.json
- pnpm-workspace.yaml
- lib.rs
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
- extras.rs
- App.tsx
- parse_message
- pgp.rs
- compose
- release-cleanup.yml
- mailBackend.ts
- html.rs
- backendAvailable
- types.ts
- react
- pop3.rs
- MenuBar.tsx
- ComposeModal.tsx
- invite.rs
- packageLoader.ts
- useMailSync.ts
- McpTab.tsx
- storage.ts
- desktop.rs
- types.ts
- XOauth2
- UpdatesTab.tsx
- smtp_transport
- store.rs
- AccountRef
- MailState
- local.rs
- useMenuBar.ts
- RemoteMessage
- useDesktop.ts
- spam.ts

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
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx

## Import Cycles
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`

## Communities (67 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (35): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^0.460.0, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.57.0, @tauri-apps/api@^2.2.0 (+27 more)

### Community 1 - "release.yml"
Cohesion: 0.40
Nodes (4): env, TAG, name, permissions

### Community 2 - "oauth.rs"
Cohesion: 0.07
Nodes (28): KEY_ENTRY, MAGIC, Vault, store_password(), access_token(), allowed(), CACHE, callback() (+20 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (33): app, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist (+25 more)

### Community 4 - "build-tauri"
Cohesion: 0.22
Nodes (9): needs, permissions, runs-on, permissions, permissions, build-tauri, attestations, contents (+1 more)

### Community 5 - "with"
Cohesion: 0.18
Nodes (11): with, args, cache, node-version, persist-credentials, ref, releaseId, subject-path (+3 more)

### Community 6 - "rules.ts"
Cohesion: 0.15
Nodes (22): ConditionsEditor(), OnboardingProps, TabProps, ContactsSettings(), GeneralTabProps, AddressList(), JunkTab(), Props (+14 more)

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
Cohesion: 0.07
Nodes (12): ATTACHMENT_LIMIT, classifies_folders_by_name(), classify_mailbox(), entry(), find_password(), forget_password(), INLINE_LIMIT, KEYRING_SERVICE (+4 more)

### Community 11 - "Open Mail App"
Cohesion: 0.09
Nodes (20): Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura, Avvio in sviluppo (+12 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "lib.rs"
Cohesion: 0.11
Nodes (18): attachment_names_stay_inside_the_folder(), can_open(), command_line(), dispatch_outbox(), is_invisible(), mail_attachment(), mail_outbox_retry(), mcp_commands_are_shown_whole() (+10 more)

### Community 20 - "sync.rs"
Cohesion: 0.13
Nodes (48): mail_import(), imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT (+40 more)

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
Cohesion: 0.23
Nodes (9): check_signed(), a_password_only_goes_to_its_servers(), host_key(), internal_keyring_entries_are_never_sent(), password_for(), seal_password(), Sealed, signed_boundary() (+1 more)

### Community 26 - "env"
Cohesion: 0.29
Nodes (7): GH_TOKEN, GITHUB_TOKEN, PLATFORM, RELEASE_ID, TARGET, VITE_ENABLE_SF_SYMBOLS, env

### Community 27 - "checksums"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, outputs, runs-on, jobs, checksums, create-release (+1 more)

### Community 29 - "extras.rs"
Cohesion: 0.14
Nodes (20): Check, check(), invite_reply(), mail_diagnose(), oauth_login(), open_protected(), Opened, pgp_open() (+12 more)

### Community 30 - "App.tsx"
Cohesion: 0.12
Nodes (23): App(), errorText(), handleWindowControl(), MailApp(), ContextMenu(), Prompt, PromptDialog(), DEMO_ACCOUNTS (+15 more)

### Community 31 - "parse_message"
Cohesion: 0.17
Nodes (14): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+6 more)

### Community 32 - "pgp.rs"
Cohesion: 0.11
Nodes (21): pgp_round_trip(), address(), an_unverified_key_is_used_only_when_it_is_the_only_one(), armored(), choose_key(), decrypt(), encrypted_block(), find() (+13 more)

### Community 33 - "compose"
Cohesion: 0.20
Nodes (10): angled(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment, OutgoingMail (+2 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.10
Nodes (20): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+12 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.13
Nodes (37): sameMessage(), useMailActions(), UseMailActionsParams, account(), call(), cancelOutbox(), deleteMail(), diagnose() (+29 more)

### Community 36 - "html.rs"
Cohesion: 0.24
Nodes (8): base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images(), removes_active_content()

### Community 37 - "backendAvailable"
Cohesion: 0.16
Nodes (16): AccountAssistant(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), POP_SERVERS, PROVIDERS (+8 more)

### Community 38 - "types.ts"
Cohesion: 0.11
Nodes (34): ContextMenuProps, FLAG_COLORS, HtmlBody(), page(), policy(), errorText(), InviteCard(), MessageServices (+26 more)

### Community 39 - "react"
Cohesion: 0.15
Nodes (18): Architettura SOLID, react, MailAccount, MacSelectOption, MacSelectProps, MessageList(), Onboarding(), OnboardingResult (+10 more)

### Community 40 - "pop3.rs"
Cohesion: 0.14
Nodes (11): tls_connector(), live_pop(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session (+3 more)

### Community 43 - "MenuBar.tsx"
Cohesion: 0.29
Nodes (10): MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode, MENUS, Commands, fillMenus() (+2 more)

### Community 44 - "ComposeModal.tsx"
Cohesion: 0.17
Nodes (19): lucide-react, ComposeFormatBar(), ComposeFormatBarProps, ComposeModal(), ComposeModalProps, laterOptions(), QUICK_EMOJIS, MailSignature (+11 more)

### Community 45 - "invite.rs"
Cohesion: 0.15
Nodes (18): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+10 more)

### Community 46 - "packageLoader.ts"
Cohesion: 0.22
Nodes (15): MacSelect(), ComposeTab(), FontsTab(), ViewerTab(), GeneralTab(), SignaturesTab(), SettingsModal(), FontPackManifest (+7 more)

### Community 47 - "useMailSync.ts"
Cohesion: 0.33
Nodes (10): applyDelta(), errorText(), INTERVALS_MS, localFields(), Options, useMailSync(), listenMail(), loadMail() (+2 more)

### Community 48 - "McpTab.tsx"
Cohesion: 0.39
Nodes (6): McpTab(), McpTabProps, McpServerConfig, McpTestResult, McpToolInfo, testMcpConnection()

### Community 49 - "storage.ts"
Cohesion: 0.24
Nodes (12): DEFAULT_SETTINGS, usePersistedProfile(), clearProfile(), emptyProfile(), getStore(), inTauri(), loadProfile(), migrate() (+4 more)

### Community 50 - "desktop.rs"
Cohesion: 0.14
Nodes (15): is_from_line(), Launch, launched(), mail_export(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened(), read_eml() (+7 more)

### Community 51 - "types.ts"
Cohesion: 0.20
Nodes (16): Sidebar(), SidebarProps, IconPack, LUCIDE_MAP, SidebarIcon(), SidebarIconProps, TABLER_MAP, MAILBOXES (+8 more)

### Community 53 - "UpdatesTab.tsx"
Cohesion: 0.36
Nodes (7): UpdatesTab(), UpdatesTabProps, APP_VERSION, compareVersions(), findUpdate(), GithubRelease, parseVersion()

### Community 54 - "smtp_transport"
Cohesion: 0.40
Nodes (4): live_smtp_roundtrip(), send_mail(), smtp_transport(), test_smtp()

### Community 55 - "store.rs"
Cohesion: 0.11
Nodes (7): an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job(), SEALED_COLUMNS

### Community 56 - "AccountRef"
Cohesion: 0.38
Nodes (10): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+2 more)

### Community 57 - "MailState"
Cohesion: 0.19
Nodes (10): attachment_parts(), contacts_load(), contacts_save(), Content, mail_content(), mail_forget_password(), mail_load(), mail_outbox() (+2 more)

### Community 58 - "local.rs"
Cohesion: 0.28
Nodes (13): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+5 more)

### Community 59 - "useMenuBar.ts"
Cohesion: 0.35
Nodes (10): @tauri-apps/api, inTauri(), MenuBarMode, MenuView, PREDEFINED, resized(), setStrip(), useHoverMenu() (+2 more)

### Community 60 - "RemoteMessage"
Cohesion: 0.27
Nodes (5): RemoteAttachment, RemoteMessage, inbox(), in_box(), subject()

### Community 61 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 62 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

## Knowledge Gaps
- **6 isolated node(s):** `mail-linux`, `Create`, `Delete`, `Rename`, `Never` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 293 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `oauth.rs`, `pop3.rs`, `lib.rs`, `sync.rs`, `store.rs`, `MailState`, `local.rs`, `RemoteMessage`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `mail-linux`, `Create`, `Delete` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06970128022759602 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `mailBackend.ts`, `backendAvailable`, `rules.ts`, `types.ts`, `MenuBar.tsx`, `ComposeModal.tsx`, `packageLoader.ts`, `useMailSync.ts`, `McpTab.tsx`, `storage.ts`, `types.ts`, `UpdatesTab.tsx`, `useMenuBar.ts`, `useDesktop.ts`, `App.tsx`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `oauth.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.06693877551020408 - nodes in this community are weakly interconnected._
- **Why does `Architettura SOLID` connect `react` to `types.ts`, `rules.ts`, `Open Mail App`, `packageLoader.ts`, `types.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._