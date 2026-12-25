# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 230 files · ~166,020 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2284 nodes · 5873 edges · 120 communities (107 shown, 13 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 117 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7f9eb24d`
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
- useMenuCommands
- AddAccountModal.tsx
- release-cleanup.yml
- mailBackend.ts
- html.rs
- App.tsx
- invite.rs
- AttachmentArea.tsx
- smtp_limit.rs
- Delta
- storage.ts
- desktop.rs
- ThreadMessage.tsx
- SignaturesTab.tsx
- SettingsModal.tsx
- parse_message
- react
- lib.rs
- extras.rs
- addressKey
- AppIcon
- message_ops.rs
- tauri.macos.conf.json
- types.ts
- attachment_parts
- XOauth2
- useMenuBar.ts
- useExtendedCommands.ts
- Endpoint
- pgp.rs
- pop3.rs
- useDesktop.ts
- attachments.ts
- ExtendedDialogs.tsx
- MessageWindow.tsx
- linux.rs
- MailSettings
- code.rs
- message.json
- compose
- McpTab.tsx
- 0.0.29b
- Open Mail App
- contents
- jobs
- ThreadMessage
- install.sh
- rules.ts
- ComposeModal
- 0.0.10b
- 0.0.12b
- 0.0.20b
- dependencies
- compose
- ComposeModal.tsx
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- useMenuBar.ts
- useMenuCommands.ts
- backendAvailable
- vite.config.ts
- 0.0.13b
- dates.ts
- unsubscribe.rs
- scripts
- EmailMessage
- events
- useUpdater.ts
- SignaturesTab
- editor.ts
- 0.0.21b
- smtp_transport
- spam.ts
- XOauth2
- useMessageSelection.ts
- FindBar.tsx
- useSafePaste.ts
- useSenderLearning.ts
- organize
- SignaturesTab
- menuShortcuts

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 129 edges
2. `react` - 103 edges
3. `Store` - 85 edges
4. `EmailMessage` - 80 edges
5. `backendAvailable()` - 62 edges
6. `MailSettings` - 56 edges
7. `AppIcon()` - 55 edges
8. `call()` - 52 edges
9. `MailState` - 45 edges
10. `MailboxId` - 45 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx
- `Architettura SOLID` --references--> `WindowControls()`  [INFERRED]
  README.md → src/components/WindowControls.tsx
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts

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
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/invite.rs -> src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/invite.rs`

## Communities (120 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.18
Nodes (14): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, vite@^6.0.1, name (+6 more)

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
Cohesion: 0.07
Nodes (15): RemoteAttachment, RemoteMessage, an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job() (+7 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.05
Nodes (14): ATTACHMENT_LIMIT, attachment_part(), classifies_folders_by_name(), classify_mailbox(), entry(), find_password(), forget_password(), INLINE_LIMIT (+6 more)

### Community 11 - "CHANGELOG.md"
Cohesion: 0.10
Nodes (19): 0.0.11b, 0.0.17b, 0.0.19b, 0.0.22b, 0.0.23b, 0.0.25b, 0.0.27b, 0.0.30b (+11 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "mcp.rs"
Cohesion: 0.09
Nodes (31): enable_spell_checking(), open_message_window(), speak(), stop_speaking(), a_server_error_is_not_a_success(), answer(), command_line(), commands_are_shown_whole() (+23 more)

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

### Community 25 - "extras.rs"
Cohesion: 0.23
Nodes (9): check_signed(), a_password_only_goes_to_its_servers(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted(), password_for(), seal_password(), Sealed, signed_boundary() (+1 more)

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
Nodes (52): errorText(), handleWindowControl(), MailApp(), composeFrom(), confirmEmpty(), deleteFolder(), deleteRow(), deleteRows() (+44 more)

### Community 31 - "MenuDialogs.tsx"
Cohesion: 0.06
Nodes (48): addContact(), ActivityDialog(), describe(), Check, ConnectionDialog(), DocDialog(), DocDialogProps, MenuDialogs() (+40 more)

### Community 32 - "useMenuCommands"
Cohesion: 0.16
Nodes (10): useMenuCommands(), goTo(), stepBox(), stepUnread(), at(), buildMessageContextMenu(), capitalize(), lowerCase() (+2 more)

### Community 33 - "AddAccountModal.tsx"
Cohesion: 0.07
Nodes (40): AccountAssistant(), handleCancelOauth(), handleOpenUrl(), handleReopenOauth(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS (+32 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.11
Nodes (45): RFC-5322, sameMessage(), useMailActions(), account(), attachmentPreview(), call(), cancelOauth(), cancelOutbox() (+37 more)

### Community 36 - "html.rs"
Cohesion: 0.12
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 37 - "App.tsx"
Cohesion: 0.08
Nodes (36): @tauri-apps/api, NO_ICONS, DEMO_ACCOUNTS, DEMO_MESSAGES, DEMO_SIGNATURES, loadDemoFile(), Choice, Options (+28 more)

### Community 38 - "invite.rs"
Cohesion: 0.14
Nodes (19): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+11 more)

### Community 39 - "AttachmentArea.tsx"
Cohesion: 0.19
Nodes (13): AttachmentArea(), entries(), canPreview(), copyPicture(), Icon(), isImage(), Preview(), Props (+5 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.12
Nodes (26): host_key(), tls_connector(), bad_replies_are_refused(), CACHE, cache_key(), cached(), conversation_with_a_server(), DEFAULT_LIMIT (+18 more)

### Community 43 - "Delta"
Cohesion: 0.20
Nodes (18): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+10 more)

### Community 44 - "storage.ts"
Cohesion: 0.22
Nodes (15): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+7 more)

### Community 45 - "desktop.rs"
Cohesion: 0.15
Nodes (17): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+9 more)

### Community 46 - "ThreadMessage.tsx"
Cohesion: 0.19
Nodes (18): AttachmentPreviews, CopyCodeButton(), errorText(), InviteCard(), answer(), MessageServices, ProtectedBar(), run() (+10 more)

### Community 47 - "SignaturesTab.tsx"
Cohesion: 0.16
Nodes (19): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+11 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.15
Nodes (17): AccountsTab(), runDiagnosis(), describeStatus(), ComposeTab(), FontsTab(), ViewerTab(), JunkTab(), TemplatesTab() (+9 more)

### Community 49 - "parse_message"
Cohesion: 0.34
Nodes (10): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+2 more)

### Community 50 - "react"
Cohesion: 0.11
Nodes (29): lucide-react@^1.91.0, Architettura SOLID, lucide-react, react, AppIcon(), AppIconProps, CustomIcons, ComposeFormatBar() (+21 more)

### Community 51 - "lib.rs"
Cohesion: 0.12
Nodes (21): Content, dispatch_outbox(), mail_content(), mail_forget_password(), mail_load(), mail_outbox(), mail_outbox_cancel(), mail_outbox_retry() (+13 more)

### Community 52 - "extras.rs"
Cohesion: 0.19
Nodes (16): Check, check(), invite_reply(), mail_diagnose(), open_protected(), Opened, pgp_open(), deliver() (+8 more)

### Community 53 - "addressKey"
Cohesion: 0.27
Nodes (7): Props, SenderWarning(), useSenderCheck(), SenderTrust, SenderTrustValue, checkSender(), SenderWarningInfo

### Community 54 - "AppIcon"
Cohesion: 0.16
Nodes (16): ListDetails, MessageList(), MessageViewer(), Onboarding(), Step, Sidebar(), renderSection(), toggleSection() (+8 more)

### Community 55 - "message_ops.rs"
Cohesion: 0.48
Nodes (3): mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "types.ts"
Cohesion: 0.12
Nodes (24): RFC-8058, SidebarProps, IconPack, LUCIDE_MAP, SidebarIconProps, TABLER_MAP, Props, MAILBOXES (+16 more)

### Community 58 - "attachment_parts"
Cohesion: 0.23
Nodes (11): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), attachment_parts(), can_open(), hand_over(), is_invisible(), mail_attachment() (+3 more)

### Community 60 - "useMenuBar.ts"
Cohesion: 0.22
Nodes (15): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode (+7 more)

### Community 61 - "useExtendedCommands.ts"
Cohesion: 0.16
Nodes (17): Params, Place, same(), useHistory(), useTabs(), CATEGORIES, Category, categoryOf() (+9 more)

### Community 62 - "Endpoint"
Cohesion: 0.15
Nodes (18): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+10 more)

### Community 63 - "pgp.rs"
Cohesion: 0.13
Nodes (19): pgp_round_trip(), armored(), choose_key(), decrypt(), encrypted_block(), find(), gpg(), intact() (+11 more)

### Community 64 - "pop3.rs"
Cohesion: 0.15
Nodes (11): inbox(), live_pop(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session (+3 more)

### Community 65 - "useDesktop.ts"
Cohesion: 0.67
Nodes (3): 0.0.8b, Novità, Sicurezza

### Community 66 - "attachments.ts"
Cohesion: 0.15
Nodes (20): handleAttachFiles(), Attachment, ATTACHMENT_LIMIT, attachmentType(), decodedSize(), formatBytes(), fromFile(), fromRemote() (+12 more)

### Community 67 - "ExtendedDialogs.tsx"
Cohesion: 0.16
Nodes (12): CATEGORY_HELP, ExtendedDialog, ExtendedDialogs(), typing(), Props, BoxOption, plain(), QuickOpenDialog() (+4 more)

### Community 68 - "MessageWindow.tsx"
Cohesion: 0.14
Nodes (18): @fontsource-variable/inter@^5.0.0, @fontsource-variable/inter, App(), MessageWindow(), OpenedWindow, Prompt, PromptDialog(), useSafeLinks() (+10 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "MailSettings"
Cohesion: 0.05
Nodes (65): OnboardingProps, TabProps, BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize() (+57 more)

### Community 71 - "code.rs"
Cohesion: 0.22
Nodes (14): before(), CALLED, candidates(), find(), find_code(), finds_the_code_to_sign_in(), is_word_start(), leaves_other_numbers_alone() (+6 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "compose"
Cohesion: 0.19
Nodes (11): angled(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), images_in_the_text_travel_as_related_parts_and_come_back(), OutgoingAttachment (+3 more)

### Community 74 - "McpTab.tsx"
Cohesion: 0.24
Nodes (10): McpTab(), addServer(), patchServer(), removeServer(), runTest(), updateServers(), McpServerConfig, McpTestResult (+2 more)

### Community 75 - "0.0.29b"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "Open Mail App"
Cohesion: 0.09
Nodes (21): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura (+13 more)

### Community 77 - "contents"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 79 - "ThreadMessage"
Cohesion: 0.19
Nodes (15): darken(), flip(), HtmlBody(), wire(), light(), page(), parse(), policy() (+7 more)

### Community 81 - "rules.ts"
Cohesion: 0.13
Nodes (27): MessageListProps, SearchBarProps, SearchToken, Props, RulePreview(), SettingsModalProps, SmartMailboxDialog(), Actions (+19 more)

### Community 82 - "ComposeModal"
Cohesion: 0.11
Nodes (15): ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), payload(), storeDraft(), triggerSend(), laterOptions() (+7 more)

### Community 83 - "0.0.10b"
Cohesion: 0.29
Nodes (7): 0.0.10b, Aspetto, Correzioni, Lettura, Menu, Posta, Scrittura

### Community 84 - "0.0.12b"
Cohesion: 0.40
Nodes (5): 0.0.12b, Aspetto, Impostazioni, Lettura, Linux

### Community 85 - "0.0.20b"
Cohesion: 0.40
Nodes (5): 0.0.20b, Area di notifica, Barra laterale, Finestre e allegati, Menu del clic destro

### Community 86 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, jszip@^3.10.2, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0, jszip (+3 more)

### Community 87 - "compose"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 88 - "ComposeModal.tsx"
Cohesion: 0.16
Nodes (17): RecipientInput(), RecipientInputProps, Props, TemplatePicker(), insertTemplate(), ComposeModalProps, QUICK_EMOJIS, MailSignature (+9 more)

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

### Community 95 - "useMenuBar.ts"
Cohesion: 0.20
Nodes (15): inTauri(), MenuBarMode, MenuView, PREDEFINED, resized(), setStrip(), useFixedMenu(), useHoverMenu() (+7 more)

### Community 96 - "useMenuCommands.ts"
Cohesion: 0.16
Nodes (10): FLAG_COLORS, MenuDialog, PrefTab, MENUS, compose(), exec(), MenuActions, COMPARE (+2 more)

### Community 97 - "backendAvailable"
Cohesion: 0.10
Nodes (27): announce(), removeAccount(), resetAllData(), handleCreate(), isArubaFreeAddress(), ContactsSettings(), update(), emit() (+19 more)

### Community 98 - "vite.config.ts"
Cohesion: 0.25
Nodes (3): @vitejs/plugin-react@^4.3.4, @vitejs/plugin-react, pdfAssets()

### Community 99 - "0.0.13b"
Cohesion: 0.67
Nodes (3): 0.0.13b, Aggiornamenti, Pacchetti personalizzati

### Community 100 - "dates.ts"
Cohesion: 0.19
Nodes (15): MessageHeader(), Props, RelatedDialog(), SearchBar(), daysBetween(), fullDate(), headerDate(), isToday() (+7 more)

### Community 101 - "unsubscribe.rs"
Cohesion: 0.24
Nodes (8): accepted(), one_click(), only_plain_https_is_accepted(), only_the_declared_header_counts(), public(), public_v4(), the_local_network_is_refused(), unsubscribe()

### Community 103 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, start, tauri

### Community 104 - "EmailMessage"
Cohesion: 0.67
Nodes (3): 0.0.26b, Correzioni, Finestra

### Community 106 - "useUpdater.ts"
Cohesion: 0.16
Nodes (17): UpdatesTabProps, APP_VERSION, UpdateActions(), UpdateCard(), Options, UpdatePhase, Updater, useUpdater() (+9 more)

### Community 107 - "SignaturesTab"
Cohesion: 0.67
Nodes (3): 0.0.31b, Barra dei menu, Correzioni

### Community 108 - "editor.ts"
Cohesion: 0.31
Nodes (12): Direction, editorOf(), exec(), normalizeLink(), prepareLink(), removeList(), selectedText(), setBlockDirection() (+4 more)

### Community 109 - "0.0.21b"
Cohesion: 0.67
Nodes (3): 0.0.21b, Messaggi e interfaccia, Ricezione e sincronizzazione

### Community 110 - "smtp_transport"
Cohesion: 0.29
Nodes (6): live_smtp_roundtrip(), redirect(), resent(), smtp_transport(), test_smtp(), address()

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "XOauth2"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

### Community 113 - "useMessageSelection.ts"
Cohesion: 0.48
Nodes (5): SelectionClickEvent, useMessageSelection(), UseMessageSelectionParams, computeRangeSelection(), normalizeSelection()

### Community 114 - "FindBar.tsx"
Cohesion: 0.36
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 115 - "useSafePaste.ts"
Cohesion: 0.39
Nodes (7): isImageFile(), useSafePaste(), imageIn(), insert(), onDrop(), onPaste(), sanitizeHtml()

### Community 116 - "useSenderLearning.ts"
Cohesion: 0.43
Nodes (5): useSenderLearning(), learnSenders(), SenderContact, senderContacts(), contact()

### Community 117 - "organize"
Cohesion: 0.53
Nodes (4): organize(), count(), junkClassifier(), words()

### Community 118 - "SignaturesTab"
Cohesion: 0.53
Nodes (6): SignaturesTab(), addSignature(), removeSignature(), update(), updateSig(), signatureToText()

## Knowledge Gaps
- **19 isolated node(s):** `TAG`, `mail-linux`, `Imitates`, `Mixed`, `NotFrom` (+14 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 597 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `MenuDialogs.tsx`, `AddAccountModal.tsx`, `mailBackend.ts`, `App.tsx`, `AttachmentArea.tsx`, `storage.ts`, `ThreadMessage.tsx`, `SignaturesTab.tsx`, `SettingsModal.tsx`, `addressKey`, `AppIcon`, `types.ts`, `useMenuBar.ts`, `useExtendedCommands.ts`, `attachments.ts`, `ExtendedDialogs.tsx`, `MessageWindow.tsx`, `MailSettings`, `McpTab.tsx`, `ThreadMessage`, `rules.ts`, `dependencies`, `ComposeModal.tsx`, `useMenuBar.ts`, `useMenuCommands.ts`, `backendAvailable`, `dates.ts`, `useUpdater.ts`, `useMessageSelection.ts`, `FindBar.tsx`, `useSafePaste.ts`, `useSenderLearning.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **What connects `TAG`, `mail-linux`, `Imitates` to the rest of the system?**
  _19 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.06696428571428571 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `MenuDialogs.tsx`, `useMenuCommands`, `AddAccountModal.tsx`, `mailBackend.ts`, `App.tsx`, `storage.ts`, `ThreadMessage.tsx`, `SettingsModal.tsx`, `react`, `AppIcon`, `types.ts`, `useMenuBar.ts`, `useExtendedCommands.ts`, `ExtendedDialogs.tsx`, `MessageWindow.tsx`, `MailSettings`, `ThreadMessage`, `rules.ts`, `ComposeModal`, `useMenuBar.ts`, `useMenuCommands.ts`, `backendAvailable`, `useUpdater.ts`, `editor.ts`, `useMessageSelection.ts`, `useSenderLearning.ts`, `organize`, `menuShortcuts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `EmailMessage` connect `rules.ts` to `MenuDialogs.tsx`, `AddAccountModal.tsx`, `mailBackend.ts`, `App.tsx`, `ThreadMessage.tsx`, `SettingsModal.tsx`, `react`, `addressKey`, `AppIcon`, `types.ts`, `useExtendedCommands.ts`, `attachments.ts`, `ExtendedDialogs.tsx`, `MessageWindow.tsx`, `useMenuCommands.ts`, `dates.ts`, `useMessageSelection.ts`, `useSenderLearning.ts`, `organize`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._