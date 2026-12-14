# Graph Report - mail-linux  (2026-12-14)

## Corpus Check
- 112 files · ~107,298 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .xml 3, (none) 2, .desktop 2)

## Summary
- 1199 nodes · 3064 edges · 60 communities (50 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6fcd760e`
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
- build-tauri
- .parse
- env
- checksums
- imap.sh
- lib.rs
- App.tsx
- parse_message
- pgp.rs
- useMenuBar.ts
- release-cleanup.yml
- mailBackend.ts
- html.rs
- AddAccountModal.tsx
- types.ts
- ComposeModal.tsx
- pop3.rs
- useMailActions.ts
- react
- useOutbox.ts
- packageLoader.ts
- useMailSync.ts
- SettingsModal.tsx
- MenuBar.tsx
- spam.ts
- react
- XOauth2
- extras.rs
- MailAccount
- useDesktop.ts
- tauri.macos.conf.json
- compose
- UpdatesTab.tsx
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
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MacSelect()`  [INFERRED]
  README.md → src/components/MacSelect.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts

## Import Cycles
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`

## Communities (60 total, 10 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (38): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^0.460.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.57.0 (+30 more)

### Community 1 - "build-tauri"
Cohesion: 0.20
Nodes (9): permissions, env, TAG, name, on, push, permissions, contents (+1 more)

### Community 2 - "oauth.rs"
Cohesion: 0.08
Nodes (22): KEY_ENTRY, MAGIC, Vault, store_password(), access_token(), allowed(), CACHE, callback() (+14 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (34): app, macOSPrivateApi, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl (+26 more)

### Community 4 - "create-release"
Cohesion: 0.17
Nodes (12): if, outputs, permissions, runs-on, jobs, create-release, plan, matrix (+4 more)

### Community 5 - "with"
Cohesion: 0.12
Nodes (16): with, args, cache, key, name, node-version, path, persist-credentials (+8 more)

### Community 6 - "storage.ts"
Cohesion: 0.21
Nodes (16): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+8 more)

### Community 7 - "Store"
Cohesion: 0.05
Nodes (33): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+25 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.06
Nodes (16): ATTACHMENT_LIMIT, classifies_folders_by_name(), classify_mailbox(), entry(), find_password(), forget_password(), INLINE_LIMIT, KEYRING_SERVICE (+8 more)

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
Cohesion: 0.06
Nodes (53): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, invite_reply(), date(), event() (+45 more)

### Community 20 - "sync.rs"
Cohesion: 0.12
Nodes (49): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+41 more)

### Community 21 - "fake_imap.py"
Cohesion: 0.15
Nodes (7): accept(), args(), Box, serve(), uids(), accept(), serve()

### Community 22 - "steps"
Cohesion: 0.33
Nodes (10): steps, steps, steps, steps, id, if, name, run (+2 more)

### Community 23 - "tag"
Cohesion: 0.20
Nodes (10): prova, tag, workflow_dispatch, default, description, type, default, description (+2 more)

### Community 24 - "build-tauri"
Cohesion: 0.25
Nodes (8): if, needs, runs-on, strategy, build-tauri, include, fail-fast, matrix

### Community 25 - ".parse"
Cohesion: 0.19
Nodes (11): check_signed(), mail_store_password(), a_password_only_goes_to_its_servers(), calendar_text(), host_key(), internal_keyring_entries_are_never_sent(), password_for(), seal_password() (+3 more)

### Community 26 - "env"
Cohesion: 0.20
Nodes (10): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, VERSION (+2 more)

### Community 27 - "checksums"
Cohesion: 0.29
Nodes (7): if, needs, permissions, runs-on, checksums, attestations, id-token

### Community 29 - "lib.rs"
Cohesion: 0.06
Nodes (60): is_from_line(), Launch, launched(), mail_export(), mail_import(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened() (+52 more)

### Community 30 - "App.tsx"
Cohesion: 0.10
Nodes (29): App(), errorText(), handleWindowControl(), MailApp(), ContextMenu(), Prompt, PromptDialog(), PrefTab (+21 more)

### Community 31 - "parse_message"
Cohesion: 0.18
Nodes (13): addr_list(), attachment_kind(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type(), listed_parts() (+5 more)

### Community 32 - "pgp.rs"
Cohesion: 0.11
Nodes (21): pgp_round_trip(), address(), an_unverified_key_is_used_only_when_it_is_the_only_one(), armored(), choose_key(), decrypt(), encrypted_block(), find() (+13 more)

### Community 33 - "useMenuBar.ts"
Cohesion: 0.35
Nodes (10): @tauri-apps/api, inTauri(), MenuBarMode, MenuView, PREDEFINED, resized(), setStrip(), useHoverMenu() (+2 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.10
Nodes (20): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+12 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.16
Nodes (29): account(), attachmentPdf(), call(), cancelOutbox(), diagnose(), exportMail(), folderOp(), importMail() (+21 more)

### Community 36 - "html.rs"
Cohesion: 0.22
Nodes (9): sanitize_html(), base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images() (+1 more)

### Community 37 - "AddAccountModal.tsx"
Cohesion: 0.18
Nodes (14): AccountAssistant(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), POP_SERVERS, PROVIDERS (+6 more)

### Community 38 - "types.ts"
Cohesion: 0.07
Nodes (56): SOLID, ContextMenuEntry, ContextMenuProps, FLAG_COLORS, HtmlBody(), page(), policy(), errorText() (+48 more)

### Community 39 - "ComposeModal.tsx"
Cohesion: 0.24
Nodes (14): ComposeModal(), ComposeModalProps, laterOptions(), QUICK_EMOJIS, MailSignature, ATTACHMENT_LIMIT, attachmentType(), decodedSize() (+6 more)

### Community 40 - "pop3.rs"
Cohesion: 0.12
Nodes (13): mail_test_connection(), Endpoint, test_imap(), tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never (+5 more)

### Community 43 - "useMailActions.ts"
Cohesion: 0.31
Nodes (9): sameMessage(), useMailActions(), UseMailActionsParams, Attachment, deleteMail(), MailDelta, SendPayload, setMailFlags() (+1 more)

### Community 44 - "react"
Cohesion: 0.22
Nodes (13): ConditionsEditor(), AddressList(), JunkTab(), Props, RulesTab(), SmartMailboxDialog(), Condition, ConditionField (+5 more)

### Community 45 - "useOutbox.ts"
Cohesion: 0.60
Nodes (4): useOutbox(), listenOutbox(), loadOutbox(), OutboxItem

### Community 46 - "packageLoader.ts"
Cohesion: 0.27
Nodes (9): GeneralTab(), GeneralTabProps, FontPackManifest, IconPackManifest, parseIconPackZip(), readEntry(), readManifest(), uint8ToDataUrl() (+1 more)

### Community 47 - "useMailSync.ts"
Cohesion: 0.33
Nodes (10): applyDelta(), errorText(), INTERVALS_MS, localFields(), Options, useMailSync(), listenMail(), loadMail() (+2 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.19
Nodes (18): ComposeTab(), FontsTab(), TabProps, ViewerTab(), ContactsSettings(), McpTab(), McpTabProps, UpdatesTabProps (+10 more)

### Community 49 - "MenuBar.tsx"
Cohesion: 0.29
Nodes (10): MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode, MENUS, Commands, fillMenus() (+2 more)

### Community 50 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 51 - "react"
Cohesion: 0.27
Nodes (9): Architettura SOLID, react, MessageList(), OnboardingProps, Step, WindowControls(), WindowControlsProps, fills() (+1 more)

### Community 53 - "extras.rs"
Cohesion: 0.27
Nodes (9): Check, check(), contacts_fetch(), mail_diagnose(), oauth_login(), open_protected(), Opened, pgp_open() (+1 more)

### Community 54 - "MailAccount"
Cohesion: 0.18
Nodes (16): lucide-react, MailAccount, ComposeFormatBar(), ComposeFormatBarProps, MacSelect(), MacSelectOption, MacSelectProps, OnboardingResult (+8 more)

### Community 55 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 58 - "compose"
Cohesion: 0.19
Nodes (11): angled(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment, OutgoingMail (+3 more)

### Community 60 - "UpdatesTab.tsx"
Cohesion: 0.29
Nodes (9): UpdatesTab(), APP_VERSION, useSafePaste(), backendAvailable(), sanitizeHtml(), compareVersions(), findUpdate(), GithubRelease (+1 more)

## Knowledge Gaps
- **7 isolated node(s):** `mail-linux`, `Create`, `Delete`, `Rename`, `Never` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 321 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `pop3.rs`, `oauth.rs`, `sync.rs`, `lib.rs`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **What connects `mail-linux`, `Create`, `Delete` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05735430157261795 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `useMenuBar.ts`, `AddAccountModal.tsx`, `types.ts`, `ComposeModal.tsx`, `storage.ts`, `useMailActions.ts`, `react`, `useOutbox.ts`, `packageLoader.ts`, `useMailSync.ts`, `SettingsModal.tsx`, `MenuBar.tsx`, `MailAccount`, `useDesktop.ts`, `UpdatesTab.tsx`, `App.tsx`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `oauth.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.07862679955703211 - nodes in this community are weakly interconnected._
- **Why does `Architettura SOLID` connect `react` to `types.ts`, `SettingsModal.tsx`, `Open Mail App`, `MailAccount`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._