# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 268 files · ~183,935 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2714 nodes · 7056 edges · 140 communities (127 shown, 13 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 163 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4a1b9c93`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- sender_check.rs
- csp
- create-release
- with
- useMenuBar.ts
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
- smtp_limit.rs
- useDesktop.ts
- App.tsx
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
- src/types.ts
- useMenuCommands
- tauri.macos.conf.json
- save_as.rs
- message_ops.rs
- SignaturesTab
- i18n/index.ts
- useMailSync.ts
- SettingsModal.tsx
- ThreadMessage.tsx
- FindBar.tsx
- 0.0.34b
- EmailMessage
- ComposeModal.tsx
- MenuDialogs.tsx
- linux.rs
- FontSetting.tsx
- code.rs
- message.json
- parse_message
- pop3.rs
- 0.0.29b
- addressBooks.ts
- contents
- jobs
- contacts.rs
- install.sh
- rules.ts
- invite.rs
- 0.0.10b
- 0.0.12b
- 0.0.20b
- crypt.rs
- compose
- ComposeModal
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- scripts
- react
- Delta
- README.md
- avatar.rs
- Blocklists
- vite.config.ts
- vcard_edit.rs
- dependencies
- Doubt
- @tauri-apps/api
- SignaturesTab
- 0.0.26b
- 0.0.21b
- recipientSuggestions.ts
- spam.ts
- Details
- useExtendedCommands.ts
- AccountRef
- install
- 0.0.32b
- main.tsx
- check-i18n.mjs
- locale
- utf7.rs
- sync.rs
- useAddressBook.ts
- photoCache.ts
- McpTab.tsx
- unsubscribe.rs
- looks
- pdf.ts
- desktop_extras.rs
- messageSize.ts
- events
- MessageHeader.tsx
- help.ts
- useNewsletters.ts
- useSafePaste
- useSenderLearning.ts
- useSubstitutions.ts
- XOauth2
- 0.0.11b
- 0.0.28b

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 136 edges
2. `react` - 118 edges
3. `Store` - 85 edges
4. `EmailMessage` - 83 edges
5. `backendAvailable()` - 69 edges
6. `call()` - 66 edges
7. `MailSettings` - 64 edges
8. `AppIcon()` - 59 edges
9. `MailAccount` - 49 edges
10. `MailboxId` - 46 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Traduzioni` --references--> `locale()`  [INFERRED]
  AGENTS.md → src/i18n/index.ts
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MacSelect()`  [INFERRED]
  README.md → src/components/MacSelect.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx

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

## Communities (140 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.16
Nodes (16): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, vite@^6.0.1, @vitejs/plugin-react@^4.3.4 (+8 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "sender_check.rs"
Cohesion: 0.10
Nodes (29): a_link_that_names_another_place_is_seen(), check_sender(), CLAIMS, clean(), COMPANIES, Contact, COUNTERS, EVERYWHERE (+21 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (34): app, macOSPrivateApi, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl (+26 more)

### Community 4 - "create-release"
Cohesion: 0.29
Nodes (7): if, outputs, permissions, runs-on, create-release, release_id, version

### Community 5 - "with"
Cohesion: 0.12
Nodes (16): with, args, cache, key, name, node-version, path, persist-credentials (+8 more)

### Community 6 - "useMenuBar.ts"
Cohesion: 0.10
Nodes (32): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode (+24 more)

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
Nodes (29): an_attached_message_travels_unencoded(), angled(), ATTACHMENT_LIMIT, attachment_part(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), classifies_folders_by_name() (+21 more)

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
Cohesion: 0.09
Nodes (34): ask(), Url, allowed(), is_plain_http(), only_plain_http_asks_for_confirmation(), only_web_addresses_are_allowed(), open_link(), a_server_error_is_not_a_success() (+26 more)

### Community 20 - "AttachmentArea.tsx"
Cohesion: 0.20
Nodes (12): AttachmentArea(), entries(), canPreview(), copyPicture(), Icon(), isImage(), Preview(), Props (+4 more)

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
Cohesion: 0.17
Nodes (13): check_signed(), mail_store_password(), a_password_only_goes_to_its_servers(), entry(), find_password(), internal_keyring_entries_are_never_sent(), password_for(), read_password() (+5 more)

### Community 26 - "updater.rs"
Cohesion: 0.07
Nodes (48): appimage_entries_are_removed(), command(), open(), outside(), an_older_version_is_refused(), another_appimage_is_left_alone(), appimage_is_replaced_in_place(), Asset (+40 more)

### Community 27 - "contents"
Cohesion: 0.22
Nodes (9): permissions, permissions, publish, attestations, contents, id-token, needs, permissions (+1 more)

### Community 29 - "photo.rs"
Cohesion: 0.10
Nodes (17): contacts_update(), converted(), data_url(), decode(), download(), links_stay_on_the_internet(), makes_a_square_jpeg_over_white(), MAX_INPUT (+9 more)

### Community 30 - "MailApp"
Cohesion: 0.06
Nodes (58): errorText(), handleWindowControl(), MailApp(), composeFrom(), confirmEmpty(), deleteFolder(), deleteRow(), deleteRows() (+50 more)

### Community 31 - "blocklist.rs"
Cohesion: 0.10
Nodes (23): blocklist_set_key(), blocklist_status(), blocklist_sync(), download(), entry(), fetch(), file_of(), FLOOR (+15 more)

### Community 32 - "react"
Cohesion: 0.08
Nodes (34): AppIcon(), AppIconProps, AppIconsProvider, CustomIcons, ContentSchemeButton(), Props, ListDetails, MessageList() (+26 more)

### Community 33 - "backendAvailable"
Cohesion: 0.08
Nodes (30): AccountAssistant(), handleCancelOauth(), handleCreate(), handleOpenUrl(), handleReopenOauth(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps (+22 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.08
Nodes (54): RFC-5322, handleSend(), sameMessage(), useMailActions(), account(), attachmentPreview(), call(), cancelOutbox() (+46 more)

### Community 36 - "smtp_limit.rs"
Cohesion: 0.06
Nodes (51): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+43 more)

### Community 37 - "useDesktop.ts"
Cohesion: 0.36
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 38 - "App.tsx"
Cohesion: 0.07
Nodes (31): NO_ICONS, FavoritesBar(), DEMO_ACCOUNTS, DEMO_MESSAGES, DEMO_SIGNATURES, loadDemoFile(), DEMO_BLOCKED_SENDERS, DEMO_SUSPICIOUS_MESSAGES (+23 more)

### Community 39 - "pgp.rs"
Cohesion: 0.13
Nodes (19): pgp_round_trip(), armored(), choose_key(), decrypt(), encrypted_block(), find(), gpg(), intact() (+11 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.11
Nodes (29): oauth_cancel(), oauth_login(), oauth_reopen(), forget_password(), access_token(), ACTIVE, ActiveSession, allowed() (+21 more)

### Community 43 - "Delta"
Cohesion: 0.22
Nodes (18): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), rewrite() (+10 more)

### Community 44 - "useExtendedCommands"
Cohesion: 0.09
Nodes (23): announce(), emit(), errorText(), useExtendedCommands(), find(), openInWindow(), priority(), readAloud() (+15 more)

### Community 45 - "desktop.rs"
Cohesion: 0.12
Nodes (18): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+10 more)

### Community 46 - "bridge.rs"
Cohesion: 0.09
Nodes (23): Answer, BLOCKED, Bridge, Call, EVENTS, failure(), from_page(), Head (+15 more)

### Community 47 - "carddav.rs"
Cohesion: 0.10
Nodes (29): book_href(), candidates(), card_url(), client(), consent(), credentials_stay_in_the_domain(), delete(), discover() (+21 more)

### Community 48 - "extras.rs"
Cohesion: 0.15
Nodes (19): Check, check(), invite_reply(), mail_diagnose(), open_protected(), Opened, pgp_open(), deliver() (+11 more)

### Community 49 - "HtmlBody.tsx"
Cohesion: 0.20
Nodes (14): darken(), flip(), HtmlBody(), wire(), light(), page(), parse(), policy() (+6 more)

### Community 50 - "SignaturesTab.tsx"
Cohesion: 0.15
Nodes (20): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+12 more)

### Community 51 - "lib.rs"
Cohesion: 0.13
Nodes (22): attachment_parts(), Content, dispatch_outbox(), mail_attachment(), mail_content(), mail_forget_password(), mail_load(), mail_outbox_cancel() (+14 more)

### Community 52 - "ExtendedDialogs.tsx"
Cohesion: 0.17
Nodes (13): react, DocDialog(), CATEGORY_HELP, ExtendedDialog, ExtendedDialogs(), typing(), plain(), QuickOpenDialog() (+5 more)

### Community 53 - "useBlocklists.ts"
Cohesion: 0.23
Nodes (9): KeyField(), SecurityTab(), when(), Blocklists, useBlocklists(), blocklistSetKey(), BlocklistStatus, blocklistStatus() (+1 more)

### Community 54 - "src/types.ts"
Cohesion: 0.10
Nodes (32): RFC-8058, Props, MenuDialog, BoxOption, SearchBarProps, SearchToken, PrefTab, IconPack (+24 more)

### Community 55 - "useMenuCommands"
Cohesion: 0.12
Nodes (22): compose(), exec(), useMenuCommands(), goTo(), stepBox(), stepUnread(), capitalize(), Direction (+14 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "save_as.rs"
Cohesion: 0.25
Nodes (9): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), can_open(), hand_over(), is_invisible(), safe_name(), choose_and_write() (+1 more)

### Community 58 - "message_ops.rs"
Cohesion: 0.48
Nodes (3): mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 59 - "SignaturesTab"
Cohesion: 0.53
Nodes (6): SignaturesTab(), addSignature(), removeSignature(), update(), updateSig(), signatureToText()

### Community 60 - "i18n/index.ts"
Cohesion: 0.15
Nodes (18): useLanguage(), dates, en, settings, isLanguage(), Language, LanguagePreference, LANGUAGES (+10 more)

### Community 61 - "useMailSync.ts"
Cohesion: 0.19
Nodes (15): REMOVE_AFTER, AccountsTab(), runDiagnosis(), describeStatus(), applyDelta(), connectionKey(), errorText(), INTERVALS_MS (+7 more)

### Community 62 - "SettingsModal.tsx"
Cohesion: 0.08
Nodes (32): ComposeTab(), FontsTab(), TabProps, ViewerTab(), SignaturesTabProps, Props, TemplatesTab(), add() (+24 more)

### Community 63 - "ThreadMessage.tsx"
Cohesion: 0.11
Nodes (31): AttachmentPreviews, CopyCodeButton(), errorText(), InviteCard(), answer(), MessageServices, ProtectedBar(), run() (+23 more)

### Community 64 - "FindBar.tsx"
Cohesion: 0.36
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 65 - "0.0.34b"
Cohesion: 0.67
Nodes (3): 0.0.34b, Correzioni, Novità

### Community 66 - "EmailMessage"
Cohesion: 0.19
Nodes (18): Architettura SOLID, MailAccount, OpenedWindow, SidebarProps, Params, UseMailActionsParams, Options, Attachment (+10 more)

### Community 67 - "ComposeModal.tsx"
Cohesion: 0.18
Nodes (15): ComposeFormatBar(), ComposeFormatBarProps, Props, TemplatePicker(), ComposeModalProps, QUICK_EMOJIS, MacSelect(), MacSelectOption (+7 more)

### Community 68 - "MenuDialogs.tsx"
Cohesion: 0.16
Nodes (18): ActivityDialog(), describe(), Check, ConnectionDialog(), MenuDialogs(), MenuDialogsProps, NewslettersDialog(), NewslettersProps (+10 more)

### Community 69 - "linux.rs"
Cohesion: 0.08
Nodes (15): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), refresh(), show_icon() (+7 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.07
Nodes (51): BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize(), sample(), BUILTINS (+43 more)

### Community 71 - "code.rs"
Cohesion: 0.22
Nodes (14): before(), CALLED, candidates(), find(), find_code(), finds_the_code_to_sign_in(), is_word_start(), leaves_other_numbers_alone() (+6 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "parse_message"
Cohesion: 0.15
Nodes (18): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+10 more)

### Community 74 - "pop3.rs"
Cohesion: 0.14
Nodes (9): tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session, sync() (+1 more)

### Community 75 - "0.0.29b"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "addressBooks.ts"
Cohesion: 0.10
Nodes (29): AddressBookPanel(), editable(), labelOf(), mark(), remove(), toggle(), warning(), AccountBook() (+21 more)

### Community 77 - "contents"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 79 - "contacts.rs"
Cohesion: 0.19
Nodes (16): Book, components(), Contact, fetch(), keeps_where_each_card_is(), MAX_LINKED, MAX_RESPONSE, parse() (+8 more)

### Community 81 - "rules.ts"
Cohesion: 0.12
Nodes (26): ConditionsEditor(), Props, RulePreview(), AddressList(), JunkTab(), Props, RulesTab(), add() (+18 more)

### Community 82 - "invite.rs"
Cohesion: 0.32
Nodes (11): date(), event(), ICS, Invite, mail_address(), parse(), reads_and_answers_an_invite(), reply() (+3 more)

### Community 83 - "0.0.10b"
Cohesion: 0.29
Nodes (7): 0.0.10b, Aspetto, Correzioni, Lettura, Menu, Posta, Scrittura

### Community 84 - "0.0.12b"
Cohesion: 0.40
Nodes (5): 0.0.12b, Aspetto, Impostazioni, Lettura, Linux

### Community 85 - "0.0.20b"
Cohesion: 0.40
Nodes (5): 0.0.20b, Area di notifica, Barra laterale, Finestre e allegati, Menu del clic destro

### Community 86 - "crypt.rs"
Cohesion: 0.12
Nodes (3): KEY_ENTRY, MAGIC, Vault

### Community 87 - "compose"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 88 - "ComposeModal"
Cohesion: 0.12
Nodes (14): ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), insertTemplate(), payload(), storeDraft(), laterOptions() (+6 more)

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
Cohesion: 0.29
Nodes (7): scripts, bridge, build, dev, i18n:check, start, tauri

### Community 96 - "react"
Cohesion: 0.13
Nodes (17): AddressBookPanelProps, Draft, ContactDialog(), ContactDialogProps, Field, FIELDS, REQUIRED, split() (+9 more)

### Community 97 - "Delta"
Cohesion: 0.27
Nodes (16): deleting_a_folder_takes_its_children_first(), Delta, Folder, folder_op(), has_gmail_ext(), leaf_name(), list_folders(), nothing() (+8 more)

### Community 98 - "README.md"
Cohesion: 0.08
Nodes (22): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura (+14 more)

### Community 99 - "avatar.rs"
Cohesion: 0.16
Nodes (19): accepts_only_small_images(), chosen_folder(), chosen_photo(), clear_photos(), data_url(), download(), folder(), fresh() (+11 more)

### Community 100 - "Blocklists"
Cohesion: 0.18
Nodes (8): Blocklists, Entries, link_of(), list(), Loaded, failed(), is_shared(), reads_what_the_mail_service_found()

### Community 103 - "vcard_edit.rs"
Cohesion: 0.19
Nodes (15): property(), apply(), CARD, Change, changes_only_what_was_changed(), details(), head(), kind() (+7 more)

### Community 104 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0 (+5 more)

### Community 105 - "Doubt"
Cohesion: 0.13
Nodes (18): Doubt, doubt(), Imitates, Mixed, NotFrom, OtherAddress, OtherPlace, Private (+10 more)

### Community 106 - "@tauri-apps/api"
Cohesion: 0.08
Nodes (38): @tauri-apps/api, UpdateActions(), UpdateCard(), useAutostart(), set(), Choice, useCloseBehavior(), Options (+30 more)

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
Cohesion: 0.19
Nodes (19): RecipientInput(), RecipientInputProps, useRecipientSuggest(), close(), onKeyDown(), pick(), parseAddress(), addressAt() (+11 more)

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "Details"
Cohesion: 0.47
Nodes (6): add(), escape(), vcard(), writes_a_safe_vcard(), Details, contacts_add()

### Community 113 - "useExtendedCommands.ts"
Cohesion: 0.16
Nodes (18): CATEGORY_BOXES, ICONS, Place, same(), useHistory(), CATEGORIES, Category, categoryOf() (+10 more)

### Community 114 - "AccountRef"
Cohesion: 0.39
Nodes (10): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+2 more)

### Community 115 - "install"
Cohesion: 0.29
Nodes (4): Callback, install(), call(), invoke()

### Community 116 - "0.0.32b"
Cohesion: 0.33
Nodes (6): 0.0.32b, Composizione, Messaggi, Modelli e regole, Pacchetti icone, Sicurezza

### Community 117 - "main.tsx"
Cohesion: 0.24
Nodes (7): App(), ThemePreference, useTheme(), Window, active(), initVibrancy(), syncWindowTheme()

### Community 118 - "check-i18n.mjs"
Cohesion: 0.16
Nodes (10): baseline, baselinePath, counts, files, grown, isText(), root, TECHNICAL (+2 more)

### Community 119 - "locale"
Cohesion: 0.41
Nodes (13): inBox(), locale(), t(), daysBetween(), fullDate(), headerDate(), isToday(), listDateTime() (+5 more)

### Community 120 - "utf7.rs"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 121 - "sync.rs"
Cohesion: 0.18
Nodes (34): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+26 more)

### Community 122 - "useAddressBook.ts"
Cohesion: 0.32
Nodes (13): removeAccount(), resetAllData(), useAddressBook(), disable(), download(), enable(), refresh(), run() (+5 more)

### Community 123 - "photoCache.ts"
Cohesion: 0.27
Nodes (11): SenderAvatar(), PhotoBackend, SenderPhotoRules, SenderPhotos, useSenderPhoto(), senderPhoto(), cache, listeners (+3 more)

### Community 124 - "McpTab.tsx"
Cohesion: 0.22
Nodes (11): McpTab(), addServer(), patchServer(), removeServer(), runTest(), updateServers(), McpTabProps, McpServerConfig (+3 more)

### Community 125 - "unsubscribe.rs"
Cohesion: 0.06
Nodes (40): ACTIVE, Catalog, CATALOGS, EN, IT, select(), set_language(), text() (+32 more)

### Community 126 - "looks"
Cohesion: 0.31
Nodes (13): archive(), is_named(), judge(), Known, label_of(), looks(), owned(), place_of() (+5 more)

### Community 127 - "pdf.ts"
Cohesion: 0.28
Nodes (7): pdfjs-dist@^6.5.438, pdfjs-dist, asset(), PDF_MAX_PAGES, PDF_MAX_PREVIEWS, pdfjs(), renderPdf()

### Community 128 - "desktop_extras.rs"
Cohesion: 0.23
Nodes (4): enable_spell_checking(), open_message_window(), speak(), stop_speaking()

### Community 129 - "messageSize.ts"
Cohesion: 0.24
Nodes (9): handleAttachFiles(), triggerSend(), ATTACHMENT_LIMIT, decodedSize(), estimateMessageBytes(), Parts, SizeLimit, sizeProblem() (+1 more)

### Community 131 - "MessageHeader.tsx"
Cohesion: 0.24
Nodes (7): Pacchetto Font (`.zip` o file singolo), Pacchetto Icone (`.zip`), Regole per i Pacchetti Personalizzati (`.zip`), MessageHeader(), Props, HeaderField, headerFields()

### Community 132 - "help.ts"
Cohesion: 0.29
Nodes (7): DocDialogProps, HELP_TOPICS, TOPICS, Block, plain(), Section, sections()

### Community 133 - "useNewsletters.ts"
Cohesion: 0.27
Nodes (5): Actions, useNewsletters(), Newsletter, newsletters(), OUTSIDE

### Community 134 - "useSafePaste"
Cohesion: 0.60
Nodes (5): useSafePaste(), imageIn(), insert(), onDrop(), onPaste()

### Community 135 - "useSenderLearning.ts"
Cohesion: 0.60
Nodes (3): useSenderLearning(), senderContacts(), contact()

### Community 136 - "useSubstitutions.ts"
Cohesion: 0.83
Nodes (3): beforeCaret(), useSubstitutions(), substitute()

### Community 142 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 143 - "0.0.28b"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

## Knowledge Gaps
- **27 isolated node(s):** `TAG`, `mail-linux`, `CardDav`, `Gravatar`, `Domains` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 706 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `ExtendedDialogs.tsx` to `package.json`, `useMenuBar.ts`, `AttachmentArea.tsx`, `react`, `backendAvailable`, `mailBackend.ts`, `useDesktop.ts`, `App.tsx`, `useExtendedCommands`, `HtmlBody.tsx`, `SignaturesTab.tsx`, `useBlocklists.ts`, `src/types.ts`, `i18n/index.ts`, `useMailSync.ts`, `SettingsModal.tsx`, `ThreadMessage.tsx`, `FindBar.tsx`, `EmailMessage`, `ComposeModal.tsx`, `MenuDialogs.tsx`, `FontSetting.tsx`, `addressBooks.ts`, `rules.ts`, `react`, `dependencies`, `@tauri-apps/api`, `recipientSuggestions.ts`, `useExtendedCommands.ts`, `main.tsx`, `useAddressBook.ts`, `photoCache.ts`, `McpTab.tsx`, `MessageHeader.tsx`, `help.ts`, `useNewsletters.ts`, `useSenderLearning.ts`, `useSubstitutions.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `TAG`, `mail-linux`, `CardDav` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.09982174688057041 - nodes in this community are weakly interconnected._
- **Why does `text()` connect `unsubscribe.rs` to `linux.rs`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `menu()` connect `linux.rs` to `unsubscribe.rs`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._