# Graph Report - open-mail-app  (2026-12-21)

## Corpus Check
- 209 files · ~157,856 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 364 file(s) not represented in the graph (top: .nib 107, .loctable 81, .rtf 44)
- WARNING: 364 of 815 files seen (45%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 2173 nodes · 5477 edges · 106 communities (87 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 107 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `976d8396`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- backendAvailable
- csp
- create-release
- with
- profile.rs
- Store
- compilerOptions
- com.loris.OpenMailApp.yml
- mail.rs
- CHANGELOG.md
- default.json
- pnpm-workspace.yaml
- mcp.rs
- mail-linux
- sfIcons.ts
- sync.rs
- fake_imap.py
- steps
- prova
- build-tauri
- .parse
- updater.rs
- contents
- imap.sh
- oauth.rs
- MailApp
- Open Mail App
- pop3.rs
- Open Mail App
- release-cleanup.yml
- mailBackend.ts
- html.rs
- WindowControls.tsx
- invite.rs
- ComposeModal
- smtp_limit.rs
- local.rs
- MailboxId
- desktop.rs
- crypt.rs
- DOMUpdate
- AppIcon
- AccountRef
- McpTab
- lib.rs
- extras.rs
- attachment_parts
- useExtendedCommands.ts
- message_ops.rs
- tauri.macos.conf.json
- EmailMessage
- ComposeModal.tsx
- GlobalNodeMap
- useMenuCommands.ts
- storage.ts
- utf7.rs
- pgp.rs
- main.tsx
- 0.0.8b
- ThreadMessage.tsx
- @tauri-apps/api
- linux.rs
- FontSetting.tsx
- compose
- message.json
- rules.ts
- dates.ts
- cleanup
- jobs
- FindBar.tsx
- install.sh
- 0.0.10b
- 0.0.12b
- 0.0.20b
- AddAccountModal.tsx
- env
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- EditingHistoryUtil.js
- ChildListUpdate
- 0.0.11b
- 0.0.13b
- 0.0.21b
- SelectionUpdate
- Obfuscator
- SelectionState
- XOauth2
- 0.0.24b
- 0.0.28b
- spam.ts
- threadKeys
- 0.0.29b

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 119 edges
2. `react` - 90 edges
3. `Store` - 85 edges
4. `EmailMessage` - 59 edges
5. `AppIcon()` - 55 edges
6. `backendAvailable()` - 52 edges
7. `MailSettings` - 51 edges
8. `call()` - 47 edges
9. `MailState` - 45 edges
10. `MailAccount` - 43 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx
- `Architettura SOLID` --references--> `MacSelect()`  [INFERRED]
  README.md → src/components/MacSelect.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `WindowControls()`  [INFERRED]
  README.md → src/components/WindowControls.tsx

## Import Cycles
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/invite.rs -> src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/invite.rs`

## Communities (106 total, 19 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (37): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0 (+29 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "backendAvailable"
Cohesion: 0.12
Nodes (25): @tauri-apps/api, removeAccount(), resetAllData(), ContactsSettings(), update(), Choice, useCloseBehavior(), Shortcuts (+17 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (34): app, macOSPrivateApi, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl (+26 more)

### Community 4 - "create-release"
Cohesion: 0.29
Nodes (7): if, outputs, permissions, runs-on, create-release, release_id, version

### Community 5 - "with"
Cohesion: 0.12
Nodes (16): with, args, cache, key, name, node-version, path, persist-credentials (+8 more)

### Community 6 - "profile.rs"
Cohesion: 0.10
Nodes (23): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write(), ARG (+15 more)

### Community 7 - "Store"
Cohesion: 0.07
Nodes (14): RemoteMessage, an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job(), Location (+6 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.04
Nodes (30): addr_list(), attachment_kind(), ATTACHMENT_LIMIT, attachment_part(), calendar_text(), classifies_folders_by_name(), classify_mailbox(), content_type() (+22 more)

### Community 11 - "CHANGELOG.md"
Cohesion: 0.11
Nodes (17): 0.0.17b, 0.0.19b, 0.0.22b, 0.0.23b, 0.0.25b, 0.0.26b, 0.0.27b, 0.0.30b (+9 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "mcp.rs"
Cohesion: 0.07
Nodes (37): ask(), enable_spell_checking(), open_message_window(), speak(), stop_speaking(), allowed(), is_plain_http(), only_plain_http_asks_for_confirmation() (+29 more)

### Community 20 - "sync.rs"
Cohesion: 0.15
Nodes (48): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+40 more)

### Community 21 - "fake_imap.py"
Cohesion: 0.15
Nodes (7): accept(), args(), Box, serve(), uids(), accept(), serve()

### Community 22 - "steps"
Cohesion: 0.35
Nodes (11): steps, steps, steps, steps, steps, id, if, name (+3 more)

### Community 23 - "prova"
Cohesion: 0.20
Nodes (10): prova, tag, workflow_dispatch, default, description, type, default, description (+2 more)

### Community 24 - "build-tauri"
Cohesion: 0.25
Nodes (8): if, needs, runs-on, strategy, build-tauri, include, fail-fast, matrix

### Community 25 - ".parse"
Cohesion: 0.17
Nodes (13): check_signed(), mail_store_password(), a_password_only_goes_to_its_servers(), entry(), find_password(), internal_keyring_entries_are_never_sent(), password_for(), read_password() (+5 more)

### Community 26 - "updater.rs"
Cohesion: 0.07
Nodes (48): appimage_entries_are_removed(), command(), open(), outside(), an_older_version_is_refused(), another_appimage_is_left_alone(), appimage_is_replaced_in_place(), Asset (+40 more)

### Community 27 - "contents"
Cohesion: 0.22
Nodes (9): permissions, permissions, publish, attestations, contents, id-token, needs, permissions (+1 more)

### Community 29 - "oauth.rs"
Cohesion: 0.10
Nodes (30): oauth_cancel(), oauth_login(), oauth_reopen(), forget_password(), host_key(), access_token(), ACTIVE, ActiveSession (+22 more)

### Community 30 - "MailApp"
Cohesion: 0.05
Nodes (75): errorText(), handleWindowControl(), MailApp(), announce(), composeFrom(), confirmEmpty(), deleteFolder(), deleteRow() (+67 more)

### Community 31 - "Open Mail App"
Cohesion: 0.12
Nodes (22): ActivityDialog(), describe(), Check, ConnectionDialog(), DocDialogProps, MenuDialogs(), MenuDialogsProps, PreviousRecipientsDialog() (+14 more)

### Community 32 - "pop3.rs"
Cohesion: 0.14
Nodes (10): inbox(), live_pop(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session (+2 more)

### Community 33 - "Open Mail App"
Cohesion: 0.09
Nodes (21): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura (+13 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.09
Nodes (49): RFC-5322, dropDraft(), handleSaveDraft(), handleSend(), importInto(), sameMessage(), useMailActions(), applyDelta() (+41 more)

### Community 36 - "html.rs"
Cohesion: 0.12
Nodes (25): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images() (+17 more)

### Community 37 - "WindowControls.tsx"
Cohesion: 0.12
Nodes (18): ListDetails, MessageList(), MessageListProps, MessageViewer(), Onboarding(), Step, SearchBar(), Sidebar() (+10 more)

### Community 38 - "invite.rs"
Cohesion: 0.14
Nodes (19): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+11 more)

### Community 39 - "ComposeModal"
Cohesion: 0.06
Nodes (42): ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), payload(), storeDraft(), triggerSend(), laterOptions() (+34 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.12
Nodes (25): tls_connector(), bad_replies_are_refused(), CACHE, cache_key(), cached(), conversation_with_a_server(), DEFAULT_LIMIT, ehlo() (+17 more)

### Community 43 - "local.rs"
Cohesion: 0.22
Nodes (17): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), rewrite() (+9 more)

### Community 44 - "MailboxId"
Cohesion: 0.15
Nodes (14): DocDialog(), CATEGORY_HELP, ExtendedDialog, ExtendedDialogs(), typing(), Props, BoxOption, plain() (+6 more)

### Community 45 - "desktop.rs"
Cohesion: 0.15
Nodes (19): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+11 more)

### Community 46 - "crypt.rs"
Cohesion: 0.12
Nodes (3): KEY_ENTRY, MAGIC, Vault

### Community 47 - "DOMUpdate"
Cohesion: 0.12
Nodes (3): AttributeUpdate, CharacterDataUpdate, DOMUpdate

### Community 48 - "AppIcon"
Cohesion: 0.08
Nodes (43): react, AppIcon(), AppIconProps, CustomIcons, ComposeFormatBar(), ComposeFormatBarProps, ConditionsEditor(), Props (+35 more)

### Community 49 - "AccountRef"
Cohesion: 0.31
Nodes (11): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+3 more)

### Community 50 - "McpTab"
Cohesion: 0.36
Nodes (7): McpTab(), addServer(), patchServer(), removeServer(), runTest(), updateServers(), testMcpConnection()

### Community 51 - "lib.rs"
Cohesion: 0.11
Nodes (23): attachment_names_stay_inside_the_folder(), can_open(), Content, dispatch_outbox(), mail_content(), mail_forget_password(), mail_load(), mail_outbox_cancel() (+15 more)

### Community 52 - "extras.rs"
Cohesion: 0.18
Nodes (18): Check, check(), invite_reply(), mail_diagnose(), open_protected(), Opened, pgp_open(), deliver() (+10 more)

### Community 53 - "attachment_parts"
Cohesion: 0.24
Nodes (10): demo_attachment(), FILES, attachment_parts(), hand_over(), is_invisible(), mail_attachment(), safe_name(), is_multipart_encrypted() (+2 more)

### Community 54 - "useExtendedCommands.ts"
Cohesion: 0.07
Nodes (42): remind(), Prompt, PromptDialog(), Options, emit(), errorText(), Params, useExtendedCommands() (+34 more)

### Community 55 - "message_ops.rs"
Cohesion: 0.48
Nodes (3): mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "EmailMessage"
Cohesion: 0.11
Nodes (30): Architettura SOLID, ContextMenu(), ContextMenuEntry, ContextMenuProps, FLAG_COLORS, MenuDialog, SearchBarProps, PrefTab (+22 more)

### Community 58 - "ComposeModal.tsx"
Cohesion: 0.14
Nodes (21): handleAttachFiles(), ComposeModalProps, QUICK_EMOJIS, useCleanSignature(), useSizeLimit(), Attachment, ATTACHMENT_LIMIT, attachmentType() (+13 more)

### Community 60 - "useMenuCommands.ts"
Cohesion: 0.06
Nodes (49): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode (+41 more)

### Community 61 - "storage.ts"
Cohesion: 0.21
Nodes (16): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+8 more)

### Community 62 - "utf7.rs"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 63 - "pgp.rs"
Cohesion: 0.12
Nodes (22): pgp_round_trip(), redirect(), resent(), address(), armored(), choose_key(), decrypt(), encrypted_block() (+14 more)

### Community 64 - "main.tsx"
Cohesion: 0.17
Nodes (11): App(), MessageWindow(), link(), OpenedWindow, ThemePreference, useTheme(), Window, openAttachment() (+3 more)

### Community 65 - "0.0.8b"
Cohesion: 0.67
Nodes (3): 0.0.8b, Novità, Sicurezza

### Community 66 - "ThreadMessage.tsx"
Cohesion: 0.07
Nodes (44): AttachmentArea(), entries(), events(), AttachmentPreviews, canPreview(), copyPicture(), Icon(), isImage() (+36 more)

### Community 68 - "@tauri-apps/api"
Cohesion: 0.15
Nodes (19): UpdatesTab(), UpdatesTabProps, APP_VERSION, SettingsModalProps, UpdateActions(), UpdateCard(), Options, UpdatePhase (+11 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.05
Nodes (65): OnboardingProps, TabProps, BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize() (+57 more)

### Community 71 - "compose"
Cohesion: 0.16
Nodes (12): angled(), build_message(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), live_smtp_roundtrip(), OutgoingAttachment, OutgoingMail (+4 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "rules.ts"
Cohesion: 0.13
Nodes (20): addContact(), organize(), SearchToken, inSmart(), useMailFilter(), UseMailFilterParams, MenuState, addressKey() (+12 more)

### Community 74 - "dates.ts"
Cohesion: 0.20
Nodes (17): MessageHeader(), Props, useOutbox(), daysBetween(), fullDate(), headerDate(), isToday(), listDateTime() (+9 more)

### Community 77 - "cleanup"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 79 - "FindBar.tsx"
Cohesion: 0.36
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 83 - "0.0.10b"
Cohesion: 0.29
Nodes (7): 0.0.10b, Aspetto, Correzioni, Lettura, Menu, Posta, Scrittura

### Community 84 - "0.0.12b"
Cohesion: 0.40
Nodes (5): 0.0.12b, Aspetto, Impostazioni, Lettura, Linux

### Community 85 - "0.0.20b"
Cohesion: 0.40
Nodes (5): 0.0.20b, Area di notifica, Barra laterale, Finestre e allegati, Menu del clic destro

### Community 86 - "AddAccountModal.tsx"
Cohesion: 0.08
Nodes (33): AccountAssistant(), handleCancelOauth(), handleCreate(), handleOpenUrl(), handleReopenOauth(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps (+25 more)

### Community 87 - "env"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 89 - "0.0.14b"
Cohesion: 0.50
Nodes (4): 0.0.14b, Aspetto, Linux, Pacchetti personalizzati

### Community 90 - "0.0.15b"
Cohesion: 0.50
Nodes (4): 0.0.15b, Avvio, Finestra, Icone

### Community 91 - "0.0.16b"
Cohesion: 0.50
Nodes (4): 0.0.16b, Aggiornamenti, Area di notifica, Messaggi

### Community 92 - "0.0.18b"
Cohesion: 0.50
Nodes (4): 0.0.18b, Firme, Messaggi, Sicurezza

### Community 93 - "0.0.22"
Cohesion: 0.50
Nodes (4): 0.0.22, App, Posta, Privacy e sicurezza

### Community 94 - "0.0.9b"
Cohesion: 0.50
Nodes (4): 0.0.9b, Demo, Distribuzione, Interfaccia

### Community 98 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 99 - "0.0.13b"
Cohesion: 0.67
Nodes (3): 0.0.13b, Aggiornamenti, Pacchetti personalizzati

### Community 100 - "0.0.21b"
Cohesion: 0.67
Nodes (3): 0.0.21b, Messaggi e interfaccia, Ricezione e sincronizzazione

### Community 111 - "0.0.24b"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "0.0.28b"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

### Community 113 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 115 - "threadKeys"
Cohesion: 0.67
Nodes (3): threadKeys(), node(), own()

### Community 116 - "0.0.29b"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

## Knowledge Gaps
- **9 isolated node(s):** `TAG`, `mail-linux`, `Never`, `WhenRemovedFromInbox`, `Create` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 596 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `AppIcon` to `package.json`, `backendAvailable`, `MailApp`, `Open Mail App`, `mailBackend.ts`, `WindowControls.tsx`, `ComposeModal`, `MailboxId`, `useExtendedCommands.ts`, `EmailMessage`, `ComposeModal.tsx`, `useMenuCommands.ts`, `storage.ts`, `main.tsx`, `ThreadMessage.tsx`, `@tauri-apps/api`, `FontSetting.tsx`, `rules.ts`, `dates.ts`, `FindBar.tsx`, `AddAccountModal.tsx`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `TAG`, `mail-linux`, `Never` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06090808416389812 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `backendAvailable`, `Open Mail App`, `mailBackend.ts`, `WindowControls.tsx`, `ComposeModal`, `MailboxId`, `AppIcon`, `useExtendedCommands.ts`, `EmailMessage`, `useMenuCommands.ts`, `storage.ts`, `main.tsx`, `ThreadMessage.tsx`, `@tauri-apps/api`, `FontSetting.tsx`, `rules.ts`, `dates.ts`, `AddAccountModal.tsx`, `threadKeys`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `backendAvailable` be split into smaller, more focused modules?**
  _Cohesion score 0.12258064516129032 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `pop3.rs`, `local.rs`, `desktop.rs`, `crypt.rs`, `lib.rs`, `sync.rs`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._