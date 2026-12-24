# Graph Report - open-mail-app  (2026-12-24)

## Corpus Check
- 210 files · ~158,316 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 364 file(s) not represented in the graph (top: .nib 107, .loctable 81, .rtf 44)
- WARNING: 364 of 816 files seen (45%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 2184 nodes · 5501 edges · 111 communities (91 shown, 20 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 107 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `718a3625`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- ContactsSettings.tsx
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
- MenuDialogs.tsx
- useMailSync.ts
- pgp.rs
- release-cleanup.yml
- mailBackend.ts
- html.rs
- MessageList.tsx
- invite.rs
- errorText
- smtp_limit.rs
- local.rs
- MailboxId
- desktop.rs
- ThreadMessage.tsx
- DOMUpdate
- react
- AccountRef
- useMenuCommands.ts
- lib.rs
- extras.rs
- store.rs
- useExtendedCommands
- MailState
- tauri.macos.conf.json
- types.ts
- ComposeModal
- GlobalNodeMap
- useMenuBar.ts
- storage.ts
- parse_message
- crypt.rs
- useExtendedCommands.ts
- 0.0.8b
- attachment_parts
- UpdatesTab.tsx
- @tauri-apps/api
- linux.rs
- FontSetting.tsx
- useOutbox.ts
- message.json
- EmailMessage
- useTabs
- 0.0.29b
- sync_folder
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
- SelectionUpdate
- Obfuscator
- 0.0.26b
- utf7.rs
- SelectionState
- 0.0.31b
- XOauth2
- 0.0.24b
- 0.0.28b
- App.tsx
- attachments.ts
- vibrancy.ts

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 122 edges
2. `react` - 90 edges
3. `Store` - 85 edges
4. `EmailMessage` - 60 edges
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

## Communities (111 total, 20 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (36): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0 (+28 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "ContactsSettings.tsx"
Cohesion: 0.22
Nodes (10): removeAccount(), handleCreate(), isArubaFreeAddress(), submit(), ContactsSettings(), update(), fetchContacts(), forgetPassword() (+2 more)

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
Nodes (24): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write(), ARG (+16 more)

### Community 7 - "Store"
Cohesion: 0.09
Nodes (10): RemoteMessage, inbox(), an_unreadable_message_is_not_a_missing_one(), contents_are_encrypted_on_disk(), job(), outbox_sends_once_and_only_when_due(), private_data_replaces_the_old_contacts_entry(), Store (+2 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.04
Nodes (23): angled(), ATTACHMENT_LIMIT, attachment_part(), build_message(), builds_outgoing_message_and_rejects_bad_input(), classifies_folders_by_name(), classify_mailbox(), compose() (+15 more)

### Community 11 - "CHANGELOG.md"
Cohesion: 0.11
Nodes (17): 0.0.17b, 0.0.19b, 0.0.21b, 0.0.22b, 0.0.23b, 0.0.25b, 0.0.27b, 0.0.30b (+9 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "mcp.rs"
Cohesion: 0.06
Nodes (37): ask(), enable_spell_checking(), open_message_window(), speak(), stop_speaking(), allowed(), is_plain_http(), only_plain_http_asks_for_confirmation() (+29 more)

### Community 20 - "sync.rs"
Cohesion: 0.16
Nodes (37): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+29 more)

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
Cohesion: 0.19
Nodes (11): check_signed(), mail_store_password(), a_password_only_goes_to_its_servers(), host_key(), internal_keyring_entries_are_never_sent(), password_for(), read_password(), seal_password() (+3 more)

### Community 26 - "updater.rs"
Cohesion: 0.07
Nodes (48): appimage_entries_are_removed(), command(), open(), outside(), an_older_version_is_refused(), another_appimage_is_left_alone(), appimage_is_replaced_in_place(), Asset (+40 more)

### Community 27 - "contents"
Cohesion: 0.22
Nodes (9): permissions, permissions, publish, attestations, contents, id-token, needs, permissions (+1 more)

### Community 29 - "oauth.rs"
Cohesion: 0.12
Nodes (28): oauth_cancel(), oauth_login(), oauth_reopen(), store_password(), access_token(), ACTIVE, ActiveSession, allowed() (+20 more)

### Community 30 - "MailApp"
Cohesion: 0.09
Nodes (33): handleWindowControl(), MailApp(), addContact(), confirmEmpty(), deleteFolder(), deleteRow(), deleteRows(), flushHeldUnread() (+25 more)

### Community 31 - "MenuDialogs.tsx"
Cohesion: 0.05
Nodes (52): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura (+44 more)

### Community 32 - "useMailSync.ts"
Cohesion: 0.35
Nodes (10): applyDelta(), connectionKey(), errorText(), INTERVALS_MS, localFields(), useMailSync(), listenMail(), loadMail() (+2 more)

### Community 33 - "pgp.rs"
Cohesion: 0.11
Nodes (23): pgp_round_trip(), redirect(), resent(), address(), an_unverified_key_is_used_only_when_it_is_the_only_one(), armored(), choose_key(), decrypt() (+15 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.09
Nodes (52): RFC-5322, Shortcuts, typing(), useDesktop(), useShortcuts(), sameMessage(), useMailActions(), UseMailActionsParams (+44 more)

### Community 36 - "html.rs"
Cohesion: 0.12
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 37 - "MessageList.tsx"
Cohesion: 0.12
Nodes (20): AddAccountModal(), ListDetails, MessageList(), MessageViewer(), Onboarding(), OnboardingProps, OnboardingResult, Step (+12 more)

### Community 38 - "invite.rs"
Cohesion: 0.16
Nodes (18): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, date(), event(), ICS (+10 more)

### Community 39 - "errorText"
Cohesion: 0.15
Nodes (22): errorText(), composeFrom(), dropDraft(), editDraft(), exportBox(), handleAttachment(), handleForward(), forward() (+14 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.07
Nodes (33): tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session, sync() (+25 more)

### Community 43 - "local.rs"
Cohesion: 0.22
Nodes (20): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+12 more)

### Community 44 - "MailboxId"
Cohesion: 0.14
Nodes (15): DocDialog(), CATEGORY_HELP, ExtendedDialog, ExtendedDialogs(), typing(), Props, FavoritesBar(), BoxOption (+7 more)

### Community 45 - "desktop.rs"
Cohesion: 0.17
Nodes (17): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+9 more)

### Community 46 - "ThreadMessage.tsx"
Cohesion: 0.06
Nodes (44): AttachmentArea(), entries(), events(), canPreview(), copyPicture(), Icon(), isImage(), Preview() (+36 more)

### Community 47 - "DOMUpdate"
Cohesion: 0.12
Nodes (3): AttributeUpdate, CharacterDataUpdate, DOMUpdate

### Community 48 - "react"
Cohesion: 0.07
Nodes (55): react, AppIcon(), CustomIcons, ComposeFormatBar(), ComposeFormatBarProps, ComposeModalProps, QUICK_EMOJIS, ConditionsEditor() (+47 more)

### Community 49 - "AccountRef"
Cohesion: 0.31
Nodes (11): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+3 more)

### Community 50 - "useMenuCommands.ts"
Cohesion: 0.12
Nodes (22): compose(), exec(), useMenuCommands(), goTo(), stepBox(), stepUnread(), capitalize(), Direction (+14 more)

### Community 51 - "lib.rs"
Cohesion: 0.13
Nodes (23): attachment_names_stay_inside_the_folder(), can_open(), Content, dispatch_outbox(), hand_over(), is_invisible(), mail_attachment(), mail_content() (+15 more)

### Community 52 - "extras.rs"
Cohesion: 0.15
Nodes (20): Check, check(), contacts_fetch(), invite_reply(), mail_diagnose(), open_protected(), Opened, pgp_open() (+12 more)

### Community 53 - "store.rs"
Cohesion: 0.15
Nodes (5): bytes(), CACHE_VERSION, CANARY, Location, SEALED_COLUMNS

### Community 54 - "useExtendedCommands"
Cohesion: 0.15
Nodes (14): emit(), errorText(), useExtendedCommands(), find(), openInWindow(), priority(), readAloud(), redirect() (+6 more)

### Community 55 - "MailState"
Cohesion: 0.23
Nodes (5): mail_forget_password(), MailState, mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "types.ts"
Cohesion: 0.09
Nodes (38): Architettura SOLID, lucide-react, ContextMenu(), ContextMenuEntry, ContextMenuProps, FLAG_COLORS, MenuDialog, BUILTINS (+30 more)

### Community 58 - "ComposeModal"
Cohesion: 0.06
Nodes (45): ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), payload(), storeDraft(), triggerSend(), laterOptions() (+37 more)

### Community 60 - "useMenuBar.ts"
Cohesion: 0.10
Nodes (32): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode (+24 more)

### Community 61 - "storage.ts"
Cohesion: 0.13
Nodes (26): @tauri-apps/api, useAutostart(), set(), Choice, useCloseBehavior(), usePersistedProfile(), autostartEnabled(), closeWindow() (+18 more)

### Community 62 - "parse_message"
Cohesion: 0.14
Nodes (19): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), images_in_the_text_travel_as_related_parts_and_come_back() (+11 more)

### Community 63 - "crypt.rs"
Cohesion: 0.10
Nodes (6): KEY_ENTRY, MAGIC, Vault, entry(), find_password(), forget_password()

### Community 64 - "useExtendedCommands.ts"
Cohesion: 0.14
Nodes (21): remind(), Prompt, PromptDialog(), Params, Place, same(), useHistory(), CATEGORIES (+13 more)

### Community 65 - "0.0.8b"
Cohesion: 0.67
Nodes (3): 0.0.8b, Novità, Sicurezza

### Community 66 - "attachment_parts"
Cohesion: 0.27
Nodes (6): demo_attachment(), FILES, attachment_parts(), mail_preview(), choose_and_write(), mail_attachment_save_as()

### Community 67 - "UpdatesTab.tsx"
Cohesion: 0.36
Nodes (7): UpdatesTab(), UpdatesTabProps, APP_VERSION, SettingsModalProps, UpdateActions(), UpdateCard(), Updater

### Community 68 - "@tauri-apps/api"
Cohesion: 0.14
Nodes (19): announce(), AccountAssistant(), handleCancelOauth(), handleOpenUrl(), handleReopenOauth(), Options, UpdatePhase, useUpdater() (+11 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.07
Nodes (48): resetAllData(), AppIconProps, BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize() (+40 more)

### Community 71 - "useOutbox.ts"
Cohesion: 0.60
Nodes (4): useOutbox(), listenOutbox(), loadOutbox(), OutboxItem

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "EmailMessage"
Cohesion: 0.12
Nodes (23): AttachmentPreviews, MessageServices, MessageListProps, MessageViewerProps, SearchBar(), SearchBarProps, SearchToken, Props (+15 more)

### Community 75 - "0.0.29b"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "sync_folder"
Cohesion: 0.33
Nodes (10): Folder, folder_op(), has_gmail_ext(), leaf_name(), rebuild(), refresh_destination(), refresh_folders(), sync_all() (+2 more)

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
Cohesion: 0.11
Nodes (24): AccountAssistantProps, AddAccountModalProps, ARUBA_FREE_SERVERS, MailAccount, POP_SERVERS, REMOVE_AFTER, RemoveAfter, AppPasswordGuide() (+16 more)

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

### Community 104 - "0.0.26b"
Cohesion: 0.67
Nodes (3): 0.0.26b, Correzioni, Finestra

### Community 105 - "utf7.rs"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 107 - "0.0.31b"
Cohesion: 0.67
Nodes (3): 0.0.31b, Barra dei menu, Correzioni

### Community 111 - "0.0.24b"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "0.0.28b"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

### Community 115 - "App.tsx"
Cohesion: 0.08
Nodes (28): NO_ICONS, DEFAULT_SETTINGS, DEMO_ACCOUNTS, DEMO_MESSAGES, DEMO_SIGNATURES, loadDemoFile(), SelectionClickEvent, useMessageSelection() (+20 more)

### Community 121 - "attachments.ts"
Cohesion: 0.14
Nodes (22): handleAttachFiles(), useSizeLimit(), Attachment, ATTACHMENT_LIMIT, attachmentType(), decodedSize(), formatBytes(), fromFile() (+14 more)

### Community 122 - "vibrancy.ts"
Cohesion: 0.20
Nodes (10): App(), MessageWindow(), link(), OpenedWindow, ThemePreference, useTheme(), Window, active() (+2 more)

## Knowledge Gaps
- **9 isolated node(s):** `TAG`, `mail-linux`, `Never`, `WhenRemovedFromInbox`, `Create` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 598 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `ContactsSettings.tsx`, `MenuDialogs.tsx`, `useMailSync.ts`, `mailBackend.ts`, `MessageList.tsx`, `MailboxId`, `ThreadMessage.tsx`, `types.ts`, `ComposeModal`, `useMenuBar.ts`, `storage.ts`, `useExtendedCommands.ts`, `UpdatesTab.tsx`, `@tauri-apps/api`, `FontSetting.tsx`, `useOutbox.ts`, `EmailMessage`, `FindBar.tsx`, `AddAccountModal.tsx`, `App.tsx`, `attachments.ts`, `vibrancy.ts`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `TAG`, `mail-linux`, `Never` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06155632984901278 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `ContactsSettings.tsx`, `MenuDialogs.tsx`, `useMailSync.ts`, `mailBackend.ts`, `MessageList.tsx`, `errorText`, `MailboxId`, `ThreadMessage.tsx`, `react`, `useMenuCommands.ts`, `useExtendedCommands`, `types.ts`, `ComposeModal`, `useMenuBar.ts`, `storage.ts`, `useExtendedCommands.ts`, `UpdatesTab.tsx`, `@tauri-apps/api`, `FontSetting.tsx`, `useOutbox.ts`, `EmailMessage`, `App.tsx`, `vibrancy.ts`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `smtp_limit.rs`, `local.rs`, `sync_folder`, `lib.rs`, `sync.rs`, `store.rs`, `MailState`, `crypt.rs`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._