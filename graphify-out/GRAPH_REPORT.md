# Graph Report - mail-linux  (2026-12-14)

## Corpus Check
- 156 files · ~122,713 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .xml 3, (none) 2, .desktop 2)

## Summary
- 1435 nodes · 3898 edges · 74 communities (64 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 79 edges (avg confidence: 0.78)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `77eb4886`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- build-tauri
- oauth.rs
- csp
- create-release
- with
- desktop.rs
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
- extras.rs
- App.tsx
- parse_message
- pgp.rs
- storage.ts
- release-cleanup.yml
- mailBackend.ts
- html.rs
- AddAccountModal.tsx
- EmailMessage
- ComposeModal.tsx
- pop3.rs
- local.rs
- react
- invite.rs
- useExtendedCommands.ts
- useMailSync.ts
- SettingsModal.tsx
- Delta
- MenuDialogs.tsx
- lib.rs
- XOauth2
- useMenuCommands
- attachments.ts
- useDesktop.ts
- tauri.macos.conf.json
- types.ts
- AttachmentArea.tsx
- Endpoint
- AccountRef
- save_as.rs
- rules.ts
- publish-release.sh
- MessageList.tsx
- categories.ts
- useMenuCommands.ts
- FindBar.tsx
- UpdatesTab.tsx
- compose
- packageLoader.ts
- message_ops.rs
- message.json
- spam.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 85 edges
2. `MailApp()` - 82 edges
3. `react` - 67 edges
4. `EmailMessage` - 51 edges
5. `MailState` - 45 edges
6. `MailSettings` - 43 edges
7. `call()` - 43 edges
8. `Delta` - 42 edges
9. `MailboxId` - 41 edges
10. `MailAccount` - 38 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MacSelect()`  [INFERRED]
  README.md → src/components/MacSelect.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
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

## Communities (74 total, 10 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (40): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^0.460.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.57.0 (+32 more)

### Community 1 - "build-tauri"
Cohesion: 0.20
Nodes (9): permissions, env, TAG, name, on, push, permissions, contents (+1 more)

### Community 2 - "oauth.rs"
Cohesion: 0.07
Nodes (30): KEY_ENTRY, MAGIC, Vault, oauth_login(), mail_store_password(), entry(), find_password(), forget_password() (+22 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (34): app, macOSPrivateApi, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl (+26 more)

### Community 4 - "create-release"
Cohesion: 0.17
Nodes (12): if, outputs, permissions, runs-on, jobs, create-release, plan, matrix (+4 more)

### Community 5 - "with"
Cohesion: 0.12
Nodes (16): with, args, cache, key, name, node-version, path, persist-credentials (+8 more)

### Community 6 - "desktop.rs"
Cohesion: 0.12
Nodes (20): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+12 more)

### Community 7 - "Store"
Cohesion: 0.07
Nodes (15): RemoteMessage, inbox(), an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job() (+7 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.05
Nodes (11): ATTACHMENT_LIMIT, attachment_part(), classifies_folders_by_name(), classify_mailbox(), INLINE_LIMIT, KEYRING_SERVICE, text_header!, NET_TIMEOUT (+3 more)

### Community 11 - "Open Mail App"
Cohesion: 0.05
Nodes (41): Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura, 0.0.10b (+33 more)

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
Cohesion: 0.17
Nodes (33): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+25 more)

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
Cohesion: 0.21
Nodes (9): check_signed(), contacts_fetch(), a_password_only_goes_to_its_servers(), calendar_text(), internal_keyring_entries_are_never_sent(), password_for(), Sealed, signed_boundary() (+1 more)

### Community 26 - "env"
Cohesion: 0.20
Nodes (10): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, VERSION (+2 more)

### Community 27 - "checksums"
Cohesion: 0.29
Nodes (7): if, needs, permissions, runs-on, checksums, attestations, id-token

### Community 29 - "extras.rs"
Cohesion: 0.19
Nodes (11): invite_reply(), open_protected(), Opened, pgp_open(), deliver(), keeps_sent_copy(), mail_outbox(), mail_send() (+3 more)

### Community 30 - "App.tsx"
Cohesion: 0.09
Nodes (41): App(), errorText(), handleWindowControl(), MailApp(), AddAccountModal(), FavoritesBar(), MessageList(), MessageViewer() (+33 more)

### Community 31 - "parse_message"
Cohesion: 0.17
Nodes (15): addr_list(), attachment_kind(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type(), listed_parts() (+7 more)

### Community 32 - "pgp.rs"
Cohesion: 0.08
Nodes (25): enable_spell_checking(), open_message_window(), speak(), stop_speaking(), pgp_round_trip(), address(), an_unverified_key_is_used_only_when_it_is_the_only_one(), armored() (+17 more)

### Community 33 - "storage.ts"
Cohesion: 0.09
Nodes (40): @tauri-apps/api, HelpSearchPanel(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, DEFAULT_SETTINGS (+32 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.10
Nodes (20): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+12 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.15
Nodes (31): RFC-5322, sameMessage(), useMailActions(), useSafePaste(), account(), attachmentPreview(), call(), deleteMail() (+23 more)

### Community 36 - "html.rs"
Cohesion: 0.23
Nodes (10): sanitize_html(), base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images() (+2 more)

### Community 37 - "AddAccountModal.tsx"
Cohesion: 0.14
Nodes (17): AccountAssistant(), AccountAssistantProps, AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), POP_SERVERS, PROVIDERS, RemoveAfter (+9 more)

### Community 38 - "EmailMessage"
Cohesion: 0.18
Nodes (21): AttachmentPreviews, HtmlBody(), page(), policy(), errorText(), InviteCard(), MessageServices, ProtectedBar() (+13 more)

### Community 39 - "ComposeModal.tsx"
Cohesion: 0.11
Nodes (24): lucide-react, ComposeFormatBar(), ComposeFormatBarProps, ComposeModal(), ComposeModalProps, laterOptions(), QUICK_EMOJIS, Onboarding() (+16 more)

### Community 40 - "pop3.rs"
Cohesion: 0.13
Nodes (10): tls_connector(), live_pop(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session (+2 more)

### Community 43 - "local.rs"
Cohesion: 0.24
Nodes (15): folder(), folder_op(), get(), next_id(), prepare(), rewrite(), save_folders(), set_flags() (+7 more)

### Community 44 - "react"
Cohesion: 0.18
Nodes (15): react, CATEGORY_HELP, ExtendedDialogs(), Props, BoxOption, plain(), QuickOpenDialog(), RelatedDialog() (+7 more)

### Community 45 - "invite.rs"
Cohesion: 0.10
Nodes (25): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, date(), event(), ICS (+17 more)

### Community 46 - "useExtendedCommands.ts"
Cohesion: 0.18
Nodes (21): ExtendedDialog, emit(), errorText(), useExtendedCommands(), same(), useHistory(), useTabs(), emlAttachment() (+13 more)

### Community 47 - "useMailSync.ts"
Cohesion: 0.38
Nodes (9): applyDelta(), errorText(), INTERVALS_MS, localFields(), useMailSync(), listenMail(), loadMail(), syncMail() (+1 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.14
Nodes (29): REMOVE_AFTER, MacSelect(), MacSelectOption, MacSelectProps, AccountsTab(), describeStatus(), ComposeTab(), FontsTab() (+21 more)

### Community 49 - "Delta"
Cohesion: 0.22
Nodes (18): Delta, Folder, folder_op(), leaf_name(), list_folders(), rebuild(), refresh_destination(), refresh_folders() (+10 more)

### Community 50 - "MenuDialogs.tsx"
Cohesion: 0.17
Nodes (17): ActivityDialog(), describe(), Check, ConnectionDialog(), DocDialog(), MenuDialogs(), MenuDialogsProps, PreviousRecipientsDialog() (+9 more)

### Community 51 - "lib.rs"
Cohesion: 0.14
Nodes (16): dispatch_outbox(), mail_load(), mail_outbox_cancel(), mail_outbox_retry(), mail_queue(), mail_store_warning(), menu_strip(), prefer_movable_window() (+8 more)

### Community 53 - "useMenuCommands"
Cohesion: 0.22
Nodes (18): compose(), exec(), useMenuCommands(), capitalize(), Direction, editorOf(), exec(), lowerCase() (+10 more)

### Community 54 - "attachments.ts"
Cohesion: 0.23
Nodes (13): Prompt, Attachment, ATTACHMENT_LIMIT, attachmentType(), decodedSize(), formatBytes(), fromFile(), fromRemote() (+5 more)

### Community 55 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "types.ts"
Cohesion: 0.24
Nodes (11): SidebarProps, IconPack, LUCIDE_MAP, SidebarIcon(), SidebarIconProps, TABLER_MAP, MAILBOXES, SF_ICONS (+3 more)

### Community 58 - "AttachmentArea.tsx"
Cohesion: 0.23
Nodes (13): AttachmentArea(), canPreview(), copyPicture(), Icon(), isImage(), Preview(), Props, ContextMenu() (+5 more)

### Community 59 - "Endpoint"
Cohesion: 0.24
Nodes (12): Check, check(), mail_diagnose(), mail_test_connection(), Endpoint, live_smtp_roundtrip(), redirect(), resent() (+4 more)

### Community 60 - "AccountRef"
Cohesion: 0.36
Nodes (11): AccountRef, add_message(), mail_delete(), mail_folder(), mail_forget_password(), mail_save_draft(), mail_set_flags(), mail_sync() (+3 more)

### Community 61 - "save_as.rs"
Cohesion: 0.16
Nodes (14): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), attachment_parts(), can_open(), hand_over(), is_invisible(), mail_attachment() (+6 more)

### Community 62 - "rules.ts"
Cohesion: 0.23
Nodes (10): ConditionsEditor(), inSmart(), Condition, ConditionField, Criteria, FIELDS, MailRule, matches() (+2 more)

### Community 64 - "MessageList.tsx"
Cohesion: 0.38
Nodes (10): ListDetails, MessageListProps, daysBetween(), fullDate(), isToday(), listDateTime(), listLabel(), parse() (+2 more)

### Community 65 - "categories.ts"
Cohesion: 0.40
Nodes (9): CATEGORIES, Category, categoryOf(), isUrgent(), Priority, withPriority(), listView(), ListViewOptions (+1 more)

### Community 66 - "useMenuCommands.ts"
Cohesion: 0.13
Nodes (20): Architettura SOLID, MailAccount, ContextMenuEntry, ContextMenuProps, FLAG_COLORS, MenuDialog, PrefTab, Params (+12 more)

### Community 67 - "FindBar.tsx"
Cohesion: 0.42
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 68 - "UpdatesTab.tsx"
Cohesion: 0.36
Nodes (7): UpdatesTab(), UpdatesTabProps, APP_VERSION, compareVersions(), findUpdate(), GithubRelease, parseVersion()

### Community 69 - "compose"
Cohesion: 0.17
Nodes (12): Content, angled(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment (+4 more)

### Community 70 - "packageLoader.ts"
Cohesion: 0.33
Nodes (8): FontPackManifest, IconPackManifest, parseFontPackage(), parseIconPackZip(), readEntry(), readManifest(), uint8ToDataUrl(), VALID_MAILBOX_IDS

### Community 71 - "message_ops.rs"
Cohesion: 0.39
Nodes (4): emit(), mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

## Knowledge Gaps
- **8 isolated node(s):** `TAG`, `mail-linux`, `Never`, `WhenRemovedFromInbox`, `Create` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 359 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `oauth.rs`, `desktop.rs`, `pop3.rs`, `local.rs`, `Delta`, `lib.rs`, `sync.rs`, `AccountRef`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `MailApp()` (e.g. with `handleWindowControl()` and `fromRemote()`) actually correct?**
  _`MailApp()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TAG`, `mail-linux`, `Never` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.053877551020408164 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `Open Mail App`, `App.tsx`, `storage.ts`, `mailBackend.ts`, `AddAccountModal.tsx`, `EmailMessage`, `ComposeModal.tsx`, `useExtendedCommands.ts`, `useMailSync.ts`, `SettingsModal.tsx`, `MenuDialogs.tsx`, `attachments.ts`, `useDesktop.ts`, `types.ts`, `AttachmentArea.tsx`, `rules.ts`, `MessageList.tsx`, `useMenuCommands.ts`, `FindBar.tsx`, `UpdatesTab.tsx`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `oauth.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.06693877551020408 - nodes in this community are weakly interconnected._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._