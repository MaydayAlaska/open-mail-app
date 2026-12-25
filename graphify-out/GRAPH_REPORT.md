# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 255 files · ~182,054 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2652 nodes · 6874 edges · 119 communities (107 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 161 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4ee6a793`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- sender_check.rs
- csp
- create-release
- with
- useMenuCommands.ts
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
- AttachmentArea.tsx
- fake_imap.py
- steps
- prova
- build-tauri
- extras.rs
- updater.rs
- contents
- imap.sh
- photo.rs
- MailApp
- blocklist.rs
- react
- backendAvailable
- release-cleanup.yml
- mailBackend.ts
- html.rs
- @tauri-apps/api
- storage.ts
- pgp.rs
- smtp_limit.rs
- Delta
- useExtendedCommands
- desktop.rs
- bridge.rs
- carddav.rs
- extras.rs
- HtmlBody.tsx
- SignaturesTab.tsx
- lib.rs
- ExtendedDialogs.tsx
- useBlocklists.ts
- types.ts
- smtp_limit.rs
- tauri.macos.conf.json
- save_as.rs
- message_ops.rs
- SignaturesTab
- replyRecipients.ts
- useMailSync.ts
- SettingsModal.tsx
- ThreadMessage.tsx
- FindBar.tsx
- 0.0.34b
- MenuDialogs.tsx
- linux.rs
- FontSetting.tsx
- code.rs
- message.json
- pop3.rs
- 0.0.29b
- addressBooks.ts
- contents
- jobs
- contacts.rs
- install.sh
- EmailMessage
- invite.rs
- 0.0.10b
- 0.0.12b
- 0.0.20b
- organize
- compose
- ComposeModal.tsx
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- scripts
- react
- senderTrust
- README.md
- avatar.rs
- vite.config.ts
- vcard_edit.rs
- dependencies
- useUpdater.ts
- SignaturesTab
- 0.0.26b
- 0.0.21b
- recipientSuggestions.ts
- spam.ts
- Details
- useExtendedCommands.ts
- install
- 0.0.32b
- MessageWindow.tsx
- utf7.rs
- sync.rs
- unsubscribe.rs
- pdf.ts
- events
- 0.0.11b
- 0.0.28b

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 135 edges
2. `react` - 116 edges
3. `Store` - 85 edges
4. `EmailMessage` - 83 edges
5. `backendAvailable()` - 68 edges
6. `call()` - 66 edges
7. `MailSettings` - 63 edges
8. `AppIcon()` - 59 edges
9. `MailAccount` - 49 edges
10. `MailboxId` - 46 edges

## Surprising Connections (you probably didn't know these)
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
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
- 2-file cycle: `src-tauri/src/carddav.rs -> src-tauri/src/contacts.rs -> src-tauri/src/carddav.rs`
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

## Communities (119 total, 12 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.18
Nodes (14): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, vite@^6.0.1, name (+6 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "sender_check.rs"
Cohesion: 0.06
Nodes (63): a_link_that_names_another_place_is_seen(), archive(), check_sender(), CLAIMS, clean(), COMPANIES, Contact, COUNTERS (+55 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (34): app, macOSPrivateApi, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl (+26 more)

### Community 4 - "create-release"
Cohesion: 0.29
Nodes (7): if, outputs, permissions, runs-on, create-release, release_id, version

### Community 5 - "with"
Cohesion: 0.12
Nodes (16): with, args, cache, key, name, node-version, path, persist-credentials (+8 more)

### Community 6 - "useMenuCommands.ts"
Cohesion: 0.06
Nodes (54): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuDialog (+46 more)

### Community 7 - "Store"
Cohesion: 0.07
Nodes (16): RemoteAttachment, RemoteMessage, Item, an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk() (+8 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.04
Nodes (45): Content, addr_list(), angled(), attachment_kind(), ATTACHMENT_LIMIT, attachment_part(), build_message(), build_stored_copy() (+37 more)

### Community 11 - "CHANGELOG.md"
Cohesion: 0.09
Nodes (22): 0.0.13b, 0.0.17b, 0.0.19b, 0.0.22b, 0.0.23b, 0.0.25b, 0.0.27b, 0.0.30b (+14 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "mcp.rs"
Cohesion: 0.06
Nodes (38): ask(), Url, enable_spell_checking(), open_message_window(), speak(), stop_speaking(), allowed(), is_plain_http() (+30 more)

### Community 20 - "AttachmentArea.tsx"
Cohesion: 0.19
Nodes (12): SOLID, Architettura SOLID, AttachmentArea(), entries(), canPreview(), copyPicture(), Icon(), isImage() (+4 more)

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
Cohesion: 0.19
Nodes (12): check_signed(), mail_store_password(), a_password_only_goes_to_its_servers(), entry(), internal_keyring_entries_are_never_sent(), password_for(), read_password(), seal_password() (+4 more)

### Community 26 - "updater.rs"
Cohesion: 0.07
Nodes (48): appimage_entries_are_removed(), command(), open(), outside(), an_older_version_is_refused(), another_appimage_is_left_alone(), appimage_is_replaced_in_place(), Asset (+40 more)

### Community 27 - "contents"
Cohesion: 0.22
Nodes (9): permissions, permissions, publish, attestations, contents, id-token, needs, permissions (+1 more)

### Community 29 - "photo.rs"
Cohesion: 0.10
Nodes (16): converted(), data_url(), decode(), download(), links_stay_on_the_internet(), makes_a_square_jpeg_over_white(), MAX_INPUT, MAX_SIDE (+8 more)

### Community 30 - "MailApp"
Cohesion: 0.04
Nodes (93): errorText(), handleWindowControl(), MailApp(), announce(), composeFrom(), confirmEmpty(), deleteFolder(), deleteRow() (+85 more)

### Community 31 - "blocklist.rs"
Cohesion: 0.08
Nodes (29): blocklist_set_key(), blocklist_status(), blocklist_sync(), Blocklists, download(), Entries, entry(), fetch() (+21 more)

### Community 32 - "react"
Cohesion: 0.08
Nodes (41): react, REMOVE_AFTER, AppIcon(), AppIconProps, CustomIcons, ComposeFormatBar(), ComposeFormatBarProps, ConditionsEditor() (+33 more)

### Community 33 - "backendAvailable"
Cohesion: 0.07
Nodes (37): AccountAssistant(), handleCancelOauth(), handleCreate(), handleOpenUrl(), handleReopenOauth(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps (+29 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.08
Nodes (56): RFC-5322, AccountEditForm(), submit(), sameMessage(), useMailActions(), account(), attachmentPreview(), call() (+48 more)

### Community 36 - "html.rs"
Cohesion: 0.12
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 37 - "@tauri-apps/api"
Cohesion: 0.13
Nodes (20): @tauri-apps/api, Choice, Options, useCloseBehavior(), Shortcuts, typing(), useDesktop(), useShortcuts() (+12 more)

### Community 38 - "storage.ts"
Cohesion: 0.21
Nodes (16): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+8 more)

### Community 39 - "pgp.rs"
Cohesion: 0.13
Nodes (20): pgp_round_trip(), address(), armored(), choose_key(), decrypt(), encrypted_block(), find(), gpg() (+12 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.11
Nodes (28): oauth_cancel(), oauth_login(), mail_forget_password(), forget_password(), access_token(), ACTIVE, ActiveSession, allowed() (+20 more)

### Community 43 - "Delta"
Cohesion: 0.19
Nodes (19): mail_import(), append(), delete(), folder(), folder_op(), get(), next_id(), prepare() (+11 more)

### Community 44 - "useExtendedCommands"
Cohesion: 0.14
Nodes (12): remind(), emit(), errorText(), useExtendedCommands(), find(), priority(), readAloud(), redirect() (+4 more)

### Community 45 - "desktop.rs"
Cohesion: 0.15
Nodes (16): is_from_line(), Launch, launched(), mail_export(), mail_source(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened() (+8 more)

### Community 46 - "bridge.rs"
Cohesion: 0.05
Nodes (26): Answer, BLOCKED, Bridge, Call, EVENTS, failure(), from_page(), Head (+18 more)

### Community 47 - "carddav.rs"
Cohesion: 0.11
Nodes (29): book_href(), candidates(), card_url(), client(), consent(), credentials_stay_in_the_domain(), delete(), discover() (+21 more)

### Community 48 - "extras.rs"
Cohesion: 0.16
Nodes (16): Check, check(), invite_reply(), mail_diagnose(), oauth_reopen(), open_protected(), Opened, pgp_open() (+8 more)

### Community 49 - "HtmlBody.tsx"
Cohesion: 0.19
Nodes (13): darken(), flip(), wire(), light(), page(), parse(), policy(), Rgb (+5 more)

### Community 50 - "SignaturesTab.tsx"
Cohesion: 0.13
Nodes (23): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+15 more)

### Community 51 - "lib.rs"
Cohesion: 0.11
Nodes (40): AccountRef, add_message(), attachment_names_stay_inside_the_folder(), attachment_parts(), can_open(), deliver(), dispatch_outbox(), emit() (+32 more)

### Community 52 - "ExtendedDialogs.tsx"
Cohesion: 0.21
Nodes (8): CATEGORY_HELP, ExtendedDialog, plain(), QuickOpenDialog(), SourceDialog(), Toggle, TogglesDialog(), TOOLBAR_GROUPS

### Community 53 - "useBlocklists.ts"
Cohesion: 0.23
Nodes (9): KeyField(), SecurityTab(), when(), Blocklists, useBlocklists(), blocklistSetKey(), BlocklistStatus, blocklistStatus() (+1 more)

### Community 54 - "types.ts"
Cohesion: 0.15
Nodes (18): RFC-8058, renderSection(), toggleSection(), SidebarProps, IconPack, LUCIDE_MAP, SidebarIcon(), SidebarIconProps (+10 more)

### Community 55 - "smtp_limit.rs"
Cohesion: 0.12
Nodes (25): host_key(), bad_replies_are_refused(), CACHE, cache_key(), cached(), conversation_with_a_server(), DEFAULT_LIMIT, ehlo() (+17 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "save_as.rs"
Cohesion: 0.39
Nodes (4): demo_attachment(), FILES, choose_and_write(), mail_attachment_save_as()

### Community 58 - "message_ops.rs"
Cohesion: 0.48
Nodes (3): mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 59 - "SignaturesTab"
Cohesion: 0.53
Nodes (6): SignaturesTab(), addSignature(), removeSignature(), update(), updateSig(), signatureToText()

### Community 60 - "replyRecipients.ts"
Cohesion: 0.67
Nodes (3): address(), replyAllRecipients(), take()

### Community 61 - "useMailSync.ts"
Cohesion: 0.36
Nodes (9): applyDelta(), connectionKey(), errorText(), INTERVALS_MS, localFields(), Options, useMailSync(), listenMail() (+1 more)

### Community 62 - "SettingsModal.tsx"
Cohesion: 0.07
Nodes (41): Props, TemplatePicker(), OnboardingProps, ComposeTab(), FontsTab(), TabProps, ViewerTab(), McpTab() (+33 more)

### Community 63 - "ThreadMessage.tsx"
Cohesion: 0.11
Nodes (29): AttachmentPreviews, CopyCodeButton(), HtmlBody(), errorText(), InviteCard(), answer(), MessageServices, ProtectedBar() (+21 more)

### Community 64 - "FindBar.tsx"
Cohesion: 0.36
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 65 - "0.0.34b"
Cohesion: 0.67
Nodes (3): 0.0.34b, Correzioni, Novità

### Community 68 - "MenuDialogs.tsx"
Cohesion: 0.08
Nodes (37): ActivityDialog(), describe(), Check, ConnectionDialog(), DocDialog(), DocDialogProps, ExtendedDialogs(), typing() (+29 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.06
Nodes (56): BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize(), sample(), GeneralTab() (+48 more)

### Community 71 - "code.rs"
Cohesion: 0.22
Nodes (14): before(), CALLED, candidates(), find(), find_code(), finds_the_code_to_sign_in(), is_word_start(), leaves_other_numbers_alone() (+6 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 74 - "pop3.rs"
Cohesion: 0.13
Nodes (11): tls_connector(), inbox(), live_pop(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox (+3 more)

### Community 75 - "0.0.29b"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "addressBooks.ts"
Cohesion: 0.08
Nodes (42): removeAccount(), resetAllData(), AddressBookPanel(), editable(), labelOf(), mark(), remove(), toggle() (+34 more)

### Community 77 - "contents"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 79 - "contacts.rs"
Cohesion: 0.20
Nodes (16): Book, components(), Contact, fetch(), keeps_where_each_card_is(), MAX_LINKED, MAX_RESPONSE, parse() (+8 more)

### Community 81 - "EmailMessage"
Cohesion: 0.10
Nodes (38): Props, MessageListProps, BoxOption, Props, RulePreview(), SettingsModalProps, Actions, useApplyRule() (+30 more)

### Community 82 - "invite.rs"
Cohesion: 0.31
Nodes (12): date(), event(), ICS, Invite, mail_address(), parse(), property(), reads_and_answers_an_invite() (+4 more)

### Community 83 - "0.0.10b"
Cohesion: 0.29
Nodes (7): 0.0.10b, Aspetto, Correzioni, Lettura, Menu, Posta, Scrittura

### Community 84 - "0.0.12b"
Cohesion: 0.40
Nodes (5): 0.0.12b, Aspetto, Impostazioni, Lettura, Linux

### Community 85 - "0.0.20b"
Cohesion: 0.40
Nodes (5): 0.0.20b, Area di notifica, Barra laterale, Finestre e allegati, Menu del clic destro

### Community 86 - "organize"
Cohesion: 0.53
Nodes (4): organize(), count(), junkClassifier(), words()

### Community 87 - "compose"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 88 - "ComposeModal.tsx"
Cohesion: 0.06
Nodes (50): MailAccount, Props, RecipientInput(), ComposeModal(), bodyHtml(), bodyText(), handleAttachFiles(), handleToolbarMouseDown() (+42 more)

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

### Community 95 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, bridge, build, dev, start, tauri

### Community 96 - "react"
Cohesion: 0.09
Nodes (26): AddressBookPanelProps, Draft, ContactDialog(), ContactDialogProps, Field, FIELDS, REQUIRED, split() (+18 more)

### Community 98 - "README.md"
Cohesion: 0.08
Nodes (23): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, Struttura, Avvio in sviluppo (+15 more)

### Community 99 - "avatar.rs"
Cohesion: 0.17
Nodes (19): accepts_only_small_images(), chosen_folder(), chosen_photo(), clear_photos(), data_url(), download(), folder(), fresh() (+11 more)

### Community 101 - "vite.config.ts"
Cohesion: 0.25
Nodes (3): @vitejs/plugin-react@^4.3.4, @vitejs/plugin-react, pdfAssets()

### Community 103 - "vcard_edit.rs"
Cohesion: 0.16
Nodes (15): an_attached_message_travels_unencoded(), apply(), CARD, Change, changes_only_what_was_changed(), details(), head(), kind() (+7 more)

### Community 104 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0 (+5 more)

### Community 106 - "useUpdater.ts"
Cohesion: 0.15
Nodes (18): UpdatesTab(), UpdatesTabProps, APP_VERSION, UpdateActions(), UpdateCard(), Options, UpdatePhase, Updater (+10 more)

### Community 107 - "SignaturesTab"
Cohesion: 0.67
Nodes (3): 0.0.31b, Barra dei menu, Correzioni

### Community 108 - "0.0.26b"
Cohesion: 0.67
Nodes (3): 0.0.26b, Correzioni, Finestra

### Community 109 - "0.0.21b"
Cohesion: 0.67
Nodes (3): 0.0.21b, Messaggi e interfaccia, Ricezione e sincronizzazione

### Community 110 - "recipientSuggestions.ts"
Cohesion: 0.20
Nodes (18): RecipientInputProps, useRecipientSuggest(), close(), onKeyDown(), pick(), parseAddress(), addressAt(), addressesIn() (+10 more)

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "Details"
Cohesion: 0.28
Nodes (7): add(), Details, book_password(), contacts_add(), contacts_delete(), contacts_fetch(), contacts_update()

### Community 113 - "useExtendedCommands.ts"
Cohesion: 0.17
Nodes (17): CATEGORY_BOXES, ICONS, Params, Place, same(), useHistory(), CATEGORIES, Category (+9 more)

### Community 115 - "install"
Cohesion: 0.29
Nodes (4): Callback, install(), call(), invoke()

### Community 116 - "0.0.32b"
Cohesion: 0.33
Nodes (6): 0.0.32b, Composizione, Messaggi, Modelli e regole, Pacchetti icone, Sicurezza

### Community 117 - "MessageWindow.tsx"
Cohesion: 0.15
Nodes (17): App(), MessageWindow(), link(), OpenedWindow, Prompt, PromptDialog(), useSafeLinks(), ThemePreference (+9 more)

### Community 120 - "utf7.rs"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 121 - "sync.rs"
Cohesion: 0.14
Nodes (50): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+42 more)

### Community 125 - "unsubscribe.rs"
Cohesion: 0.07
Nodes (32): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write(), ARG (+24 more)

### Community 127 - "pdf.ts"
Cohesion: 0.24
Nodes (8): pdfjs-dist@^6.5.438, pdfjs-dist, Preview(), asset(), PDF_MAX_PAGES, PDF_MAX_PREVIEWS, pdfjs(), renderPdf()

### Community 142 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 143 - "0.0.28b"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

## Knowledge Gaps
- **27 isolated node(s):** `TAG`, `mail-linux`, `CardDav`, `Gravatar`, `Domains` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 698 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `useMenuCommands.ts`, `AttachmentArea.tsx`, `MailApp`, `backendAvailable`, `mailBackend.ts`, `@tauri-apps/api`, `storage.ts`, `HtmlBody.tsx`, `SignaturesTab.tsx`, `ExtendedDialogs.tsx`, `useBlocklists.ts`, `types.ts`, `useMailSync.ts`, `SettingsModal.tsx`, `ThreadMessage.tsx`, `FindBar.tsx`, `MenuDialogs.tsx`, `FontSetting.tsx`, `addressBooks.ts`, `EmailMessage`, `ComposeModal.tsx`, `react`, `dependencies`, `useUpdater.ts`, `recipientSuggestions.ts`, `useExtendedCommands.ts`, `MessageWindow.tsx`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **What connects `TAG`, `mail-linux`, `CardDav` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.06308610400682012 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `Delta`, `bridge.rs`, `lib.rs`, `pop3.rs`, `sync.rs`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `useMenuCommands.ts`, `AttachmentArea.tsx`, `react`, `backendAvailable`, `mailBackend.ts`, `@tauri-apps/api`, `storage.ts`, `useExtendedCommands`, `useBlocklists.ts`, `useMailSync.ts`, `SettingsModal.tsx`, `ThreadMessage.tsx`, `MenuDialogs.tsx`, `FontSetting.tsx`, `addressBooks.ts`, `EmailMessage`, `organize`, `ComposeModal.tsx`, `react`, `senderTrust`, `useUpdater.ts`, `recipientSuggestions.ts`, `useExtendedCommands.ts`, `MessageWindow.tsx`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._