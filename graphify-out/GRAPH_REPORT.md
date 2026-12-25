# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 215 files · ~161,897 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2202 nodes · 5644 edges · 115 communities (103 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 114 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2df04490`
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
- MenuDialogs.tsx
- MailAccount
- backendAvailable
- release-cleanup.yml
- mailBackend.ts
- html.rs
- App.tsx
- invite.rs
- AttachmentArea.tsx
- smtp_limit.rs
- Delta
- backendAvailable
- desktop.rs
- ThreadMessage.tsx
- useUpdater.ts
- SettingsModal.tsx
- parse_message
- react
- lib.rs
- extras.rs
- pgp.rs
- AppIcon
- message_ops.rs
- tauri.macos.conf.json
- types.ts
- SignaturesTab.tsx
- XOauth2
- MenuBar.tsx
- useExtendedCommands.ts
- Endpoint
- storage.ts
- MessageList.tsx
- useDesktop.ts
- smtp_transport
- rules.ts
- MessageWindow.tsx
- linux.rs
- FontSetting.tsx
- IconSetSetting.tsx
- message.json
- spam.ts
- pop3.rs
- useMenuBar.ts
- Open Mail App
- contents
- jobs
- ThreadMessage
- install.sh
- EmailMessage
- ComposeModal
- 0.0.10b
- 0.0.12b
- 0.0.20b
- attachment_parts
- compose
- store.rs
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- addressKey
- unsubscribe.rs
- useBodyImage.ts
- 0.0.11b
- 0.0.13b
- WindowControls.tsx
- useDesktop.ts
- MessageHeader.tsx
- EmailMessage
- substitutions.ts
- SignaturesTab
- SignaturesTab
- renderMarkdownToHtml
- sortRows.ts
- threadKeys
- spam.ts
- XOauth2
- replyRecipients.ts
- attachments.ts

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 126 edges
2. `react` - 94 edges
3. `Store` - 85 edges
4. `EmailMessage` - 66 edges
5. `backendAvailable()` - 60 edges
6. `AppIcon()` - 55 edges
7. `MailSettings` - 52 edges
8. `call()` - 51 edges
9. `MailState` - 45 edges
10. `MailAccount` - 43 edges

## Surprising Connections (you probably didn't know these)
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx
- `Pacchetto Icone (`.zip`)` --references--> `headerFields()`  [INFERRED]
  README.md → src/utils/headerFields.ts

## Import Cycles
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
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

## Communities (115 total, 12 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (35): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0 (+27 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "sender_check.rs"
Cohesion: 0.07
Nodes (59): a_link_that_names_another_place_is_seen(), archive(), check_sender(), CLAIMS, clean(), COMPANIES, Contact, COUNTERS (+51 more)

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
Cohesion: 0.08
Nodes (31): enable_spell_checking(), open_message_window(), speak(), stop_speaking(), a_server_error_is_not_a_success(), answer(), command_line(), commands_are_shown_whole() (+23 more)

### Community 20 - "sync.rs"
Cohesion: 0.16
Nodes (36): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+28 more)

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
Cohesion: 0.21
Nodes (10): check_signed(), mail_store_password(), a_password_only_goes_to_its_servers(), internal_keyring_entries_are_never_sent(), password_for(), read_password(), seal_password(), Sealed (+2 more)

### Community 26 - "updater.rs"
Cohesion: 0.05
Nodes (54): ask(), appimage_entries_are_removed(), command(), open(), outside(), allowed(), is_plain_http(), only_plain_http_asks_for_confirmation() (+46 more)

### Community 27 - "contents"
Cohesion: 0.22
Nodes (9): permissions, permissions, publish, attestations, contents, id-token, needs, permissions (+1 more)

### Community 29 - "oauth.rs"
Cohesion: 0.05
Nodes (37): KEY_ENTRY, MAGIC, Vault, oauth_cancel(), oauth_login(), oauth_reopen(), store_password(), access_token() (+29 more)

### Community 30 - "MailApp"
Cohesion: 0.07
Nodes (48): errorText(), handleWindowControl(), MailApp(), announce(), composeFrom(), confirmEmpty(), deleteFolder(), deleteRow() (+40 more)

### Community 31 - "MenuDialogs.tsx"
Cohesion: 0.07
Nodes (36): ActivityDialog(), describe(), Check, ConnectionDialog(), DocDialog(), DocDialogProps, CATEGORY_HELP, ExtendedDialog (+28 more)

### Community 32 - "MailAccount"
Cohesion: 0.14
Nodes (22): MailAccount, OnboardingResult, AccountsTab(), runDiagnosis(), AccountsTabProps, describeStatus(), SignaturesTabProps, SettingsModalProps (+14 more)

### Community 33 - "backendAvailable"
Cohesion: 0.07
Nodes (36): removeAccount(), AccountAssistant(), handleCancelOauth(), handleCreate(), handleOpenUrl(), handleReopenOauth(), AccountAssistantProps, AddAccountModal() (+28 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.11
Nodes (42): RFC-5322, handleAttachment(), handleSend(), importInto(), sameMessage(), useMailActions(), UseMailActionsParams, account() (+34 more)

### Community 36 - "html.rs"
Cohesion: 0.12
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 37 - "App.tsx"
Cohesion: 0.12
Nodes (22): handleLink(), NO_ICONS, DEMO_ACCOUNTS, DEMO_MESSAGES, DEMO_SIGNATURES, loadDemoFile(), useUiStyle(), Attachment (+14 more)

### Community 38 - "invite.rs"
Cohesion: 0.15
Nodes (19): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+11 more)

### Community 39 - "AttachmentArea.tsx"
Cohesion: 0.05
Nodes (39): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura (+31 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.13
Nodes (25): host_key(), bad_replies_are_refused(), CACHE, cache_key(), cached(), conversation_with_a_server(), DEFAULT_LIMIT, ehlo() (+17 more)

### Community 43 - "Delta"
Cohesion: 0.21
Nodes (19): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+11 more)

### Community 44 - "backendAvailable"
Cohesion: 0.13
Nodes (22): @tauri-apps/api, resetAllData(), useAutostart(), set(), Choice, useCloseBehavior(), useOutbox(), useUpdater() (+14 more)

### Community 45 - "desktop.rs"
Cohesion: 0.13
Nodes (17): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+9 more)

### Community 46 - "ThreadMessage.tsx"
Cohesion: 0.18
Nodes (20): AttachmentPreviews, errorText(), InviteCard(), answer(), MessageServices, ProtectedBar(), run(), MessageViewerProps (+12 more)

### Community 47 - "useUpdater.ts"
Cohesion: 0.24
Nodes (14): react, UpdatesTab(), UpdatesTabProps, UpdateActions(), UpdateCard(), Options, UpdatePhase, Updater (+6 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.10
Nodes (33): Architettura SOLID, MacSelect(), Onboarding(), OnboardingProps, Step, ComposeTab(), FontsTab(), TabProps (+25 more)

### Community 49 - "parse_message"
Cohesion: 0.28
Nodes (11): AccountRef, add_message(), mail_delete(), mail_folder(), mail_preview(), mail_save_draft(), mail_set_flags(), mail_sync() (+3 more)

### Community 50 - "react"
Cohesion: 0.12
Nodes (22): compose(), exec(), useMenuCommands(), goTo(), stepBox(), stepUnread(), capitalize(), Direction (+14 more)

### Community 51 - "lib.rs"
Cohesion: 0.13
Nodes (21): Content, dispatch_outbox(), emit(), mail_attachment(), mail_content(), mail_forget_password(), mail_load(), mail_outbox_cancel() (+13 more)

### Community 52 - "extras.rs"
Cohesion: 0.20
Nodes (12): Check, check(), invite_reply(), mail_diagnose(), pgp_open(), deliver(), keeps_sent_copy(), mail_outbox() (+4 more)

### Community 53 - "pgp.rs"
Cohesion: 0.12
Nodes (22): open_protected(), Opened, is_multipart_encrypted(), pgp_round_trip(), armored(), choose_key(), decrypt(), encrypted_block() (+14 more)

### Community 54 - "AppIcon"
Cohesion: 0.12
Nodes (21): lucide-react@^1.91.0, lucide-react, AppIcon(), AppIconProps, AppIconsProvider, CustomIcons, ComposeFormatBar(), ComposeFormatBarProps (+13 more)

### Community 55 - "message_ops.rs"
Cohesion: 0.48
Nodes (3): mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "types.ts"
Cohesion: 0.15
Nodes (23): RFC-8058, MenuDialog, PrefTab, SidebarProps, LUCIDE_MAP, SidebarIconProps, TABLER_MAP, MAILBOXES (+15 more)

### Community 58 - "SignaturesTab.tsx"
Cohesion: 0.17
Nodes (18): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+10 more)

### Community 60 - "MenuBar.tsx"
Cohesion: 0.10
Nodes (33): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode (+25 more)

### Community 61 - "useExtendedCommands.ts"
Cohesion: 0.07
Nodes (40): remind(), FindBar(), FindCommand, selection(), emit(), errorText(), Params, useExtendedCommands() (+32 more)

### Community 62 - "Endpoint"
Cohesion: 0.14
Nodes (19): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), images_in_the_text_travel_as_related_parts_and_come_back() (+11 more)

### Community 63 - "storage.ts"
Cohesion: 0.21
Nodes (16): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+8 more)

### Community 64 - "MessageList.tsx"
Cohesion: 0.19
Nodes (16): ListDetails, MessageList(), MessageListProps, MessageViewer(), SearchBar(), useControlsSide(), formatBytes(), daysBetween() (+8 more)

### Community 65 - "useDesktop.ts"
Cohesion: 0.67
Nodes (3): 0.0.8b, Novità, Sicurezza

### Community 66 - "smtp_transport"
Cohesion: 0.27
Nodes (9): mail_test_connection(), Endpoint, live_smtp_roundtrip(), redirect(), resent(), smtp_transport(), test_imap(), test_smtp() (+1 more)

### Community 67 - "rules.ts"
Cohesion: 0.17
Nodes (16): ConditionsEditor(), AddressList(), JunkTab(), Props, RulesTab(), add(), save(), update() (+8 more)

### Community 68 - "MessageWindow.tsx"
Cohesion: 0.13
Nodes (18): App(), MessageWindow(), OpenedWindow, Prompt, PromptDialog(), Options, useSafeLinks(), SenderTrust (+10 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.13
Nodes (30): BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize(), sample(), BuiltinChoice (+22 more)

### Community 71 - "IconSetSetting.tsx"
Cohesion: 0.10
Nodes (23): BUILTINS, IconSetSetting(), upload(), IconSetSettingProps, preview(), PREVIEW_BOXES, PackageList(), choice() (+15 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 74 - "pop3.rs"
Cohesion: 0.13
Nodes (10): tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session, sync() (+2 more)

### Community 75 - "useMenuBar.ts"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "Open Mail App"
Cohesion: 0.38
Nodes (12): Delta, Folder, folder_op(), has_gmail_ext(), leaf_name(), list_folders(), rebuild(), refresh_destination() (+4 more)

### Community 77 - "contents"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 79 - "ThreadMessage"
Cohesion: 0.19
Nodes (15): darken(), flip(), HtmlBody(), wire(), light(), page(), parse(), policy() (+7 more)

### Community 81 - "EmailMessage"
Cohesion: 0.20
Nodes (14): SearchBarProps, SearchToken, inSmart(), useMailFilter(), UseMailFilterParams, SelectionClickEvent, useMessageSelection(), UseMessageSelectionParams (+6 more)

### Community 82 - "ComposeModal"
Cohesion: 0.17
Nodes (8): ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), payload(), storeDraft(), triggerSend(), laterOptions()

### Community 83 - "0.0.10b"
Cohesion: 0.29
Nodes (7): 0.0.10b, Aspetto, Correzioni, Lettura, Menu, Posta, Scrittura

### Community 84 - "0.0.12b"
Cohesion: 0.40
Nodes (5): 0.0.12b, Aspetto, Impostazioni, Lettura, Linux

### Community 85 - "0.0.20b"
Cohesion: 0.40
Nodes (5): 0.0.20b, Area di notifica, Barra laterale, Finestre e allegati, Menu del clic destro

### Community 86 - "attachment_parts"
Cohesion: 0.24
Nodes (10): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), attachment_parts(), can_open(), hand_over(), is_invisible(), safe_name() (+2 more)

### Community 87 - "compose"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 88 - "store.rs"
Cohesion: 0.15
Nodes (5): bytes(), CACHE_VERSION, CANARY, Location, SEALED_COLUMNS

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

### Community 95 - "addressKey"
Cohesion: 0.18
Nodes (12): addContact(), toggleAddress(), useSenderCheck(), useSenderLearning(), senderTrust(), choose(), checkSender(), learnSenders() (+4 more)

### Community 96 - "unsubscribe.rs"
Cohesion: 0.24
Nodes (8): accepted(), one_click(), only_plain_https_is_accepted(), only_the_declared_header_counts(), public(), public_v4(), the_local_network_is_refused(), unsubscribe()

### Community 97 - "useBodyImage.ts"
Cohesion: 0.27
Nodes (9): isImageFile(), MAX_BODY_IMAGE_BYTES, naturalWidth(), useBodyImage(), useSafePaste(), imageIn(), insert(), onDrop() (+1 more)

### Community 98 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 99 - "0.0.13b"
Cohesion: 0.67
Nodes (3): 0.0.13b, Aggiornamenti, Pacchetti personalizzati

### Community 100 - "WindowControls.tsx"
Cohesion: 0.31
Nodes (7): ControlsSide, Side, WindowControlsProps, WindowControlsSideProvider, fills(), inTauri(), useMaximized()

### Community 101 - "useDesktop.ts"
Cohesion: 0.36
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 103 - "MessageHeader.tsx"
Cohesion: 0.38
Nodes (4): MessageHeader(), Props, HeaderField, headerFields()

### Community 104 - "EmailMessage"
Cohesion: 0.67
Nodes (3): 0.0.26b, Correzioni, Finestra

### Community 105 - "substitutions.ts"
Cohesion: 0.43
Nodes (5): beforeCaret(), useSubstitutions(), REPLACEMENTS, substitute(), Substitution

### Community 106 - "SignaturesTab"
Cohesion: 0.70
Nodes (5): SignaturesTab(), addSignature(), removeSignature(), update(), updateSig()

### Community 107 - "SignaturesTab"
Cohesion: 0.67
Nodes (3): 0.0.31b, Barra dei menu, Correzioni

### Community 108 - "renderMarkdownToHtml"
Cohesion: 0.60
Nodes (4): escapeHtml(), renderMarkdownToHtml(), formatInline(), formatText()

### Community 110 - "threadKeys"
Cohesion: 0.50
Nodes (3): threadKeys(), node(), own()

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "XOauth2"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

### Community 113 - "replyRecipients.ts"
Cohesion: 0.67
Nodes (3): address(), replyAllRecipients(), take()

### Community 121 - "attachments.ts"
Cohesion: 0.19
Nodes (15): handleAttachFiles(), ComposeModalProps, QUICK_EMOJIS, MailSignature, useSizeLimit(), ATTACHMENT_LIMIT, attachmentType(), decodedSize() (+7 more)

## Knowledge Gaps
- **19 isolated node(s):** `RFC-8058`, `RFC-5322`, `TAG`, `mail-linux`, `Imitates` (+14 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 582 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `useUpdater.ts` to `package.json`, `MenuDialogs.tsx`, `MailAccount`, `backendAvailable`, `mailBackend.ts`, `App.tsx`, `AttachmentArea.tsx`, `backendAvailable`, `ThreadMessage.tsx`, `SettingsModal.tsx`, `AppIcon`, `types.ts`, `SignaturesTab.tsx`, `MenuBar.tsx`, `useExtendedCommands.ts`, `storage.ts`, `MessageList.tsx`, `rules.ts`, `MessageWindow.tsx`, `FontSetting.tsx`, `IconSetSetting.tsx`, `ThreadMessage`, `EmailMessage`, `addressKey`, `useBodyImage.ts`, `WindowControls.tsx`, `useDesktop.ts`, `MessageHeader.tsx`, `substitutions.ts`, `attachments.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `RFC-8058`, `RFC-5322`, `TAG` to the rest of the system?**
  _19 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06341463414634146 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `MenuDialogs.tsx`, `MailAccount`, `backendAvailable`, `mailBackend.ts`, `App.tsx`, `AttachmentArea.tsx`, `backendAvailable`, `ThreadMessage.tsx`, `useUpdater.ts`, `SettingsModal.tsx`, `react`, `AppIcon`, `types.ts`, `MenuBar.tsx`, `useExtendedCommands.ts`, `storage.ts`, `MessageList.tsx`, `rules.ts`, `MessageWindow.tsx`, `FontSetting.tsx`, `ThreadMessage`, `EmailMessage`, `ComposeModal`, `addressKey`, `WindowControls.tsx`, `useDesktop.ts`, `sortRows.ts`, `threadKeys`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.06696428571428571 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `sync.rs`, `oauth.rs`, `Delta`, `lib.rs`, `pop3.rs`, `Open Mail App`, `store.rs`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._