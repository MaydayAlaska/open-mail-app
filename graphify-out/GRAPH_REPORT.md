# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 210 files · ~159,118 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2143 nodes · 5466 edges · 109 communities (99 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 108 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `106d071d`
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
- useExtendedCommands
- attachments.ts
- release-cleanup.yml
- mailBackend.ts
- html.rs
- AddAccountModal.tsx
- invite.rs
- Open Mail App
- smtp_limit.rs
- Delta
- react
- desktop.rs
- App.tsx
- AttachmentArea.tsx
- SettingsModal.tsx
- parse_message
- react
- lib.rs
- extras.rs
- SignaturesTab.tsx
- MailSettings
- useMenuCommands
- tauri.macos.conf.json
- types.ts
- ComposeModal.tsx
- MessageList.tsx
- MenuBar.tsx
- storage.ts
- Endpoint
- pgp.rs
- MessageWindow.tsx
- useDesktop.ts
- AttachmentArea.tsx
- EmailMessage
- @tauri-apps/api
- linux.rs
- FontSetting.tsx
- McpTab.tsx
- message.json
- MessageViewer.tsx
- desktop_extras.rs
- useMenuBar.ts
- Open Mail App
- contents
- jobs
- FindBar.tsx
- install.sh
- useBodyImage.ts
- Endpoint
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
- WindowControls.tsx
- useDesktop.ts
- threadKeys
- 0.0.11b
- 0.0.13b
- EmailMessage
- 0.0.26b
- SignaturesTab
- spam.ts
- XOauth2
- App.tsx
- attachments.ts
- MessageWindow.tsx

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 123 edges
2. `react` - 92 edges
3. `Store` - 85 edges
4. `EmailMessage` - 61 edges
5. `backendAvailable()` - 56 edges
6. `AppIcon()` - 55 edges
7. `MailSettings` - 51 edges
8. `call()` - 49 edges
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
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/invite.rs -> src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/invite.rs`

## Communities (109 total, 10 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (36): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0 (+28 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "sender_check.rs"
Cohesion: 0.09
Nodes (37): a_link_that_names_another_place_is_seen(), check_sender(), CLAIMS, clean(), COMPANIES, COUNTERS, Doubt, doubt() (+29 more)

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
Nodes (15): RemoteMessage, inbox(), an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job() (+7 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.04
Nodes (23): angled(), ATTACHMENT_LIMIT, attachment_part(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), classifies_folders_by_name(), classify_mailbox() (+15 more)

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
Cohesion: 0.13
Nodes (27): a_server_error_is_not_a_success(), answer(), command_line(), commands_are_shown_whole(), endpoint(), event_answer(), http(), http_keeps_the_session_and_reads_event_streams() (+19 more)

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

### Community 25 - "extras.rs"
Cohesion: 0.16
Nodes (14): check_signed(), mail_store_password(), a_password_only_goes_to_its_servers(), entry(), find_password(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted(), password_for() (+6 more)

### Community 26 - "updater.rs"
Cohesion: 0.05
Nodes (54): ask(), appimage_entries_are_removed(), command(), open(), outside(), allowed(), is_plain_http(), only_plain_http_asks_for_confirmation() (+46 more)

### Community 27 - "contents"
Cohesion: 0.22
Nodes (9): permissions, permissions, publish, attestations, contents, id-token, needs, permissions (+1 more)

### Community 29 - "oauth.rs"
Cohesion: 0.13
Nodes (26): oauth_cancel(), oauth_login(), forget_password(), access_token(), ACTIVE, ActiveSession, allowed(), CACHE (+18 more)

### Community 30 - "MailApp"
Cohesion: 0.07
Nodes (51): errorText(), MailApp(), addContact(), announce(), composeFrom(), confirmEmpty(), deleteFolder(), deleteRow() (+43 more)

### Community 31 - "react"
Cohesion: 0.12
Nodes (25): react, ActivityDialog(), describe(), Check, ConnectionDialog(), DocDialogProps, MenuDialogs(), MenuDialogsProps (+17 more)

### Community 32 - "useExtendedCommands"
Cohesion: 0.18
Nodes (16): REMOVE_AFTER, AccountsTab(), runDiagnosis(), AccountsTabProps, describeStatus(), applyDelta(), connectionKey(), errorText() (+8 more)

### Community 33 - "attachments.ts"
Cohesion: 0.13
Nodes (19): pgp_round_trip(), armored(), choose_key(), decrypt(), encrypted_block(), find(), gpg(), intact() (+11 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.14
Nodes (35): RFC-5322, handleSend(), sameMessage(), useMailActions(), account(), attachmentPreview(), call(), deleteMail() (+27 more)

### Community 36 - "html.rs"
Cohesion: 0.12
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 37 - "AddAccountModal.tsx"
Cohesion: 0.14
Nodes (19): AppIcon(), ComposeFormatBar(), ComposeFormatBarProps, MacSelect(), MacSelectOption, MacSelectProps, MessageList(), MessageViewer() (+11 more)

### Community 38 - "invite.rs"
Cohesion: 0.17
Nodes (18): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, date(), event(), ICS (+10 more)

### Community 39 - "Open Mail App"
Cohesion: 0.09
Nodes (21): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura (+13 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.07
Nodes (36): host_key(), tls_connector(), live_pop(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox (+28 more)

### Community 43 - "Delta"
Cohesion: 0.21
Nodes (20): mail_import(), append(), delete(), folder(), folder_op(), get(), next_id(), prepare() (+12 more)

### Community 44 - "react"
Cohesion: 0.16
Nodes (13): DocDialog(), CATEGORY_HELP, ExtendedDialog, ExtendedDialogs(), typing(), Props, BoxOption, plain() (+5 more)

### Community 45 - "desktop.rs"
Cohesion: 0.16
Nodes (17): is_from_line(), Launch, launched(), mail_export(), mail_source(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened() (+9 more)

### Community 46 - "App.tsx"
Cohesion: 0.10
Nodes (30): ContentSchemeButton(), Props, darken(), flip(), HtmlBody(), wire(), light(), page() (+22 more)

### Community 47 - "AttachmentArea.tsx"
Cohesion: 0.14
Nodes (15): AttachmentArea(), entries(), events(), canPreview(), copyPicture(), Icon(), isImage(), Preview() (+7 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.09
Nodes (31): ConditionsEditor(), ComposeTab(), FontsTab(), TabProps, ViewerTab(), ContactsSettings(), AddressList(), JunkTab() (+23 more)

### Community 49 - "parse_message"
Cohesion: 0.34
Nodes (10): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+2 more)

### Community 50 - "react"
Cohesion: 0.12
Nodes (22): compose(), exec(), useMenuCommands(), goTo(), stepBox(), stepUnread(), capitalize(), Direction (+14 more)

### Community 51 - "lib.rs"
Cohesion: 0.10
Nodes (25): Content, deliver(), dispatch_outbox(), keeps_sent_copy(), mail_content(), mail_load(), mail_outbox(), mail_outbox_cancel() (+17 more)

### Community 52 - "extras.rs"
Cohesion: 0.26
Nodes (10): Check, check(), contacts_fetch(), invite_reply(), mail_diagnose(), oauth_reopen(), open_protected(), Opened (+2 more)

### Community 53 - "SignaturesTab.tsx"
Cohesion: 0.16
Nodes (20): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+12 more)

### Community 54 - "MailSettings"
Cohesion: 0.09
Nodes (23): emit(), errorText(), useExtendedCommands(), find(), openInWindow(), priority(), readAloud(), redirect() (+15 more)

### Community 55 - "useMenuCommands"
Cohesion: 0.26
Nodes (5): mail_forget_password(), MailState, mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "types.ts"
Cohesion: 0.10
Nodes (32): Architettura SOLID, ContextMenuEntry, ContextMenuProps, FLAG_COLORS, MenuDialog, BUILTINS, IconSetSettingProps, preview() (+24 more)

### Community 58 - "ComposeModal.tsx"
Cohesion: 0.10
Nodes (21): ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), payload(), storeDraft(), triggerSend(), laterOptions() (+13 more)

### Community 59 - "MessageList.tsx"
Cohesion: 0.21
Nodes (17): ListDetails, RelatedDialog(), inSmart(), useMailFilter(), UseMailFilterParams, daysBetween(), fullDate(), headerDate() (+9 more)

### Community 60 - "MenuBar.tsx"
Cohesion: 0.06
Nodes (49): @tauri-apps/api, resetAllData(), HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel() (+41 more)

### Community 61 - "storage.ts"
Cohesion: 0.22
Nodes (15): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+7 more)

### Community 62 - "Endpoint"
Cohesion: 0.15
Nodes (18): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+10 more)

### Community 63 - "pgp.rs"
Cohesion: 0.12
Nodes (3): KEY_ENTRY, MAGIC, Vault

### Community 64 - "MessageWindow.tsx"
Cohesion: 0.13
Nodes (21): remind(), ComposeModalProps, Place, same(), useHistory(), CATEGORIES, Category, categoryOf() (+13 more)

### Community 65 - "useDesktop.ts"
Cohesion: 0.67
Nodes (3): 0.0.8b, Novità, Sicurezza

### Community 66 - "AttachmentArea.tsx"
Cohesion: 0.23
Nodes (11): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), attachment_parts(), can_open(), hand_over(), is_invisible(), mail_attachment() (+3 more)

### Community 67 - "EmailMessage"
Cohesion: 0.14
Nodes (19): MailAccount, MessageHeader(), Props, MessageListProps, OpenedWindow, SearchBarProps, SignaturesTabProps, SettingsModalProps (+11 more)

### Community 68 - "@tauri-apps/api"
Cohesion: 0.15
Nodes (18): UpdatesTab(), UpdatesTabProps, APP_VERSION, UpdateActions(), UpdateCard(), Options, UpdatePhase, Updater (+10 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.07
Nodes (47): BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize(), sample(), IconSetSetting() (+39 more)

### Community 71 - "McpTab.tsx"
Cohesion: 0.22
Nodes (11): McpTab(), addServer(), patchServer(), removeServer(), runTest(), updateServers(), McpTabProps, McpServerConfig (+3 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "MessageViewer.tsx"
Cohesion: 0.29
Nodes (8): AttachmentPreviews, MessageServices, MessageViewerProps, SearchBar(), SearchToken, Props, FollowLink, ContentScheme

### Community 74 - "desktop_extras.rs"
Cohesion: 0.21
Nodes (4): enable_spell_checking(), open_message_window(), speak(), stop_speaking()

### Community 75 - "useMenuBar.ts"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "Open Mail App"
Cohesion: 0.33
Nodes (10): Folder, folder_op(), has_gmail_ext(), leaf_name(), rebuild(), refresh_destination(), refresh_folders(), sync_all() (+2 more)

### Community 77 - "contents"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 79 - "FindBar.tsx"
Cohesion: 0.36
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 81 - "useBodyImage.ts"
Cohesion: 0.26
Nodes (10): isImageFile(), MAX_BODY_IMAGE_BYTES, naturalWidth(), useBodyImage(), useSafePaste(), imageIn(), insert(), onDrop() (+2 more)

### Community 82 - "Endpoint"
Cohesion: 0.27
Nodes (9): mail_test_connection(), Endpoint, live_smtp_roundtrip(), redirect(), resent(), smtp_transport(), test_imap(), test_smtp() (+1 more)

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
Cohesion: 0.07
Nodes (34): removeAccount(), AccountAssistant(), handleCancelOauth(), handleCreate(), handleOpenUrl(), handleReopenOauth(), AccountAssistantProps, AddAccountModal() (+26 more)

### Community 87 - "compose"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 88 - "AppIcon.tsx"
Cohesion: 0.36
Nodes (7): lucide-react, AppIconProps, AppIconsProvider, CustomIcons, APP_ICONS, AppIconDef, AppIconId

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

### Community 95 - "WindowControls.tsx"
Cohesion: 0.31
Nodes (7): ControlsSide, Side, WindowControlsProps, WindowControlsSideProvider, fills(), inTauri(), useMaximized()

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

### Community 105 - "0.0.26b"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 107 - "SignaturesTab"
Cohesion: 0.67
Nodes (3): 0.0.31b, Barra dei menu, Correzioni

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "XOauth2"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

### Community 115 - "App.tsx"
Cohesion: 0.09
Nodes (29): handleWindowControl(), handleLink(), NO_ICONS, FavoritesBar(), DEMO_ACCOUNTS, DEMO_MESSAGES, DEMO_SIGNATURES, loadDemoFile() (+21 more)

### Community 121 - "attachments.ts"
Cohesion: 0.21
Nodes (15): handleAttachFiles(), ATTACHMENT_LIMIT, attachmentType(), decodedSize(), formatBytes(), fromFile(), fromRemote(), readBase64() (+7 more)

### Community 122 - "MessageWindow.tsx"
Cohesion: 0.17
Nodes (13): App(), MessageWindow(), Prompt, PromptDialog(), useSafeLinks(), ThemePreference, useTheme(), Window (+5 more)

## Knowledge Gaps
- **15 isolated node(s):** `TAG`, `mail-linux`, `Imitates`, `Mixed`, `NotFrom` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 572 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `useExtendedCommands`, `mailBackend.ts`, `AddAccountModal.tsx`, `react`, `App.tsx`, `AttachmentArea.tsx`, `SettingsModal.tsx`, `SignaturesTab.tsx`, `MailSettings`, `types.ts`, `ComposeModal.tsx`, `MessageList.tsx`, `MenuBar.tsx`, `storage.ts`, `MessageWindow.tsx`, `EmailMessage`, `@tauri-apps/api`, `FontSetting.tsx`, `McpTab.tsx`, `MessageViewer.tsx`, `FindBar.tsx`, `useBodyImage.ts`, `MailState`, `AppIcon.tsx`, `WindowControls.tsx`, `useDesktop.ts`, `App.tsx`, `MessageWindow.tsx`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **What connects `TAG`, `mail-linux`, `Imitates` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06155632984901278 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `react`, `useExtendedCommands`, `mailBackend.ts`, `AddAccountModal.tsx`, `react`, `App.tsx`, `AttachmentArea.tsx`, `SettingsModal.tsx`, `react`, `MailSettings`, `types.ts`, `ComposeModal.tsx`, `MessageList.tsx`, `MenuBar.tsx`, `storage.ts`, `MessageWindow.tsx`, `@tauri-apps/api`, `FontSetting.tsx`, `MailState`, `AppIcon.tsx`, `WindowControls.tsx`, `useDesktop.ts`, `threadKeys`, `App.tsx`, `MessageWindow.tsx`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.09446693657219973 - nodes in this community are weakly interconnected._
- **Why does `AppIcon()` connect `AddAccountModal.tsx` to `useExtendedCommands`, `App.tsx`, `AttachmentArea.tsx`, `SettingsModal.tsx`, `SignaturesTab.tsx`, `types.ts`, `ComposeModal.tsx`, `MessageList.tsx`, `MenuBar.tsx`, `EmailMessage`, `FontSetting.tsx`, `McpTab.tsx`, `MessageViewer.tsx`, `FindBar.tsx`, `AppIcon.tsx`, `WindowControls.tsx`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._