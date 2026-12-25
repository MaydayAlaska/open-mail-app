# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 227 files · ~165,351 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2271 nodes · 5832 edges · 121 communities (107 shown, 14 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 117 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `91b90488`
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
- recipientSuggestions.ts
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
- AppIcon.tsx
- lib.rs
- extras.rs
- addressKey
- AppIcon
- message_ops.rs
- tauri.macos.conf.json
- EmailMessage
- attachment_parts
- XOauth2
- useMenuBar.ts
- categories.ts
- Endpoint
- IconSetSetting.tsx
- Vault
- useDesktop.ts
- desktop_extras.rs
- ExtendedDialogs.tsx
- vibrancy.ts
- linux.rs
- FontSetting.tsx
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
- ComposeModal.tsx
- 0.0.10b
- 0.0.12b
- 0.0.20b
- dependencies
- compose
- packageStore.ts
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- MessageExtras.tsx
- crypt.rs
- useExtendedCommands.ts
- vite.config.ts
- 0.0.13b
- MessageHeader.tsx
- PackageList.tsx
- scripts
- EmailMessage
- events
- backendAvailable
- SignaturesTab
- SidebarIcon.tsx
- 0.0.21b
- MessageWindow.tsx
- spam.ts
- XOauth2
- packageLoader.ts
- FindBar.tsx
- useSafePaste.ts
- utf7.rs
- sync_folder
- useOutbox.ts
- pdfjs-dist
- useLoginCode.ts

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 128 edges
2. `react` - 101 edges
3. `Store` - 85 edges
4. `EmailMessage` - 76 edges
5. `backendAvailable()` - 62 edges
6. `MailSettings` - 55 edges
7. `AppIcon()` - 55 edges
8. `call()` - 52 edges
9. `MailState` - 45 edges
10. `MailAccount` - 43 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx
- `Architettura SOLID` --references--> `MacSelect()`  [INFERRED]
  README.md → src/components/MacSelect.tsx
- `Architettura SOLID` --references--> `WindowControls()`  [INFERRED]
  README.md → src/components/WindowControls.tsx

## Import Cycles
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/invite.rs -> src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/invite.rs`

## Communities (121 total, 14 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.18
Nodes (14): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, @vitejs/plugin-react@^4.3.4, name (+6 more)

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
Cohesion: 0.07
Nodes (32): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write(), ARG (+24 more)

### Community 7 - "Store"
Cohesion: 0.07
Nodes (15): RemoteMessage, inbox(), an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job() (+7 more)

### Community 8 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+8 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.04
Nodes (17): ATTACHMENT_LIMIT, attachment_part(), classifies_folders_by_name(), classify_mailbox(), INLINE_LIMIT, KEYRING_SERVICE, live_smtp_roundtrip(), text_header! (+9 more)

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
Cohesion: 0.07
Nodes (47): pgp_round_trip(), a_server_error_is_not_a_success(), answer(), command_line(), commands_are_shown_whole(), endpoint(), event_answer(), http() (+39 more)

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
Nodes (56): errorText(), handleWindowControl(), MailApp(), addContact(), announce(), composeFrom(), confirmEmpty(), deleteFolder() (+48 more)

### Community 31 - "recipientSuggestions.ts"
Cohesion: 0.15
Nodes (22): RecipientInput(), RecipientInputProps, PreviousRecipientsDialogProps, useRecipientSuggest(), close(), onKeyDown(), pick(), parseAddress() (+14 more)

### Community 32 - "useMenuCommands"
Cohesion: 0.12
Nodes (22): compose(), exec(), useMenuCommands(), goTo(), stepBox(), stepUnread(), capitalize(), Direction (+14 more)

### Community 33 - "AddAccountModal.tsx"
Cohesion: 0.07
Nodes (43): ActivityDialog(), describe(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), MailAccount (+35 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.07
Nodes (64): RFC-5322, handleAttachment(), handleCreate(), submit(), Shortcuts, typing(), useDesktop(), useShortcuts() (+56 more)

### Community 36 - "html.rs"
Cohesion: 0.12
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 37 - "App.tsx"
Cohesion: 0.09
Nodes (26): NO_ICONS, DEMO_ACCOUNTS, DEMO_MESSAGES, DEMO_SIGNATURES, loadDemoFile(), SelectionClickEvent, useMessageSelection(), UseMessageSelectionParams (+18 more)

### Community 38 - "invite.rs"
Cohesion: 0.15
Nodes (19): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+11 more)

### Community 39 - "AttachmentArea.tsx"
Cohesion: 0.20
Nodes (12): AttachmentArea(), entries(), canPreview(), copyPicture(), Icon(), isImage(), Preview(), Props (+4 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.07
Nodes (35): host_key(), tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session (+27 more)

### Community 43 - "Delta"
Cohesion: 0.22
Nodes (20): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+12 more)

### Community 44 - "storage.ts"
Cohesion: 0.22
Nodes (15): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+7 more)

### Community 45 - "desktop.rs"
Cohesion: 0.13
Nodes (17): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+9 more)

### Community 46 - "ThreadMessage.tsx"
Cohesion: 0.28
Nodes (10): AttachmentPreviews, ContentSchemeButton(), Props, CopyCodeButton(), MessageServices, MessageViewerProps, Props, FollowLink (+2 more)

### Community 47 - "SignaturesTab.tsx"
Cohesion: 0.16
Nodes (20): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+12 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.13
Nodes (23): ComposeTab(), FontsTab(), TabProps, ViewerTab(), ContactsSettings(), update(), JunkTab(), TemplatesTab() (+15 more)

### Community 49 - "parse_message"
Cohesion: 0.19
Nodes (17): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_forget_password(), mail_load(), mail_preview() (+9 more)

### Community 50 - "AppIcon.tsx"
Cohesion: 0.16
Nodes (14): lucide-react, REMOVE_AFTER, AppIconProps, AppIconsProvider, CustomIcons, MacSelectOption, MacSelectProps, AccountsTab() (+6 more)

### Community 51 - "lib.rs"
Cohesion: 0.16
Nodes (12): Content, dispatch_outbox(), mail_content(), mail_outbox_cancel(), mail_outbox_retry(), menu_strip(), prefer_movable_window(), PREVIEW_LIMIT (+4 more)

### Community 52 - "extras.rs"
Cohesion: 0.17
Nodes (18): Check, check(), invite_reply(), mail_diagnose(), open_protected(), Opened, pgp_open(), deliver() (+10 more)

### Community 53 - "addressKey"
Cohesion: 0.21
Nodes (11): react, Props, SenderWarning(), useSenderCheck(), SenderTrust, senderTrust(), choose(), SenderTrustValue (+3 more)

### Community 54 - "AppIcon"
Cohesion: 0.10
Nodes (27): AccountAssistant(), handleCancelOauth(), handleReopenOauth(), AppIcon(), ComposeFormatBar(), ComposeFormatBarProps, MacSelect(), ListDetails (+19 more)

### Community 55 - "message_ops.rs"
Cohesion: 0.48
Nodes (3): mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "EmailMessage"
Cohesion: 0.10
Nodes (35): RFC-8058, Architettura SOLID, ContextMenu(), ContextMenuEntry, ContextMenuProps, FLAG_COLORS, Props, MenuDialog (+27 more)

### Community 58 - "attachment_parts"
Cohesion: 0.23
Nodes (11): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), attachment_parts(), can_open(), hand_over(), is_invisible(), mail_attachment() (+3 more)

### Community 60 - "useMenuBar.ts"
Cohesion: 0.10
Nodes (32): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode (+24 more)

### Community 61 - "categories.ts"
Cohesion: 0.27
Nodes (12): remind(), CATEGORIES, Category, categoryOf(), isUrgent(), Priority, VALID_CATEGORIES, withPriority() (+4 more)

### Community 62 - "Endpoint"
Cohesion: 0.15
Nodes (18): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+10 more)

### Community 63 - "IconSetSetting.tsx"
Cohesion: 0.21
Nodes (11): BUILTINS, IconSetSetting(), upload(), IconSetSettingProps, preview(), PREVIEW_BOXES, PackageList(), choice() (+3 more)

### Community 64 - "Vault"
Cohesion: 0.19
Nodes (6): Vault, entry(), find_password(), forget_password(), seal_password(), store_password()

### Community 65 - "useDesktop.ts"
Cohesion: 0.67
Nodes (3): 0.0.8b, Novità, Sicurezza

### Community 66 - "desktop_extras.rs"
Cohesion: 0.23
Nodes (4): enable_spell_checking(), open_message_window(), speak(), stop_speaking()

### Community 67 - "ExtendedDialogs.tsx"
Cohesion: 0.08
Nodes (32): DocDialog(), DocDialogProps, CATEGORY_HELP, ExtendedDialog, ExtendedDialogs(), typing(), plain(), QuickOpenDialog() (+24 more)

### Community 68 - "vibrancy.ts"
Cohesion: 0.23
Nodes (8): App(), OpenedWindow, ThemePreference, useTheme(), Window, active(), initVibrancy(), syncWindowTheme()

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.28
Nodes (12): BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize(), sample(), useFontPreview() (+4 more)

### Community 71 - "code.rs"
Cohesion: 0.22
Nodes (14): before(), CALLED, candidates(), find(), find_code(), finds_the_code_to_sign_in(), is_word_start(), leaves_other_numbers_alone() (+6 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "compose"
Cohesion: 0.20
Nodes (10): angled(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), images_in_the_text_travel_as_related_parts_and_come_back(), OutgoingAttachment (+2 more)

### Community 74 - "McpTab.tsx"
Cohesion: 0.22
Nodes (11): McpTab(), addServer(), patchServer(), removeServer(), runTest(), updateServers(), McpTabProps, McpServerConfig (+3 more)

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
Cohesion: 0.14
Nodes (23): ConditionsEditor(), Props, RulePreview(), AddressList(), Props, RulesTab(), add(), save() (+15 more)

### Community 82 - "ComposeModal.tsx"
Cohesion: 0.07
Nodes (35): Props, TemplatePicker(), ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), insertTemplate(), payload() (+27 more)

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
Cohesion: 0.17
Nodes (12): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0 (+4 more)

### Community 87 - "compose"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 88 - "packageStore.ts"
Cohesion: 0.32
Nodes (9): useCustomPackages(), BUILTIN_FONTS, BuiltinFont, fontOverride(), clearPackages(), getPackage(), openDb(), run() (+1 more)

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

### Community 95 - "MessageExtras.tsx"
Cohesion: 0.33
Nodes (9): errorText(), InviteCard(), answer(), ProtectedBar(), run(), OpenedMessage, describeSignature(), inviteDate() (+1 more)

### Community 97 - "useExtendedCommands.ts"
Cohesion: 0.08
Nodes (34): handleAttachFiles(), emit(), errorText(), useExtendedCommands(), find(), openInWindow(), priority(), readAloud() (+26 more)

### Community 98 - "vite.config.ts"
Cohesion: 0.25
Nodes (3): vite@^6.0.1, vite, pdfAssets()

### Community 99 - "0.0.13b"
Cohesion: 0.67
Nodes (3): 0.0.13b, Aggiornamenti, Pacchetti personalizzati

### Community 100 - "MessageHeader.tsx"
Cohesion: 0.38
Nodes (4): MessageHeader(), Props, HeaderField, headerFields()

### Community 101 - "PackageList.tsx"
Cohesion: 0.31
Nodes (9): BuiltinChoice, PackageListProps, Status, usePackageList(), remove(), deletePackage(), listPackages(), PackageKind (+1 more)

### Community 103 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, start, tauri

### Community 104 - "EmailMessage"
Cohesion: 0.67
Nodes (3): 0.0.26b, Correzioni, Finestra

### Community 106 - "backendAvailable"
Cohesion: 0.08
Nodes (39): @tauri-apps/api, resetAllData(), handleOpenUrl(), link(), AccountEditForm(), GeneralTab(), GeneralTabProps, UpdatesTab() (+31 more)

### Community 107 - "SignaturesTab"
Cohesion: 0.67
Nodes (3): 0.0.31b, Barra dei menu, Correzioni

### Community 108 - "SidebarIcon.tsx"
Cohesion: 0.25
Nodes (6): LUCIDE_MAP, SidebarIconProps, TABLER_MAP, SF_ICONS, BaseMailboxId, include

### Community 109 - "0.0.21b"
Cohesion: 0.67
Nodes (3): 0.0.21b, Messaggi e interfaccia, Ricezione e sincronizzazione

### Community 110 - "MessageWindow.tsx"
Cohesion: 0.36
Nodes (7): MessageWindow(), Prompt, PromptDialog(), useSafeLinks(), useUnsubscribe(), inspectLink(), unsubscribeOneClick()

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "XOauth2"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

### Community 113 - "packageLoader.ts"
Cohesion: 0.19
Nodes (11): APP_ICON_IDS, FontPackManifest, IconMap, IconPackManifest, parseFontPackage(), loadEntry(), readEntry(), readManifest() (+3 more)

### Community 114 - "FindBar.tsx"
Cohesion: 0.36
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 115 - "useSafePaste.ts"
Cohesion: 0.26
Nodes (10): isImageFile(), MAX_BODY_IMAGE_BYTES, naturalWidth(), useBodyImage(), useSafePaste(), imageIn(), insert(), onDrop() (+2 more)

### Community 116 - "utf7.rs"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 117 - "sync_folder"
Cohesion: 0.53
Nodes (7): Folder, has_gmail_ext(), rebuild(), refresh_destination(), refresh_folders(), sync_all(), sync_folder()

### Community 118 - "useOutbox.ts"
Cohesion: 0.60
Nodes (4): useOutbox(), listenOutbox(), loadOutbox(), OutboxItem

### Community 119 - "pdfjs-dist"
Cohesion: 0.67
Nodes (3): pdfjs-dist@^6.5.438, pdfjs-dist, pdfjs()

## Knowledge Gaps
- **19 isolated node(s):** `TAG`, `mail-linux`, `Imitates`, `Mixed`, `NotFrom` (+14 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 593 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `addressKey` to `package.json`, `recipientSuggestions.ts`, `AddAccountModal.tsx`, `mailBackend.ts`, `App.tsx`, `AttachmentArea.tsx`, `storage.ts`, `ThreadMessage.tsx`, `SignaturesTab.tsx`, `SettingsModal.tsx`, `AppIcon.tsx`, `AppIcon`, `EmailMessage`, `useMenuBar.ts`, `IconSetSetting.tsx`, `ExtendedDialogs.tsx`, `vibrancy.ts`, `FontSetting.tsx`, `McpTab.tsx`, `ThreadMessage`, `rules.ts`, `ComposeModal.tsx`, `dependencies`, `packageStore.ts`, `MessageExtras.tsx`, `useExtendedCommands.ts`, `MessageHeader.tsx`, `PackageList.tsx`, `backendAvailable`, `SidebarIcon.tsx`, `MessageWindow.tsx`, `FindBar.tsx`, `useSafePaste.ts`, `useOutbox.ts`, `useLoginCode.ts`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `TAG`, `mail-linux`, `Imitates` to the rest of the system?**
  _19 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.06696428571428571 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `recipientSuggestions.ts`, `useMenuCommands`, `AddAccountModal.tsx`, `mailBackend.ts`, `App.tsx`, `storage.ts`, `SettingsModal.tsx`, `AppIcon.tsx`, `addressKey`, `AppIcon`, `EmailMessage`, `useMenuBar.ts`, `categories.ts`, `ExtendedDialogs.tsx`, `vibrancy.ts`, `ThreadMessage`, `rules.ts`, `ComposeModal.tsx`, `packageStore.ts`, `useExtendedCommands.ts`, `backendAvailable`, `MessageWindow.tsx`, `useOutbox.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `sync.rs`, `smtp_limit.rs`, `Delta`, `parse_message`, `lib.rs`, `Vault`, `sync_folder`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._