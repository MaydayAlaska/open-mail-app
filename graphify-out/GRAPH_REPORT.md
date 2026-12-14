# Graph Report - mail-linux  (2026-12-14)

## Corpus Check
- 112 files · ~107,120 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .xml 3, (none) 2, .desktop 2)

## Summary
- 1186 nodes · 3048 edges · 64 communities (54 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c03dbdcf`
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
- desktop.rs
- release-cleanup.yml
- mailBackend.ts
- html.rs
- AddAccountModal.tsx
- types.ts
- ComposeModal.tsx
- pop3.rs
- MailState
- react
- invite.rs
- SettingsModal
- useMailSync.ts
- SettingsModal.tsx
- useMenuBar.ts
- AccountRef
- extras.rs
- XOauth2
- Endpoint
- profile.rs
- useDesktop.ts
- tauri.macos.conf.json
- spam.ts
- compose
- MenuBar.tsx
- UpdatesTab.tsx
- useOutbox.ts
- backendAvailable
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
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx
- `Architettura SOLID` --references--> `MacSelect()`  [INFERRED]
  README.md → src/components/MacSelect.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx

## Import Cycles
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`

## Communities (64 total, 10 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (40): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^0.460.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.57.0 (+32 more)

### Community 1 - "build-tauri"
Cohesion: 0.20
Nodes (10): needs, permissions, runs-on, env, TAG, jobs, build-tauri, name (+2 more)

### Community 2 - "oauth.rs"
Cohesion: 0.08
Nodes (23): KEY_ENTRY, MAGIC, Vault, find_password(), store_password(), access_token(), allowed(), CACHE (+15 more)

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
Cohesion: 0.21
Nodes (16): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+8 more)

### Community 7 - "Store"
Cohesion: 0.05
Nodes (34): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+26 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.13
Nodes (14): app-id, appstream-compose, command, finish-args, modules, build-commands, buildsystem, name (+6 more)

### Community 10 - "mail.rs"
Cohesion: 0.06
Nodes (12): ATTACHMENT_LIMIT, classifies_folders_by_name(), classify_mailbox(), entry(), forget_password(), INLINE_LIMIT, KEYRING_SERVICE, NET_TIMEOUT (+4 more)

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
Cohesion: 0.19
Nodes (11): check_signed(), mail_store_password(), a_password_only_goes_to_its_servers(), host_key(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted(), password_for(), seal_password() (+3 more)

### Community 26 - "env"
Cohesion: 0.25
Nodes (8): GH_TOKEN, GITHUB_TOKEN, PLATFORM, RELEASE_ID, TARGET, VERSION, VITE_ENABLE_SF_SYMBOLS, env

### Community 27 - "checksums"
Cohesion: 0.29
Nodes (7): if, needs, permissions, runs-on, checksums, attestations, id-token

### Community 29 - "lib.rs"
Cohesion: 0.14
Nodes (19): attachment_names_stay_inside_the_folder(), can_open(), dispatch_outbox(), emit(), is_invisible(), mail_attachment(), mail_outbox_cancel(), mail_outbox_retry() (+11 more)

### Community 30 - "App.tsx"
Cohesion: 0.10
Nodes (33): App(), errorText(), handleWindowControl(), MailApp(), ContextMenu(), MessageList(), MessageViewer(), Onboarding() (+25 more)

### Community 31 - "parse_message"
Cohesion: 0.16
Nodes (15): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+7 more)

### Community 32 - "pgp.rs"
Cohesion: 0.11
Nodes (21): pgp_round_trip(), address(), an_unverified_key_is_used_only_when_it_is_the_only_one(), armored(), choose_key(), decrypt(), encrypted_block(), find() (+13 more)

### Community 33 - "desktop.rs"
Cohesion: 0.16
Nodes (15): is_from_line(), Launch, launched(), mail_export(), mail_import(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened() (+7 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.10
Nodes (20): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+12 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.13
Nodes (36): sameMessage(), useMailActions(), UseMailActionsParams, Attachment, account(), attachmentPdf(), call(), cancelOutbox() (+28 more)

### Community 36 - "html.rs"
Cohesion: 0.22
Nodes (9): sanitize_html(), base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images() (+1 more)

### Community 37 - "AddAccountModal.tsx"
Cohesion: 0.11
Nodes (24): AccountAssistant(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), MailAccount, POP_SERVERS (+16 more)

### Community 38 - "types.ts"
Cohesion: 0.07
Nodes (60): Architettura SOLID, lucide-react, ContextMenuEntry, ContextMenuProps, FLAG_COLORS, HtmlBody(), page(), policy() (+52 more)

### Community 39 - "ComposeModal.tsx"
Cohesion: 0.20
Nodes (17): ComposeFormatBar(), ComposeFormatBarProps, ComposeModal(), ComposeModalProps, laterOptions(), QUICK_EMOJIS, MacSelect(), MailSignature (+9 more)

### Community 40 - "pop3.rs"
Cohesion: 0.14
Nodes (9): tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session, sync() (+1 more)

### Community 43 - "MailState"
Cohesion: 0.18
Nodes (11): attachment_parts(), Content, mail_content(), mail_forget_password(), mail_load(), mail_outbox(), mail_pdf(), mail_store_warning() (+3 more)

### Community 44 - "react"
Cohesion: 0.22
Nodes (13): react, ConditionsEditor(), MacSelectOption, MacSelectProps, AddressList(), JunkTab(), RulesTab(), Condition (+5 more)

### Community 45 - "invite.rs"
Cohesion: 0.15
Nodes (18): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+10 more)

### Community 46 - "SettingsModal"
Cohesion: 0.18
Nodes (15): ComposeTab(), FontsTab(), TabProps, ViewerTab(), GeneralTab(), GeneralTabProps, SettingsModal(), FontPackManifest (+7 more)

### Community 47 - "useMailSync.ts"
Cohesion: 0.33
Nodes (10): applyDelta(), errorText(), INTERVALS_MS, localFields(), Options, useMailSync(), listenMail(), loadMail() (+2 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.21
Nodes (14): McpTab(), McpTabProps, Props, SignaturesTab(), SignaturesTabProps, UpdatesTabProps, MailSettings, TABS (+6 more)

### Community 49 - "useMenuBar.ts"
Cohesion: 0.30
Nodes (10): @tauri-apps/api, inTauri(), MenuBarMode, MenuView, PREDEFINED, resized(), setStrip(), useHoverMenu() (+2 more)

### Community 50 - "AccountRef"
Cohesion: 0.33
Nodes (10): AccountRef, add_message(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync(), mail_transfer() (+2 more)

### Community 51 - "extras.rs"
Cohesion: 0.23
Nodes (10): invite_reply(), oauth_login(), open_protected(), Opened, pgp_open(), deliver(), keeps_sent_copy(), mail_send() (+2 more)

### Community 53 - "Endpoint"
Cohesion: 0.27
Nodes (11): Check, check(), mail_diagnose(), mail_test_connection(), Endpoint, live_smtp_roundtrip(), send_mail(), smtp_transport() (+3 more)

### Community 54 - "profile.rs"
Cohesion: 0.27
Nodes (7): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write()

### Community 55 - "useDesktop.ts"
Cohesion: 0.36
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 58 - "compose"
Cohesion: 0.23
Nodes (8): angled(), build_message(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment, OutgoingMail, sender()

### Community 59 - "MenuBar.tsx"
Cohesion: 0.38
Nodes (8): MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode, MENUS, Commands, shortcutLabel()

### Community 60 - "UpdatesTab.tsx"
Cohesion: 0.39
Nodes (7): UpdatesTab(), APP_VERSION, openLink(), compareVersions(), findUpdate(), GithubRelease, parseVersion()

### Community 61 - "useOutbox.ts"
Cohesion: 0.60
Nodes (4): useOutbox(), listenOutbox(), loadOutbox(), OutboxItem

### Community 62 - "backendAvailable"
Cohesion: 0.48
Nodes (5): ContactsSettings(), useSafePaste(), backendAvailable(), sanitizeHtml(), storePassword()

## Knowledge Gaps
- **7 isolated node(s):** `TAG`, `mail-linux`, `Create`, `Delete`, `Rename` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 312 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `oauth.rs`, `pop3.rs`, `MailState`, `sync.rs`, `lib.rs`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **What connects `TAG`, `mail-linux`, `Create` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.054693877551020405 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `mailBackend.ts`, `AddAccountModal.tsx`, `types.ts`, `ComposeModal.tsx`, `storage.ts`, `SettingsModal`, `useMailSync.ts`, `SettingsModal.tsx`, `useMenuBar.ts`, `useDesktop.ts`, `backendAvailable`, `MenuBar.tsx`, `UpdatesTab.tsx`, `useOutbox.ts`, `App.tsx`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `oauth.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.07862679955703211 - nodes in this community are weakly interconnected._
- **Why does `MailboxId` connect `types.ts` to `mailBackend.ts`, `AddAccountModal.tsx`, `react`, `SettingsModal`, `SettingsModal.tsx`, `sfIcons.ts`, `App.tsx`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._