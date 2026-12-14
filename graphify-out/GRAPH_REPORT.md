# Graph Report - mail-linux  (2026-12-14)

## Corpus Check
- 103 files · ~106,206 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .xml 3, (none) 2, .desktop 2)

## Summary
- 1111 nodes · 2824 edges · 67 communities (54 shown, 13 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.78)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `44764430`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- oauth.rs
- csp
- build-tauri
- with
- MailSettings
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
- EmailMessage
- lucide-react
- pop3.rs
- useMailFilter.ts
- ComposeModal.tsx
- invite.rs
- MailSettings
- useMailSync.ts
- storage.ts
- desktop.rs
- types.ts
- XOauth2
- react
- smtp_transport
- store.rs
- AccountRef
- MailState
- local.rs
- MailAccount
- RemoteMessage
- useDesktop.ts
- spam.ts
- packageLoader.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 82 edges
2. `MailApp()` - 62 edges
3. `react` - 42 edges
4. `Delta` - 37 edges
5. `MailState` - 37 edges
6. `call()` - 33 edges
7. `EmailMessage` - 32 edges
8. `MailSettings` - 29 edges
9. `AccountRef` - 29 edges
10. `MacSelect()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts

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
Nodes (29): KEY_ENTRY, MAGIC, Vault, find_password(), store_password(), access_token(), allowed(), CACHE (+21 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (33): app, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist (+25 more)

### Community 4 - "build-tauri"
Cohesion: 0.22
Nodes (9): needs, permissions, runs-on, permissions, permissions, build-tauri, attestations, contents (+1 more)

### Community 5 - "with"
Cohesion: 0.18
Nodes (11): with, args, cache, node-version, persist-credentials, ref, releaseId, subject-path (+3 more)

### Community 6 - "MailSettings"
Cohesion: 0.33
Nodes (8): TabProps, McpTab(), McpTabProps, MailSettings, McpServerConfig, McpTestResult, McpToolInfo, testMcpConnection()

### Community 7 - "Store"
Cohesion: 0.11
Nodes (3): Item, Location, Store

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.06
Nodes (13): ATTACHMENT_LIMIT, classifies_folders_by_name(), classify_mailbox(), entry(), forget_password(), INLINE_LIMIT, KEYRING_SERVICE, NET_TIMEOUT (+5 more)

### Community 11 - "Open Mail App"
Cohesion: 0.10
Nodes (18): Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, Struttura, Avvio in sviluppo, Build produzione (+10 more)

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
Cohesion: 0.15
Nodes (44): mail_import(), imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT (+36 more)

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
Nodes (10): a_password_only_goes_to_its_servers(), calendar_text(), host_key(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted(), password_for(), seal_password(), Sealed (+2 more)

### Community 26 - "env"
Cohesion: 0.29
Nodes (7): GH_TOKEN, GITHUB_TOKEN, PLATFORM, RELEASE_ID, TARGET, VITE_ENABLE_SF_SYMBOLS, env

### Community 27 - "checksums"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, outputs, runs-on, jobs, checksums, create-release (+1 more)

### Community 29 - "extras.rs"
Cohesion: 0.12
Nodes (19): Check, check(), check_signed(), contacts_fetch(), invite_reply(), mail_diagnose(), open_protected(), Opened (+11 more)

### Community 30 - "App.tsx"
Cohesion: 0.09
Nodes (24): SOLID, App(), errorText(), handleWindowControl(), ContextMenu(), ContextMenuEntry, ContextMenuProps, FLAG_COLORS (+16 more)

### Community 31 - "parse_message"
Cohesion: 0.18
Nodes (13): addr_list(), attachment_kind(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type(), listed_parts() (+5 more)

### Community 32 - "pgp.rs"
Cohesion: 0.11
Nodes (21): pgp_round_trip(), address(), an_unverified_key_is_used_only_when_it_is_the_only_one(), armored(), choose_key(), decrypt(), encrypted_block(), find() (+13 more)

### Community 33 - "compose"
Cohesion: 0.19
Nodes (11): angled(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment, OutgoingMail (+3 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.10
Nodes (20): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+12 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.16
Nodes (36): MailApp(), sameMessage(), useMailActions(), UseMailActionsParams, account(), call(), cancelOutbox(), deleteMail() (+28 more)

### Community 36 - "html.rs"
Cohesion: 0.24
Nodes (8): base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images(), removes_active_content()

### Community 37 - "backendAvailable"
Cohesion: 0.20
Nodes (13): AccountAssistant(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), POP_SERVERS, PROVIDERS (+5 more)

### Community 38 - "EmailMessage"
Cohesion: 0.20
Nodes (19): HtmlBody(), page(), policy(), errorText(), InviteCard(), MessageServices, ProtectedBar(), MessageListProps (+11 more)

### Community 39 - "lucide-react"
Cohesion: 0.20
Nodes (12): Architettura SOLID, lucide-react, react, MacSelectOption, MacSelectProps, MessageList(), Onboarding(), OnboardingProps (+4 more)

### Community 40 - "pop3.rs"
Cohesion: 0.13
Nodes (10): tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session, sync() (+2 more)

### Community 43 - "useMailFilter.ts"
Cohesion: 0.19
Nodes (17): SearchBar(), SearchBarProps, inSmart(), useMailFilter(), useOutbox(), daysBetween(), fullDate(), isToday() (+9 more)

### Community 44 - "ComposeModal.tsx"
Cohesion: 0.19
Nodes (17): ComposeFormatBar(), ComposeFormatBarProps, ComposeModal(), ComposeModalProps, laterOptions(), QUICK_EMOJIS, MailSignature, Attachment (+9 more)

### Community 45 - "invite.rs"
Cohesion: 0.17
Nodes (17): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, date(), event(), ICS (+9 more)

### Community 46 - "MailSettings"
Cohesion: 0.21
Nodes (12): ContactsSettings(), UpdatesTab(), UpdatesTabProps, APP_VERSION, useSafePaste(), backendAvailable(), fetchContacts(), sanitizeHtml() (+4 more)

### Community 47 - "useMailSync.ts"
Cohesion: 0.33
Nodes (10): applyDelta(), errorText(), INTERVALS_MS, localFields(), Options, useMailSync(), listenMail(), loadMail() (+2 more)

### Community 49 - "storage.ts"
Cohesion: 0.09
Nodes (35): @tauri-apps/api, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, DEFAULT_SETTINGS, MenuNode, MENUS (+27 more)

### Community 50 - "desktop.rs"
Cohesion: 0.14
Nodes (15): is_from_line(), Launch, launched(), mail_export(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened(), read_eml() (+7 more)

### Community 51 - "types.ts"
Cohesion: 0.16
Nodes (20): Sidebar(), SidebarProps, IconPack, LUCIDE_MAP, SidebarIcon(), SidebarIconProps, TABLER_MAP, MAILBOXES (+12 more)

### Community 53 - "react"
Cohesion: 0.22
Nodes (13): ConditionsEditor(), AddressList(), JunkTab(), Props, RulesTab(), SmartMailboxDialog(), Condition, ConditionField (+5 more)

### Community 54 - "smtp_transport"
Cohesion: 0.50
Nodes (3): live_smtp_roundtrip(), smtp_transport(), test_smtp()

### Community 55 - "store.rs"
Cohesion: 0.13
Nodes (9): an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job(), outbox_sends_once_and_only_when_due(), private_data_replaces_the_old_contacts_entry() (+1 more)

### Community 56 - "AccountRef"
Cohesion: 0.38
Nodes (10): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+2 more)

### Community 57 - "MailState"
Cohesion: 0.19
Nodes (10): attachment_parts(), Content, mail_content(), mail_forget_password(), mail_load(), mail_outbox(), mail_store_warning(), MailState (+2 more)

### Community 58 - "local.rs"
Cohesion: 0.20
Nodes (18): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+10 more)

### Community 59 - "MailAccount"
Cohesion: 0.23
Nodes (12): MailAccount, AccountsTab(), AccountsTabProps, describeStatus(), SignaturesTabProps, PrefTab, SettingsModalProps, TABS (+4 more)

### Community 60 - "RemoteMessage"
Cohesion: 0.36
Nodes (4): RemoteMessage, inbox(), in_box(), subject()

### Community 61 - "useDesktop.ts"
Cohesion: 0.36
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 62 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 64 - "packageLoader.ts"
Cohesion: 0.20
Nodes (16): MacSelect(), ComposeTab(), FontsTab(), ViewerTab(), GeneralTab(), GeneralTabProps, SignaturesTab(), SettingsModal() (+8 more)

## Knowledge Gaps
- **6 isolated node(s):** `mail-linux`, `Never`, `WhenRemovedFromInbox`, `Create`, `Delete` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 296 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `oauth.rs`, `pop3.rs`, `lib.rs`, `sync.rs`, `store.rs`, `MailState`, `local.rs`, `RemoteMessage`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `mail-linux`, `Never`, `WhenRemovedFromInbox` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06970128022759602 - nodes in this community are weakly interconnected._
- **Why does `react` connect `lucide-react` to `package.json`, `packageLoader.ts`, `mailBackend.ts`, `backendAvailable`, `EmailMessage`, `MailSettings`, `useMailFilter.ts`, `ComposeModal.tsx`, `MailSettings`, `useMailSync.ts`, `storage.ts`, `types.ts`, `react`, `MailAccount`, `useDesktop.ts`, `App.tsx`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `oauth.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.06509803921568627 - nodes in this community are weakly interconnected._
- **Why does `MailState` connect `MailState` to `Store`, `lib.rs`, `desktop.rs`, `sync.rs`, `AccountRef`, `extras.rs`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._