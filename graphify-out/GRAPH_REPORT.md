# Graph Report - open-mail-app  (2026-12-24)

## Corpus Check
- 210 files · ~158,023 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 364 file(s) not represented in the graph (top: .nib 107, .loctable 81, .rtf 44)
- WARNING: 364 of 816 files seen (45%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 2177 nodes · 5489 edges · 126 communities (106 shown, 20 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 107 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0e514f02`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- @tauri-apps/api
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
- SettingsModal.tsx
- release-cleanup.yml
- mailBackend.ts
- html.rs
- WindowControls.tsx
- invite.rs
- ComposeModal.tsx
- smtp_limit.rs
- local.rs
- MailboxId
- desktop.rs
- AttachmentArea.tsx
- DOMUpdate
- react
- AccountRef
- McpTab
- lib.rs
- extras.rs
- attachment_parts
- useExtendedCommands.ts
- message_ops.rs
- tauri.macos.conf.json
- EmailMessage
- SignatureEditor.tsx
- GlobalNodeMap
- useMenuCommands.ts
- storage.ts
- parse_message
- pgp.rs
- main.tsx
- 0.0.8b
- ThreadMessage.tsx
- EmailMessage
- @tauri-apps/api
- linux.rs
- FontSetting.tsx
- compose
- message.json
- rules.ts
- dates.ts
- useMenuCommands
- sync_folder
- cleanup
- jobs
- FindBar.tsx
- install.sh
- smtp_transport
- useSafePaste.ts
- 0.0.10b
- 0.0.12b
- 0.0.20b
- AddAccountModal.tsx
- env
- useDesktop.ts
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- EditingHistoryUtil.js
- MessageViewer.tsx
- ChildListUpdate
- 0.0.11b
- 0.0.13b
- 0.0.21b
- SelectionUpdate
- Obfuscator
- Open Mail App
- dependencies
- SelectionState
- MessageExtras.tsx
- Regole per le IA che lavorano su Open Mail App
- XOauth2
- 0.0.24b
- 0.0.28b
- addressKey
- App.tsx
- 0.0.29b
- help.ts
- attachments.ts
- vite.config.ts
- MessageHeader.tsx
- substitutions.ts
- vibrancy.ts
- scripts
- threadKeys
- ReminderDialog.tsx

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 121 edges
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
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx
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

## Communities (126 total, 20 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.18
Nodes (14): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, vite@^6.0.1, name (+6 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "@tauri-apps/api"
Cohesion: 0.11
Nodes (26): @tauri-apps/api, announce(), removeAccount(), resetAllData(), useAutostart(), set(), useCloseBehavior(), useOutbox() (+18 more)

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
Nodes (16): RemoteAttachment, RemoteMessage, inbox(), an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk() (+8 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.05
Nodes (10): ATTACHMENT_LIMIT, attachment_part(), classifies_folders_by_name(), classify_mailbox(), INLINE_LIMIT, KEYRING_SERVICE, text_header!, NET_TIMEOUT (+2 more)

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
Nodes (40): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+32 more)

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
Cohesion: 0.18
Nodes (12): mail_store_password(), a_password_only_goes_to_its_servers(), entry(), find_password(), internal_keyring_entries_are_never_sent(), password_for(), read_password(), seal_password() (+4 more)

### Community 26 - "updater.rs"
Cohesion: 0.07
Nodes (48): appimage_entries_are_removed(), command(), open(), outside(), an_older_version_is_refused(), another_appimage_is_left_alone(), appimage_is_replaced_in_place(), Asset (+40 more)

### Community 27 - "contents"
Cohesion: 0.22
Nodes (9): permissions, permissions, publish, attestations, contents, id-token, needs, permissions (+1 more)

### Community 29 - "oauth.rs"
Cohesion: 0.05
Nodes (38): KEY_ENTRY, MAGIC, Vault, oauth_cancel(), oauth_login(), oauth_reopen(), forget_password(), access_token() (+30 more)

### Community 30 - "MailApp"
Cohesion: 0.08
Nodes (48): errorText(), handleWindowControl(), MailApp(), addContact(), composeFrom(), confirmEmpty(), deleteFolder(), deleteRow() (+40 more)

### Community 31 - "MenuDialogs.tsx"
Cohesion: 0.21
Nodes (14): ActivityDialog(), describe(), Check, ConnectionDialog(), DocDialog(), MenuDialogs(), MenuDialogsProps, PreviousRecipientsDialog() (+6 more)

### Community 32 - "useMailSync.ts"
Cohesion: 0.42
Nodes (8): applyDelta(), connectionKey(), errorText(), INTERVALS_MS, localFields(), useMailSync(), listenMail(), loadMail()

### Community 33 - "SettingsModal.tsx"
Cohesion: 0.11
Nodes (30): Architettura SOLID, MailAccount, MacSelect(), OpenedWindow, Onboarding(), OnboardingProps, OnboardingResult, Step (+22 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.09
Nodes (51): RFC-5322, handleSend(), Props, sameMessage(), useMailActions(), useSizeLimit(), Attachment, account() (+43 more)

### Community 36 - "html.rs"
Cohesion: 0.12
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 37 - "WindowControls.tsx"
Cohesion: 0.16
Nodes (16): ListDetails, MessageList(), MessageListProps, MessageViewer(), Sidebar(), renderSection(), toggleSection(), ControlsSide (+8 more)

### Community 38 - "invite.rs"
Cohesion: 0.14
Nodes (19): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+11 more)

### Community 39 - "ComposeModal.tsx"
Cohesion: 0.09
Nodes (26): ComposeModal(), bodyHtml(), bodyText(), handleAttachFiles(), handleToolbarMouseDown(), payload(), storeDraft(), triggerSend() (+18 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.07
Nodes (34): host_key(), tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session (+26 more)

### Community 43 - "local.rs"
Cohesion: 0.24
Nodes (19): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), rewrite() (+11 more)

### Community 44 - "MailboxId"
Cohesion: 0.18
Nodes (12): CATEGORY_HELP, ExtendedDialogs(), typing(), Props, BoxOption, plain(), QuickOpenDialog(), SourceDialog() (+4 more)

### Community 45 - "desktop.rs"
Cohesion: 0.16
Nodes (18): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+10 more)

### Community 46 - "AttachmentArea.tsx"
Cohesion: 0.12
Nodes (17): AttachmentArea(), entries(), events(), canPreview(), copyPicture(), Icon(), isImage(), Preview() (+9 more)

### Community 47 - "DOMUpdate"
Cohesion: 0.12
Nodes (3): AttributeUpdate, CharacterDataUpdate, DOMUpdate

### Community 48 - "react"
Cohesion: 0.14
Nodes (17): lucide-react@^1.91.0, lucide-react, AppIcon(), AppIconProps, CustomIcons, ComposeFormatBar(), ComposeFormatBarProps, MacSelectOption (+9 more)

### Community 49 - "AccountRef"
Cohesion: 0.31
Nodes (11): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+3 more)

### Community 50 - "McpTab"
Cohesion: 0.36
Nodes (7): McpTab(), addServer(), patchServer(), removeServer(), runTest(), updateServers(), testMcpConnection()

### Community 51 - "lib.rs"
Cohesion: 0.11
Nodes (26): attachment_names_stay_inside_the_folder(), can_open(), Content, dispatch_outbox(), hand_over(), is_invisible(), mail_attachment(), mail_content() (+18 more)

### Community 52 - "extras.rs"
Cohesion: 0.16
Nodes (20): Check, check(), invite_reply(), mail_diagnose(), open_protected(), Opened, pgp_open(), deliver() (+12 more)

### Community 53 - "attachment_parts"
Cohesion: 0.31
Nodes (6): demo_attachment(), FILES, attachment_parts(), is_multipart_encrypted(), choose_and_write(), mail_attachment_save_as()

### Community 54 - "useExtendedCommands.ts"
Cohesion: 0.09
Nodes (29): remind(), ExtendedDialog, emit(), errorText(), Params, useExtendedCommands(), find(), openInWindow() (+21 more)

### Community 55 - "message_ops.rs"
Cohesion: 0.48
Nodes (3): mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "EmailMessage"
Cohesion: 0.15
Nodes (16): MenuDialog, PrefTab, SidebarProps, IconPack, LUCIDE_MAP, SidebarIconProps, TABLER_MAP, MAILBOXES (+8 more)

### Community 58 - "SignatureEditor.tsx"
Cohesion: 0.14
Nodes (23): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+15 more)

### Community 60 - "useMenuCommands.ts"
Cohesion: 0.11
Nodes (28): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode (+20 more)

### Community 61 - "storage.ts"
Cohesion: 0.22
Nodes (15): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+7 more)

### Community 62 - "parse_message"
Cohesion: 0.14
Nodes (19): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), images_in_the_text_travel_as_related_parts_and_come_back() (+11 more)

### Community 63 - "pgp.rs"
Cohesion: 0.13
Nodes (21): check_signed(), pgp_round_trip(), address(), armored(), choose_key(), decrypt(), encrypted_block(), find() (+13 more)

### Community 64 - "main.tsx"
Cohesion: 0.20
Nodes (6): @fontsource-variable/inter@^5.0.0, @fontsource-variable/inter, App(), MessageWindow(), link(), Window

### Community 65 - "0.0.8b"
Cohesion: 0.67
Nodes (3): 0.0.8b, Novità, Sicurezza

### Community 66 - "ThreadMessage.tsx"
Cohesion: 0.17
Nodes (18): react, ContentSchemeButton(), Props, darken(), flip(), HtmlBody(), wire(), light() (+10 more)

### Community 67 - "EmailMessage"
Cohesion: 0.21
Nodes (14): SelectionClickEvent, useMessageSelection(), UseMessageSelectionParams, EmailMessage, at(), buildMessageContextMenu(), buildMultiMessageContextMenu(), MailboxMenuHandlers (+6 more)

### Community 68 - "@tauri-apps/api"
Cohesion: 0.15
Nodes (18): UpdatesTab(), UpdatesTabProps, APP_VERSION, UpdateActions(), UpdateCard(), Options, UpdatePhase, Updater (+10 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.06
Nodes (53): BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize(), sample(), GeneralTab() (+45 more)

### Community 71 - "compose"
Cohesion: 0.23
Nodes (8): angled(), build_message(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment, OutgoingMail, sender()

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "rules.ts"
Cohesion: 0.14
Nodes (20): ConditionsEditor(), AddressList(), Props, RulesTab(), add(), save(), update(), SmartMailboxDialog() (+12 more)

### Community 74 - "dates.ts"
Cohesion: 0.45
Nodes (10): RelatedDialog(), daysBetween(), fullDate(), headerDate(), isToday(), listDateTime(), listLabel(), parse() (+2 more)

### Community 75 - "useMenuCommands"
Cohesion: 0.12
Nodes (22): compose(), exec(), useMenuCommands(), goTo(), stepBox(), stepUnread(), capitalize(), Direction (+14 more)

### Community 76 - "sync_folder"
Cohesion: 0.53
Nodes (7): Folder, has_gmail_ext(), rebuild(), refresh_destination(), refresh_folders(), sync_all(), sync_folder()

### Community 77 - "cleanup"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 79 - "FindBar.tsx"
Cohesion: 0.36
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 81 - "smtp_transport"
Cohesion: 0.33
Nodes (5): live_smtp_roundtrip(), redirect(), resent(), smtp_transport(), test_smtp()

### Community 82 - "useSafePaste.ts"
Cohesion: 0.43
Nodes (6): isImageFile(), useSafePaste(), imageIn(), insert(), onDrop(), onPaste()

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
Cohesion: 0.07
Nodes (35): AccountAssistant(), handleCancelOauth(), handleCreate(), handleOpenUrl(), handleReopenOauth(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps (+27 more)

### Community 87 - "env"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 88 - "useDesktop.ts"
Cohesion: 0.36
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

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

### Community 96 - "MessageViewer.tsx"
Cohesion: 0.24
Nodes (9): AttachmentPreviews, MessageServices, MessageViewerProps, SearchBar(), SearchBarProps, SearchToken, Props, ContentScheme (+1 more)

### Community 98 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 99 - "0.0.13b"
Cohesion: 0.67
Nodes (3): 0.0.13b, Aggiornamenti, Pacchetti personalizzati

### Community 100 - "0.0.21b"
Cohesion: 0.67
Nodes (3): 0.0.21b, Messaggi e interfaccia, Ricezione e sincronizzazione

### Community 104 - "Open Mail App"
Cohesion: 0.17
Nodes (12): Avvio in sviluppo, Build produzione, Funzionalità principali, Installazione dal tar.gz, Limiti noti, Open Mail App, Pacchetto Font (`.zip` o file singolo), Pattern GoF & Struttura Modulare (+4 more)

### Community 105 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, jszip@^3.10.2, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0, jszip (+3 more)

### Community 107 - "MessageExtras.tsx"
Cohesion: 0.33
Nodes (9): errorText(), InviteCard(), answer(), ProtectedBar(), run(), OpenedMessage, describeSignature(), inviteDate() (+1 more)

### Community 108 - "Regole per le IA che lavorano su Open Mail App"
Cohesion: 0.20
Nodes (8): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura

### Community 111 - "0.0.24b"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "0.0.28b"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

### Community 113 - "addressKey"
Cohesion: 0.24
Nodes (9): organize(), parse(), previousRecipients(), addressKey(), count(), junkClassifier(), words(), suggestMailbox() (+1 more)

### Community 115 - "App.tsx"
Cohesion: 0.11
Nodes (22): NO_ICONS, AppIconsProvider, FavoritesBar(), Prompt, PromptDialog(), DEMO_ACCOUNTS, DEMO_MESSAGES, DEMO_SIGNATURES (+14 more)

### Community 116 - "0.0.29b"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 117 - "help.ts"
Cohesion: 0.29
Nodes (7): DocDialogProps, HELP_TOPICS, TOPICS, Block, plain(), Section, sections()

### Community 118 - "attachments.ts"
Cohesion: 0.33
Nodes (7): importInto(), attachmentType(), formatBytes(), fromFile(), readBase64(), emlAttachment(), mailSource()

### Community 119 - "vite.config.ts"
Cohesion: 0.25
Nodes (3): @vitejs/plugin-react@^4.3.4, @vitejs/plugin-react, pdfAssets()

### Community 120 - "MessageHeader.tsx"
Cohesion: 0.32
Nodes (5): Pacchetto Icone (`.zip`), MessageHeader(), Props, HeaderField, headerFields()

### Community 121 - "substitutions.ts"
Cohesion: 0.43
Nodes (5): beforeCaret(), useSubstitutions(), REPLACEMENTS, substitute(), Substitution

### Community 122 - "vibrancy.ts"
Cohesion: 0.48
Nodes (5): ThemePreference, useTheme(), active(), initVibrancy(), syncWindowTheme()

### Community 123 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, start, tauri

### Community 124 - "threadKeys"
Cohesion: 0.67
Nodes (3): threadKeys(), node(), own()

## Knowledge Gaps
- **9 isolated node(s):** `TAG`, `mail-linux`, `Windows`, `RFC-5322`, `Never` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 596 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `ThreadMessage.tsx` to `package.json`, `@tauri-apps/api`, `MenuDialogs.tsx`, `useMailSync.ts`, `SettingsModal.tsx`, `mailBackend.ts`, `WindowControls.tsx`, `ComposeModal.tsx`, `MailboxId`, `AttachmentArea.tsx`, `react`, `useExtendedCommands.ts`, `EmailMessage`, `SignatureEditor.tsx`, `useMenuCommands.ts`, `storage.ts`, `main.tsx`, `EmailMessage`, `@tauri-apps/api`, `FontSetting.tsx`, `rules.ts`, `dates.ts`, `FindBar.tsx`, `useSafePaste.ts`, `AddAccountModal.tsx`, `useDesktop.ts`, `MessageViewer.tsx`, `dependencies`, `MessageExtras.tsx`, `App.tsx`, `help.ts`, `MessageHeader.tsx`, `substitutions.ts`, `vibrancy.ts`, `ReminderDialog.tsx`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **What connects `TAG`, `mail-linux`, `Windows` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `@tauri-apps/api` be split into smaller, more focused modules?**
  _Cohesion score 0.11491935483870967 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `@tauri-apps/api`, `MenuDialogs.tsx`, `useMailSync.ts`, `SettingsModal.tsx`, `mailBackend.ts`, `WindowControls.tsx`, `ComposeModal.tsx`, `MailboxId`, `AttachmentArea.tsx`, `react`, `useExtendedCommands.ts`, `EmailMessage`, `useMenuCommands.ts`, `storage.ts`, `main.tsx`, `ThreadMessage.tsx`, `EmailMessage`, `@tauri-apps/api`, `FontSetting.tsx`, `rules.ts`, `useMenuCommands`, `AddAccountModal.tsx`, `useDesktop.ts`, `MessageViewer.tsx`, `addressKey`, `App.tsx`, `attachments.ts`, `vibrancy.ts`, `threadKeys`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `smtp_limit.rs`, `local.rs`, `sync_folder`, `desktop.rs`, `lib.rs`, `sync.rs`, `oauth.rs`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._