# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 213 files · ~160,714 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2176 nodes · 5559 edges · 106 communities (93 shown, 13 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 110 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dc5bf877`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- sender_check.rs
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
- extras.rs
- updater.rs
- contents
- imap.sh
- oauth.rs
- MailApp
- react
- useMailSync.ts
- backendAvailable
- release-cleanup.yml
- mailBackend.ts
- html.rs
- App.tsx
- invite.rs
- Open Mail App
- smtp_limit.rs
- Delta
- compose
- desktop.rs
- ThreadMessage.tsx
- useUpdater.ts
- react
- parse_message
- react
- lib.rs
- extras.rs
- SignaturesTab.tsx
- useExtendedCommands.ts
- MailState
- tauri.macos.conf.json
- App.tsx
- ComposeModal.tsx
- XOauth2
- MenuBar.tsx
- useExtendedCommands
- Endpoint
- Vault
- dependencies
- useDesktop.ts
- IconSetSetting.tsx
- useMenuCommands.ts
- @tauri-apps/api
- linux.rs
- FontSetting.tsx
- crypt.rs
- message.json
- packageLoader.ts
- vite.config.ts
- useMenuBar.ts
- Open Mail App
- contents
- jobs
- FindBar.tsx
- install.sh
- utf7.rs
- scripts
- 0.0.10b
- 0.0.12b
- 0.0.20b
- MailState
- compose
- AppIcon.tsx
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- senderTrust
- useDesktop.ts
- threadKeys
- 0.0.11b
- 0.0.13b
- EmailMessage
- SignaturesTab
- spam.ts
- XOauth2
- attachments.ts

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 125 edges
2. `react` - 94 edges
3. `Store` - 85 edges
4. `EmailMessage` - 65 edges
5. `backendAvailable()` - 58 edges
6. `AppIcon()` - 55 edges
7. `MailSettings` - 52 edges
8. `call()` - 50 edges
9. `MailState` - 45 edges
10. `MailAccount` - 43 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MacSelect()`  [INFERRED]
  README.md → src/components/MacSelect.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts

## Import Cycles
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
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

## Communities (106 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.18
Nodes (14): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, @vitejs/plugin-react@^4.3.4, name (+6 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "sender_check.rs"
Cohesion: 0.07
Nodes (52): a_link_that_names_another_place_is_seen(), archive(), check_sender(), CLAIMS, clean(), COMPANIES, Contact, COUNTERS (+44 more)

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
Cohesion: 0.07
Nodes (15): RemoteMessage, inbox(), an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job() (+7 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.04
Nodes (17): ATTACHMENT_LIMIT, attachment_part(), classifies_folders_by_name(), classify_mailbox(), INLINE_LIMIT, KEYRING_SERVICE, live_smtp_roundtrip(), text_header! (+9 more)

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
Cohesion: 0.05
Nodes (51): enable_spell_checking(), open_message_window(), speak(), stop_speaking(), pgp_round_trip(), a_server_error_is_not_a_success(), answer(), command_line() (+43 more)

### Community 20 - "sync.rs"
Cohesion: 0.17
Nodes (35): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+27 more)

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

### Community 25 - "extras.rs"
Cohesion: 0.23
Nodes (9): check_signed(), a_password_only_goes_to_its_servers(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted(), password_for(), read_password(), Sealed, signed_boundary() (+1 more)

### Community 26 - "updater.rs"
Cohesion: 0.05
Nodes (54): ask(), appimage_entries_are_removed(), command(), open(), outside(), allowed(), is_plain_http(), only_plain_http_asks_for_confirmation() (+46 more)

### Community 27 - "contents"
Cohesion: 0.22
Nodes (9): permissions, permissions, publish, attestations, contents, id-token, needs, permissions (+1 more)

### Community 29 - "oauth.rs"
Cohesion: 0.11
Nodes (27): oauth_cancel(), oauth_login(), oauth_reopen(), access_token(), ACTIVE, ActiveSession, allowed(), CACHE (+19 more)

### Community 30 - "MailApp"
Cohesion: 0.06
Nodes (55): errorText(), handleWindowControl(), MailApp(), addContact(), announce(), composeFrom(), confirmEmpty(), deleteFolder() (+47 more)

### Community 31 - "react"
Cohesion: 0.07
Nodes (40): ActivityDialog(), describe(), ConnectionDialog(), DocDialog(), DocDialogProps, CATEGORY_HELP, ExtendedDialog, ExtendedDialogs() (+32 more)

### Community 32 - "useMailSync.ts"
Cohesion: 0.35
Nodes (10): applyDelta(), connectionKey(), errorText(), INTERVALS_MS, localFields(), useMailSync(), listenMail(), loadMail() (+2 more)

### Community 33 - "backendAvailable"
Cohesion: 0.11
Nodes (24): removeAccount(), handleCancelOauth(), handleCreate(), handleOpenUrl(), handleReopenOauth(), isArubaFreeAddress(), submit(), ContactsSettings() (+16 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.09
Nodes (46): RFC-5322, dropDraft(), handleAttachment(), handleSaveDraft(), handleSend(), importInto(), runDiagnosis(), sameMessage() (+38 more)

### Community 36 - "html.rs"
Cohesion: 0.12
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 37 - "App.tsx"
Cohesion: 0.08
Nodes (29): NO_ICONS, AppIconsProvider, APP_VERSION, ControlsSide, Side, WindowControlsProps, WindowControlsSideProvider, DEFAULT_SETTINGS (+21 more)

### Community 38 - "invite.rs"
Cohesion: 0.15
Nodes (19): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+11 more)

### Community 39 - "Open Mail App"
Cohesion: 0.09
Nodes (21): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura (+13 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.07
Nodes (36): host_key(), tls_connector(), live_pop(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox (+28 more)

### Community 43 - "Delta"
Cohesion: 0.20
Nodes (18): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+10 more)

### Community 44 - "compose"
Cohesion: 0.20
Nodes (10): angled(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), images_in_the_text_travel_as_related_parts_and_come_back(), OutgoingAttachment (+2 more)

### Community 45 - "desktop.rs"
Cohesion: 0.13
Nodes (17): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+9 more)

### Community 46 - "ThreadMessage.tsx"
Cohesion: 0.05
Nodes (52): AttachmentArea(), entries(), events(), AttachmentPreviews, canPreview(), copyPicture(), Icon(), isImage() (+44 more)

### Community 47 - "useUpdater.ts"
Cohesion: 0.16
Nodes (18): UpdatesTab(), UpdatesTabProps, UpdateActions(), UpdateCard(), Options, UpdatePhase, Updater, useUpdater() (+10 more)

### Community 48 - "react"
Cohesion: 0.07
Nodes (48): react, AppIcon(), CustomIcons, ComposeFormatBar(), ComposeFormatBarProps, MacSelect(), MacSelectOption, MacSelectProps (+40 more)

### Community 49 - "parse_message"
Cohesion: 0.34
Nodes (10): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+2 more)

### Community 50 - "react"
Cohesion: 0.12
Nodes (22): compose(), exec(), useMenuCommands(), goTo(), stepBox(), stepUnread(), capitalize(), Direction (+14 more)

### Community 51 - "lib.rs"
Cohesion: 0.11
Nodes (23): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), can_open(), Content, dispatch_outbox(), hand_over(), is_invisible() (+15 more)

### Community 52 - "extras.rs"
Cohesion: 0.15
Nodes (19): Check, check(), invite_reply(), mail_diagnose(), open_protected(), Opened, pgp_open(), deliver() (+11 more)

### Community 53 - "SignaturesTab.tsx"
Cohesion: 0.15
Nodes (20): exec(), SignatureEditor(), addImage(), addLink(), commit(), run(), SignaturesTab(), addSignature() (+12 more)

### Community 54 - "useExtendedCommands.ts"
Cohesion: 0.17
Nodes (18): remind(), Params, Place, same(), useHistory(), CATEGORIES, Category, categoryOf() (+10 more)

### Community 55 - "MailState"
Cohesion: 0.16
Nodes (9): attachment_parts(), mail_forget_password(), mail_preview(), MailState, mail_rebuild(), mail_redirect(), mail_strip_attachments(), choose_and_write() (+1 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "App.tsx"
Cohesion: 0.07
Nodes (44): Props, FavoritesBar(), Props, ListDetails, MessageList(), MessageListProps, MessageViewer(), BoxOption (+36 more)

### Community 58 - "ComposeModal.tsx"
Cohesion: 0.08
Nodes (23): ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), payload(), storeDraft(), triggerSend(), laterOptions() (+15 more)

### Community 60 - "MenuBar.tsx"
Cohesion: 0.10
Nodes (32): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode (+24 more)

### Community 61 - "useExtendedCommands"
Cohesion: 0.11
Nodes (15): emit(), errorText(), useExtendedCommands(), find(), openInWindow(), priority(), readAloud(), redirect() (+7 more)

### Community 62 - "Endpoint"
Cohesion: 0.15
Nodes (18): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+10 more)

### Community 63 - "Vault"
Cohesion: 0.19
Nodes (6): Vault, entry(), find_password(), forget_password(), seal_password(), store_password()

### Community 64 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0 (+5 more)

### Community 65 - "useDesktop.ts"
Cohesion: 0.67
Nodes (3): 0.0.8b, Novità, Sicurezza

### Community 66 - "IconSetSetting.tsx"
Cohesion: 0.23
Nodes (12): BUILTINS, IconSetSetting(), upload(), IconSetSettingProps, preview(), PREVIEW_BOXES, Sidebar(), renderSection() (+4 more)

### Community 67 - "useMenuCommands.ts"
Cohesion: 0.09
Nodes (26): ConditionsEditor(), ContextMenu(), ContextMenuProps, FLAG_COLORS, MenuDialog, SearchToken, PrefTab, SmartMailboxDialog() (+18 more)

### Community 68 - "@tauri-apps/api"
Cohesion: 0.08
Nodes (39): @tauri-apps/api, App(), MessageWindow(), link(), OpenedWindow, Prompt, PromptDialog(), useAutostart() (+31 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.11
Nodes (33): resetAllData(), BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize(), sample() (+25 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "packageLoader.ts"
Cohesion: 0.21
Nodes (10): FontPackManifest, IconMap, IconPackManifest, parseFontPackage(), loadEntry(), readEntry(), readManifest(), uint8ToDataUrl() (+2 more)

### Community 74 - "vite.config.ts"
Cohesion: 0.25
Nodes (3): vite@^6.0.1, vite, pdfAssets()

### Community 75 - "useMenuBar.ts"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "Open Mail App"
Cohesion: 0.34
Nodes (13): Delta, Folder, folder_op(), has_gmail_ext(), leaf_name(), list_folders(), rebuild(), refresh_destination() (+5 more)

### Community 77 - "contents"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 79 - "FindBar.tsx"
Cohesion: 0.36
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 81 - "utf7.rs"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 82 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, start, tauri

### Community 83 - "0.0.10b"
Cohesion: 0.29
Nodes (7): 0.0.10b, Aspetto, Correzioni, Lettura, Menu, Posta, Scrittura

### Community 84 - "0.0.12b"
Cohesion: 0.40
Nodes (5): 0.0.12b, Aspetto, Impostazioni, Lettura, Linux

### Community 85 - "0.0.20b"
Cohesion: 0.40
Nodes (5): 0.0.20b, Area di notifica, Barra laterale, Finestre e allegati, Menu del clic destro

### Community 86 - "MailState"
Cohesion: 0.09
Nodes (31): Architettura SOLID, AccountAssistant(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, MailAccount, POP_SERVERS (+23 more)

### Community 87 - "compose"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 88 - "AppIcon.tsx"
Cohesion: 0.25
Nodes (7): lucide-react@^1.91.0, lucide-react, AppIconProps, APP_ICON_IDS, APP_ICONS, AppIconDef, AppIconId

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

### Community 96 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 97 - "threadKeys"
Cohesion: 0.67
Nodes (3): threadKeys(), node(), own()

### Community 98 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 99 - "0.0.13b"
Cohesion: 0.67
Nodes (3): 0.0.13b, Aggiornamenti, Pacchetti personalizzati

### Community 104 - "EmailMessage"
Cohesion: 0.67
Nodes (3): 0.0.26b, Correzioni, Finestra

### Community 107 - "SignaturesTab"
Cohesion: 0.67
Nodes (3): 0.0.31b, Barra dei menu, Correzioni

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "XOauth2"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

### Community 121 - "attachments.ts"
Cohesion: 0.11
Nodes (28): handleAttachFiles(), ComposeModalProps, QUICK_EMOJIS, MailSignature, useSizeLimit(), beforeCaret(), useSubstitutions(), Attachment (+20 more)

## Knowledge Gaps
- **17 isolated node(s):** `Imitates`, `Mixed`, `SaysOther`, `NotFrom`, `OtherAddress` (+12 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 577 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `react`, `useMailSync.ts`, `backendAvailable`, `mailBackend.ts`, `App.tsx`, `ThreadMessage.tsx`, `useUpdater.ts`, `SignaturesTab.tsx`, `useExtendedCommands.ts`, `App.tsx`, `ComposeModal.tsx`, `MenuBar.tsx`, `dependencies`, `IconSetSetting.tsx`, `useMenuCommands.ts`, `@tauri-apps/api`, `FontSetting.tsx`, `FindBar.tsx`, `MailState`, `useDesktop.ts`, `attachments.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `Imitates`, `Mixed`, `SaysOther` to the rest of the system?**
  _17 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.07080200501253132 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `react`, `useMailSync.ts`, `backendAvailable`, `mailBackend.ts`, `App.tsx`, `ThreadMessage.tsx`, `useUpdater.ts`, `react`, `react`, `useExtendedCommands.ts`, `App.tsx`, `ComposeModal.tsx`, `MenuBar.tsx`, `useExtendedCommands`, `IconSetSetting.tsx`, `useMenuCommands.ts`, `@tauri-apps/api`, `FontSetting.tsx`, `MailState`, `senderTrust`, `useDesktop.ts`, `threadKeys`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `sync.rs`, `smtp_limit.rs`, `Delta`, `lib.rs`, `MailState`, `Vault`, `Open Mail App`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._