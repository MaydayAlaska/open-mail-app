# Graph Report - mail-linux  (2026-12-14)

## Corpus Check
- 101 files · ~104,770 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 2, .desktop 2, .xml 2)

## Summary
- 1089 nodes · 2787 edges · 63 communities (51 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 56 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `35a43490`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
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
- dependencies
- sync.rs
- fake_imap.py
- steps
- tag
- include
- .parse
- env
- checksums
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
- EmailMessage
- types.ts
- pop3.rs
- MenuBar.tsx
- ComposeModal.tsx
- MailAccount
- backendAvailable
- useMailSync.ts
- SettingsModal.tsx
- storage.ts
- MailSettings
- react
- XOauth2
- packageLoader.ts
- UpdatesTab.tsx
- smtp_transport
- spam.ts
- useMenuBar.ts
- useDesktop.ts
- scripts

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
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`

## Communities (63 total, 12 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.15
Nodes (16): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, vite@^6.0.1, @vitejs/plugin-react@^4.3.4 (+8 more)

### Community 1 - "release.yml"
Cohesion: 0.40
Nodes (4): env, TAG, name, permissions

### Community 2 - "oauth.rs"
Cohesion: 0.07
Nodes (29): KEY_ENTRY, MAGIC, Vault, oauth_login(), store_password(), access_token(), allowed(), CACHE (+21 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (33): app, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist (+25 more)

### Community 4 - "build-tauri"
Cohesion: 0.22
Nodes (9): needs, permissions, runs-on, permissions, permissions, build-tauri, attestations, contents (+1 more)

### Community 5 - "with"
Cohesion: 0.18
Nodes (11): with, args, cache, node-version, persist-credentials, ref, releaseId, subject-path (+3 more)

### Community 7 - "Store"
Cohesion: 0.05
Nodes (31): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), save_folders() (+23 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.06
Nodes (12): ATTACHMENT_LIMIT, classifies_folders_by_name(), classify_mailbox(), entry(), find_password(), forget_password(), INLINE_LIMIT, KEYRING_SERVICE (+4 more)

### Community 11 - "Open Mail App"
Cohesion: 0.11
Nodes (17): Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura, Avvio in sviluppo, Build produzione (+9 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "lib.rs"
Cohesion: 0.05
Nodes (73): is_from_line(), Launch, launched(), mail_export(), mail_import(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened() (+65 more)

### Community 19 - "dependencies"
Cohesion: 0.15
Nodes (12): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^0.460.0, react@^18.3.1, react-dom@^18.3.1, @tauri-apps/api@^2.2.0, @tauri-apps/plugin-store@^2.5.1 (+4 more)

### Community 20 - "sync.rs"
Cohesion: 0.15
Nodes (43): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+35 more)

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
Cohesion: 0.21
Nodes (10): check_signed(), a_password_only_goes_to_its_servers(), host_key(), is_multipart_encrypted(), password_for(), read_password(), seal_password(), Sealed (+2 more)

### Community 26 - "env"
Cohesion: 0.29
Nodes (7): GH_TOKEN, GITHUB_TOKEN, PLATFORM, RELEASE_ID, TARGET, VITE_ENABLE_SF_SYMBOLS, env

### Community 27 - "checksums"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, outputs, runs-on, jobs, checksums, create-release (+1 more)

### Community 29 - "html.rs"
Cohesion: 0.24
Nodes (8): base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images(), removes_active_content()

### Community 30 - "App.tsx"
Cohesion: 0.12
Nodes (24): App(), errorText(), handleWindowControl(), MailApp(), ContextMenu(), ContextMenuEntry, ContextMenuProps, FLAG_COLORS (+16 more)

### Community 31 - "parse_message"
Cohesion: 0.17
Nodes (14): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+6 more)

### Community 32 - "pgp.rs"
Cohesion: 0.15
Nodes (16): pgp_round_trip(), address(), armored(), decrypt(), encrypted_block(), find(), gpg(), intact() (+8 more)

### Community 33 - "compose"
Cohesion: 0.19
Nodes (11): angled(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment, OutgoingMail (+3 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.10
Nodes (20): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+12 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.14
Nodes (35): sameMessage(), useMailActions(), account(), call(), cancelOutbox(), deleteMail(), diagnose(), exportMail() (+27 more)

### Community 36 - "invite.rs"
Cohesion: 0.15
Nodes (18): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+10 more)

### Community 37 - "backendAvailable"
Cohesion: 0.14
Nodes (19): AccountAssistant(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), POP_SERVERS, PROVIDERS (+11 more)

### Community 38 - "EmailMessage"
Cohesion: 0.19
Nodes (20): HtmlBody(), page(), policy(), errorText(), InviteCard(), MessageServices, ProtectedBar(), MessageViewer() (+12 more)

### Community 39 - "types.ts"
Cohesion: 0.17
Nodes (18): @tabler/icons-react@^3.57.0, @tabler/icons-react, Sidebar(), SidebarProps, IconPack, LUCIDE_MAP, SidebarIcon(), SidebarIconProps (+10 more)

### Community 40 - "pop3.rs"
Cohesion: 0.13
Nodes (11): tls_connector(), now_ms(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session (+3 more)

### Community 43 - "MenuBar.tsx"
Cohesion: 0.29
Nodes (10): MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode, MENUS, Commands, fillMenus() (+2 more)

### Community 44 - "ComposeModal.tsx"
Cohesion: 0.19
Nodes (17): ComposeFormatBar(), ComposeFormatBarProps, ComposeModal(), ComposeModalProps, laterOptions(), QUICK_EMOJIS, MailSignature, Attachment (+9 more)

### Community 45 - "MailAccount"
Cohesion: 0.13
Nodes (18): Architettura SOLID, lucide-react, MailAccount, MacSelectOption, MacSelectProps, MessageList(), MessageListProps, OnboardingProps (+10 more)

### Community 46 - "backendAvailable"
Cohesion: 0.28
Nodes (12): SearchBar(), SearchBarProps, inSmart(), useMailFilter(), daysBetween(), fullDate(), isToday(), listLabel() (+4 more)

### Community 47 - "useMailSync.ts"
Cohesion: 0.33
Nodes (10): applyDelta(), errorText(), INTERVALS_MS, localFields(), Options, useMailSync(), listenMail(), loadMail() (+2 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.28
Nodes (14): MacSelect(), AccountsTab(), ComposeTab(), FontsTab(), ViewerTab(), ContactsSettings(), GeneralTab(), McpTab() (+6 more)

### Community 49 - "storage.ts"
Cohesion: 0.24
Nodes (12): DEFAULT_SETTINGS, usePersistedProfile(), clearProfile(), emptyProfile(), getStore(), inTauri(), loadProfile(), migrate() (+4 more)

### Community 50 - "MailSettings"
Cohesion: 0.23
Nodes (10): TabProps, GeneralTabProps, McpTabProps, SignaturesTabProps, MailSettings, Contact, McpServerConfig, McpTestResult (+2 more)

### Community 51 - "react"
Cohesion: 0.20
Nodes (14): react, ConditionsEditor(), AddressList(), JunkTab(), Props, SmartMailboxDialog(), Condition, ConditionField (+6 more)

### Community 53 - "packageLoader.ts"
Cohesion: 0.31
Nodes (8): FontPackManifest, IconPackManifest, parseFontPackage(), parseIconPackZip(), readEntry(), readManifest(), uint8ToDataUrl(), VALID_MAILBOX_IDS

### Community 54 - "UpdatesTab.tsx"
Cohesion: 0.36
Nodes (7): UpdatesTab(), UpdatesTabProps, APP_VERSION, compareVersions(), findUpdate(), GithubRelease, parseVersion()

### Community 55 - "smtp_transport"
Cohesion: 0.50
Nodes (3): live_smtp_roundtrip(), smtp_transport(), test_smtp()

### Community 56 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 57 - "useMenuBar.ts"
Cohesion: 0.35
Nodes (10): @tauri-apps/api, inTauri(), MenuBarMode, MenuView, PREDEFINED, resized(), setStrip(), useHoverMenu() (+2 more)

### Community 58 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 59 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, start, tauri

## Knowledge Gaps
- **6 isolated node(s):** `mail-linux`, `Never`, `WhenRemovedFromInbox`, `Create`, `Delete` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 288 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `pop3.rs`, `oauth.rs`, `sync.rs`, `lib.rs`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **What connects `mail-linux`, `Never`, `WhenRemovedFromInbox` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.14619883040935672 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `dependencies`, `App.tsx`, `mailBackend.ts`, `backendAvailable`, `EmailMessage`, `types.ts`, `MenuBar.tsx`, `ComposeModal.tsx`, `MailAccount`, `backendAvailable`, `useMailSync.ts`, `SettingsModal.tsx`, `storage.ts`, `MailSettings`, `packageLoader.ts`, `UpdatesTab.tsx`, `useMenuBar.ts`, `useDesktop.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `oauth.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.06509803921568627 - nodes in this community are weakly interconnected._
- **Why does `MailState` connect `lib.rs` to `Store`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._