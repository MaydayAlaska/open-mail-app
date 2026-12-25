# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 295 files · ~201,044 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2836 nodes · 7756 edges · 149 communities (131 shown, 18 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 177 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `532af80c`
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
- pathbuf
- mcp.rs
- mail-linux
- sfIcons.ts
- i18n/index.ts
- fake_imap.py
- steps
- prova
- build-tauri
- .parse
- updater.rs
- contents
- imap.sh
- photo.rs
- MailApp
- blocklist.rs
- MessageExtras.tsx
- react
- release-cleanup.yml
- mailBackend.ts
- smtp_limit.rs
- i18n.rs
- EmailMessage
- pgp.rs
- smtp_limit.rs
- Delta
- demoMail.ts
- desktop.rs
- bridge.rs
- carddav.rs
- extras.rs
- HtmlBody.tsx
- SignaturesTab.tsx
- lib.rs
- html.rs
- @tauri-apps/api
- src/types.ts
- storage.ts
- tauri.macos.conf.json
- save_as.rs
- MailState
- useSenderLearning.ts
- it/index.ts
- ComposeModal.tsx
- useSenderPhoto.ts
- ThreadMessage.tsx
- Endpoint
- 0.0.34b
- locale
- Params
- useNewsletters.ts
- linux.rs
- FontSetting.tsx
- code.rs
- message.json
- parse_message
- pop3.rs
- 0.0.29b
- MailSettings
- contents
- jobs
- contacts.rs
- install.sh
- EmailMessage
- invite.rs
- 0.0.10b
- 0.0.12b
- 0.0.20b
- crypt.rs
- compose
- i18n/types.ts
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- scripts
- AddressBookPanel.tsx
- Regole per le IA che lavorano su Open Mail App
- README.md
- avatar.rs
- Blocklists
- vite.config.ts
- vcard_edit.rs
- dependencies
- Doubt
- useUpdater.ts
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
- MessageWindow.tsx
- check-i18n.mjs
- MessageList.tsx
- utf7.rs
- sync.rs
- pdf.ts
- en/index.ts
- inspect_link
- unsubscribe.rs
- looks
- backendAvailable
- help.md
- useBlocklists.ts
- events
- en/app.ts
- SettingsModal.tsx
- 0.0.34b
- useSafePaste
- en/compose.ts
- en/dates.ts
- XOauth2
- en/reader.ts
- main.tsx
- useDesktop.ts
- message_ops.rs
- 0.0.11b
- 0.0.28b
- ACTIVE
- threadKeys
- replyRecipients.ts
- spam.ts
- Call

## God Nodes (most connected - your core abstractions)
1. `t()` - 261 edges
2. `MailApp()` - 141 edges
3. `react` - 122 edges
4. `EmailMessage` - 86 edges
5. `Store` - 85 edges
6. `backendAvailable()` - 73 edges
7. `call()` - 69 edges
8. `MailSettings` - 64 edges
9. `AppIcon()` - 60 edges
10. `MailAccount` - 49 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Pacchetto Icone (`.zip`)` --references--> `headerFields()`  [INFERRED]
  README.md → src/utils/headerFields.ts
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Traduzioni` --references--> `locale()`  [INFERRED]
  AGENTS.md → src/i18n/index.ts
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx

## Import Cycles
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/carddav.rs -> src-tauri/src/contacts.rs -> src-tauri/src/carddav.rs`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`

## Communities (149 total, 18 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.16
Nodes (16): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, vite@^6.0.1, @vitejs/plugin-react@^4.3.4 (+8 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "sender_check.rs"
Cohesion: 0.11
Nodes (29): archive(), check_sender(), CLAIMS, COMPANIES, COUNTERS, doubt(), EVERYWHERE, explain() (+21 more)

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
Nodes (58): locateMessage(), HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps (+50 more)

### Community 7 - "Store"
Cohesion: 0.07
Nodes (12): Item, an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job(), Location (+4 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.05
Nodes (19): angled(), ATTACHMENT_LIMIT, attachment_part(), build_message(), builds_outgoing_message_and_rejects_bad_input(), classifies_folders_by_name(), classify_mailbox(), compose() (+11 more)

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

### Community 20 - "i18n/index.ts"
Cohesion: 0.08
Nodes (37): Architettura SOLID, AppIcon(), AppIconProps, CustomIcons, AttachmentArea(), entries(), canPreview(), copyPicture() (+29 more)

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
Cohesion: 0.15
Nodes (16): blocklist_set_key(), check_signed(), contacts_enable(), a_password_only_goes_to_its_servers(), entry(), find_password(), forget_password(), internal_keyring_entries_are_never_sent() (+8 more)

### Community 26 - "updater.rs"
Cohesion: 0.07
Nodes (48): appimage_entries_are_removed(), command(), open(), outside(), an_older_version_is_refused(), another_appimage_is_left_alone(), appimage_is_replaced_in_place(), Asset (+40 more)

### Community 27 - "contents"
Cohesion: 0.22
Nodes (9): permissions, permissions, publish, attestations, contents, id-token, needs, permissions (+1 more)

### Community 29 - "photo.rs"
Cohesion: 0.10
Nodes (15): converted(), data_url(), download(), links_stay_on_the_internet(), makes_a_square_jpeg_over_white(), MAX_INPUT, MAX_SIDE, photo_from_file() (+7 more)

### Community 30 - "MailApp"
Cohesion: 0.04
Nodes (92): App(), errorText(), handleWindowControl(), MailApp(), announce(), composeFrom(), confirmEmpty(), deleteFolder() (+84 more)

### Community 31 - "blocklist.rs"
Cohesion: 0.09
Nodes (22): blocklist_status(), blocklist_sync(), download(), entry(), fetch(), file_of(), FLOOR, Format (+14 more)

### Community 32 - "MessageExtras.tsx"
Cohesion: 0.33
Nodes (9): errorText(), InviteCard(), answer(), ProtectedBar(), run(), OpenedMessage, describeSignature(), inviteDate() (+1 more)

### Community 33 - "react"
Cohesion: 0.07
Nodes (42): react, ActivityDialog(), describe(), AccountAssistant(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS (+34 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.08
Nodes (57): RFC-5322, handleSend(), handleCancelOauth(), handleReopenOauth(), submit(), sameMessage(), useMailActions(), UseMailActionsParams (+49 more)

### Community 36 - "smtp_limit.rs"
Cohesion: 0.12
Nodes (26): host_key(), tls_connector(), bad_replies_are_refused(), CACHE, cache_key(), cached(), conversation_with_a_server(), DEFAULT_LIMIT (+18 more)

### Community 37 - "i18n.rs"
Cohesion: 0.06
Nodes (38): check_spelling_in(), enable_spell_checking(), open_message_window(), refresh_spell_checking(), speak(), stop_speaking(), a_language_is_found_from_its_system_code(), active() (+30 more)

### Community 38 - "EmailMessage"
Cohesion: 0.22
Nodes (12): Props, MessageListProps, SearchBarProps, SelectionClickEvent, useMessageSelection(), UseMessageSelectionParams, EmailMessage, MessageMenuHandlers (+4 more)

### Community 39 - "pgp.rs"
Cohesion: 0.13
Nodes (19): pgp_round_trip(), armored(), choose_key(), decrypt(), encrypted_block(), find(), gpg(), intact() (+11 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.13
Nodes (25): oauth_cancel(), oauth_login(), oauth_reopen(), access_token(), allowed(), callback(), cancel(), cancel_active_session() (+17 more)

### Community 43 - "Delta"
Cohesion: 0.23
Nodes (19): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), rewrite() (+11 more)

### Community 44 - "demoMail.ts"
Cohesion: 0.08
Nodes (36): startDemo(), DocDialogProps, DEMO_ACCOUNTS, demoMessages(), demoSignatures(), MESSAGES, Sample, DEMO_BLOCKED_SENDERS (+28 more)

### Community 45 - "desktop.rs"
Cohesion: 0.16
Nodes (18): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+10 more)

### Community 46 - "bridge.rs"
Cohesion: 0.10
Nodes (22): Answer, BLOCKED, Bridge, EVENTS, failure(), from_page(), Head, headers() (+14 more)

### Community 47 - "carddav.rs"
Cohesion: 0.11
Nodes (31): add(), book_href(), candidates(), card_url(), client(), consent(), credentials_stay_in_the_domain(), delete() (+23 more)

### Community 48 - "extras.rs"
Cohesion: 0.32
Nodes (10): Check, check(), mail_diagnose(), open_protected(), Opened, pgp_open(), RemoteAttachment, RemoteMessage (+2 more)

### Community 49 - "HtmlBody.tsx"
Cohesion: 0.17
Nodes (16): CopyCodeButton(), darken(), flip(), HtmlBody(), wire(), light(), page(), parse() (+8 more)

### Community 50 - "SignaturesTab.tsx"
Cohesion: 0.12
Nodes (26): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+18 more)

### Community 51 - "lib.rs"
Cohesion: 0.12
Nodes (19): invite_reply(), deliver(), dispatch_outbox(), emit(), keeps_sent_copy(), mail_outbox_cancel(), mail_outbox_retry(), mail_queue() (+11 more)

### Community 52 - "html.rs"
Cohesion: 0.13
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 53 - "@tauri-apps/api"
Cohesion: 0.19
Nodes (15): @tauri-apps/api, useAutostart(), set(), Choice, useCloseBehavior(), fills(), inTauri(), useMaximized() (+7 more)

### Community 54 - "src/types.ts"
Cohesion: 0.15
Nodes (18): RFC-8058, Props, MenuDialog, BoxOption, PrefTab, SidebarProps, LUCIDE_MAP, SidebarIconProps (+10 more)

### Community 55 - "storage.ts"
Cohesion: 0.21
Nodes (15): DEFAULT_SETTINGS, hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile(), emptyProfile() (+7 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "save_as.rs"
Cohesion: 0.23
Nodes (11): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), attachment_parts(), can_open(), hand_over(), is_invisible(), mail_attachment() (+3 more)

### Community 58 - "MailState"
Cohesion: 0.18
Nodes (10): Content, mail_content(), mail_forget_password(), mail_load(), mail_outbox(), mail_preview(), mail_store_warning(), MailState (+2 more)

### Community 59 - "useSenderLearning.ts"
Cohesion: 0.43
Nodes (5): useSenderLearning(), learnSenders(), SenderContact, senderContacts(), contact()

### Community 60 - "it/index.ts"
Cohesion: 0.25
Nodes (5): mail, menu, language, mail, menu

### Community 61 - "ComposeModal.tsx"
Cohesion: 0.07
Nodes (34): RecipientInput(), Props, TemplatePicker(), ComposeModal(), bodyHtml(), bodyText(), handleAttachFiles(), handleToolbarMouseDown() (+26 more)

### Community 62 - "useSenderPhoto.ts"
Cohesion: 0.18
Nodes (13): PhotoBackend, readFile(), useContactPhoto(), load(), SenderPhotoRules, SenderPhotos, useSenderPhoto(), photoFromFile() (+5 more)

### Community 63 - "ThreadMessage.tsx"
Cohesion: 0.19
Nodes (16): AttachmentPreviews, MessageServices, MessageViewerProps, Props, SenderWarning(), Props, useLoginCode(), FollowLink (+8 more)

### Community 64 - "Endpoint"
Cohesion: 0.25
Nodes (9): Endpoint, imap_login(), live_smtp_roundtrip(), redirect(), resent(), smtp_transport(), test_imap(), test_smtp() (+1 more)

### Community 65 - "0.0.34b"
Cohesion: 0.67
Nodes (3): 0.0.34b, Correzioni, Novità

### Community 66 - "locale"
Cohesion: 0.23
Nodes (9): plain(), KeyField(), SecurityTab(), when(), locale(), COMPARE, SortKey, text() (+1 more)

### Community 67 - "Params"
Cohesion: 0.22
Nodes (5): Params, Place, same(), useHistory(), useTabs()

### Community 68 - "useNewsletters.ts"
Cohesion: 0.24
Nodes (6): NewslettersProps, Actions, useNewsletters(), Newsletter, newsletters(), OUTSIDE

### Community 69 - "linux.rs"
Cohesion: 0.08
Nodes (15): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), refresh(), show_icon() (+7 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.08
Nodes (50): builtinChoices(), FontPackageSample(), FontSetting(), upload(), fontSize(), sample(), builtinIconSets(), IconSetSetting() (+42 more)

### Community 71 - "code.rs"
Cohesion: 0.22
Nodes (14): before(), CALLED, candidates(), find(), find_code(), finds_the_code_to_sign_in(), is_word_start(), leaves_other_numbers_alone() (+6 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "parse_message"
Cohesion: 0.13
Nodes (20): addr_list(), attachment_kind(), build_stored_copy(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size() (+12 more)

### Community 74 - "pop3.rs"
Cohesion: 0.15
Nodes (11): inbox(), live_pop(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session (+3 more)

### Community 75 - "0.0.29b"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "MailSettings"
Cohesion: 0.07
Nodes (47): removeAccount(), resetAllData(), handleCreate(), isArubaFreeAddress(), AddressBookPanelProps, Draft, ContactDialogProps, useAddressBook() (+39 more)

### Community 77 - "contents"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 79 - "contacts.rs"
Cohesion: 0.19
Nodes (16): Book, components(), Contact, fetch(), keeps_where_each_card_is(), MAX_LINKED, MAX_RESPONSE, parse() (+8 more)

### Community 81 - "EmailMessage"
Cohesion: 0.16
Nodes (21): SearchToken, Props, RulePreview(), Actions, useApplyRule(), inSmart(), useMailFilter(), UseMailFilterParams (+13 more)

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

### Community 86 - "crypt.rs"
Cohesion: 0.12
Nodes (3): KEY_ENTRY, MAGIC, Vault

### Community 87 - "compose"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 88 - "i18n/types.ts"
Cohesion: 0.24
Nodes (7): settings, it, settings, DemoTexts, Dictionary, LanguageDefinition, Message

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

### Community 96 - "AddressBookPanel.tsx"
Cohesion: 0.13
Nodes (20): AddressBookPanel(), editable(), labelOf(), mark(), remove(), toggle(), warning(), ContactDialog() (+12 more)

### Community 97 - "Regole per le IA che lavorano su Open Mail App"
Cohesion: 0.22
Nodes (8): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura

### Community 98 - "README.md"
Cohesion: 0.12
Nodes (16): Avvio in sviluppo, Build produzione, Composizione e impostazioni, Funzionalità principali, Installazione dal tar.gz, Limiti noti, Pacchetto Font (`.zip` o file singolo), Pacchetto Icone (`.zip`) (+8 more)

### Community 99 - "avatar.rs"
Cohesion: 0.16
Nodes (20): accepts_only_small_images(), chosen_folder(), chosen_photo(), clear_photos(), data_url(), download(), folder(), fresh() (+12 more)

### Community 100 - "Blocklists"
Cohesion: 0.20
Nodes (7): Blocklists, Entries, link_of(), list(), Loaded, failed(), reads_what_the_mail_service_found()

### Community 103 - "vcard_edit.rs"
Cohesion: 0.15
Nodes (13): an_attached_message_travels_unencoded(), CARD, changes_only_what_was_changed(), details(), head(), kind(), Picture, Keep (+5 more)

### Community 104 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, jszip@^3.10.2, lucide-react@^1.91.0, react@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0, jszip, lucide-react (+1 more)

### Community 105 - "Doubt"
Cohesion: 0.20
Nodes (10): Doubt, Imitates, Mixed, NotFrom, OtherAddress, OtherPlace, Private, SaysOther (+2 more)

### Community 106 - "useUpdater.ts"
Cohesion: 0.10
Nodes (25): handleOpenUrl(), link(), UpdatesTabProps, APP_VERSION, UpdateActions(), UpdateCard(), beforeCaret(), useSubstitutions() (+17 more)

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
Cohesion: 0.23
Nodes (16): RecipientInputProps, useRecipientSuggest(), close(), onKeyDown(), pick(), parseAddress(), addressAt(), addressesIn() (+8 more)

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "Details"
Cohesion: 0.29
Nodes (6): book_password(), contacts_add(), contacts_delete(), contacts_fetch(), contacts_update(), decode()

### Community 113 - "useExtendedCommands.ts"
Cohesion: 0.11
Nodes (26): Props, FindCommand, Attachment, attachmentType(), formatBytes(), fromFile(), fromRemote(), readBase64() (+18 more)

### Community 114 - "AccountRef"
Cohesion: 0.37
Nodes (9): AccountRef, add_message(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync(), mail_transfer() (+1 more)

### Community 115 - "install"
Cohesion: 0.29
Nodes (4): Callback, install(), call(), invoke()

### Community 116 - "0.0.32b"
Cohesion: 0.33
Nodes (6): 0.0.32b, Composizione, Messaggi, Modelli e regole, Pacchetti icone, Sicurezza

### Community 117 - "MessageWindow.tsx"
Cohesion: 0.15
Nodes (19): MessageWindow(), Prompt, PromptDialog(), useLanguage(), useSafeLinks(), ThemePreference, useTheme(), useUnsubscribe() (+11 more)

### Community 118 - "check-i18n.mjs"
Cohesion: 0.13
Nodes (14): baseline, baselinePath, counts, files, frozen, frozenIn(), grown, isText() (+6 more)

### Community 119 - "MessageList.tsx"
Cohesion: 0.11
Nodes (33): DocDialog(), categoryHelp(), ExtendedDialog, ExtendedDialogs(), typing(), MessageHeader(), ListDetails, MessageList() (+25 more)

### Community 120 - "utf7.rs"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 121 - "sync.rs"
Cohesion: 0.14
Nodes (47): ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds, delete() (+39 more)

### Community 122 - "pdf.ts"
Cohesion: 0.28
Nodes (7): pdfjs-dist@^6.5.438, pdfjs-dist, asset(), PDF_MAX_PAGES, PDF_MAX_PREVIEWS, pdfjs(), renderPdf()

### Community 123 - "en/index.ts"
Cohesion: 0.32
Nodes (4): account, dictionary, language, account

### Community 124 - "inspect_link"
Cohesion: 0.32
Nodes (8): a_link_that_names_another_place_is_seen(), clean(), host(), inspect_link(), lies(), LinkReport, links_lose_what_follows_people(), target()

### Community 125 - "unsubscribe.rs"
Cohesion: 0.07
Nodes (31): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write(), ARG (+23 more)

### Community 126 - "looks"
Cohesion: 0.22
Nodes (14): Contact, is_mixed(), is_named(), is_shared(), label_of(), learn_senders(), looks(), owned() (+6 more)

### Community 127 - "backendAvailable"
Cohesion: 0.13
Nodes (21): emit(), errorText(), useExtendedCommands(), find(), newSmartFolder(), openInWindow(), priority(), readAloud() (+13 more)

### Community 128 - "help.md"
Cohesion: 0.29
Nodes (6): Custom package rules (`.zip`), Font pack (`.zip` or single file), Icon pack (`.zip`), Known limits, Linux requirements, Main features

### Community 129 - "useBlocklists.ts"
Cohesion: 0.29
Nodes (6): Blocklists, useBlocklists(), blocklistSetKey(), BlocklistStatus, blocklistStatus(), blocklistSync()

### Community 132 - "SettingsModal.tsx"
Cohesion: 0.06
Nodes (60): Traduzioni, ComposeFormatBar(), ComposeFormatBarProps, SpellLanguageMenu(), SpellLanguageMenuProps, ConditionsEditor(), MacSelect(), MacSelectOption (+52 more)

### Community 133 - "0.0.34b"
Cohesion: 0.50
Nodes (3): 0.0.34b, Fixes, New

### Community 134 - "useSafePaste"
Cohesion: 0.60
Nodes (5): useSafePaste(), imageIn(), insert(), onDrop(), onPaste()

### Community 139 - "main.tsx"
Cohesion: 0.25
Nodes (6): @fontsource-variable/inter@^5.0.0, react-dom@^18.3.1, @fontsource-variable/inter, react-dom, OpenedWindow, Window

### Community 140 - "useDesktop.ts"
Cohesion: 0.36
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 141 - "message_ops.rs"
Cohesion: 0.48
Nodes (3): mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 142 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 143 - "0.0.28b"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

### Community 144 - "ACTIVE"
Cohesion: 0.40
Nodes (3): ACTIVE, ActiveSession, CACHE

### Community 145 - "threadKeys"
Cohesion: 0.50
Nodes (3): threadKeys(), node(), own()

### Community 146 - "replyRecipients.ts"
Cohesion: 0.67
Nodes (3): address(), replyAllRecipients(), take()

### Community 147 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

## Knowledge Gaps
- **27 isolated node(s):** `mail-linux`, `RFC-5322`, `TAG`, `Keep`, `Remove` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 724 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `t()` connect `MessageList.tsx` to `useMenuCommands.ts`, `i18n/index.ts`, `MailApp`, `MessageExtras.tsx`, `react`, `mailBackend.ts`, `EmailMessage`, `demoMail.ts`, `HtmlBody.tsx`, `SignaturesTab.tsx`, `@tauri-apps/api`, `src/types.ts`, `ComposeModal.tsx`, `useSenderPhoto.ts`, `ThreadMessage.tsx`, `locale`, `useNewsletters.ts`, `FontSetting.tsx`, `MailSettings`, `EmailMessage`, `AddressBookPanel.tsx`, `useUpdater.ts`, `useExtendedCommands.ts`, `MessageWindow.tsx`, `backendAvailable`, `useBlocklists.ts`, `SettingsModal.tsx`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **What connects `mail-linux`, `RFC-5322`, `TAG` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.11174242424242424 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `useMenuCommands.ts`, `i18n/index.ts`, `MailApp`, `MessageExtras.tsx`, `mailBackend.ts`, `EmailMessage`, `demoMail.ts`, `HtmlBody.tsx`, `SignaturesTab.tsx`, `@tauri-apps/api`, `src/types.ts`, `storage.ts`, `useSenderLearning.ts`, `ComposeModal.tsx`, `useSenderPhoto.ts`, `ThreadMessage.tsx`, `locale`, `Params`, `useNewsletters.ts`, `FontSetting.tsx`, `MailSettings`, `EmailMessage`, `AddressBookPanel.tsx`, `dependencies`, `useUpdater.ts`, `recipientSuggestions.ts`, `useExtendedCommands.ts`, `MessageWindow.tsx`, `MessageList.tsx`, `backendAvailable`, `useBlocklists.ts`, `SettingsModal.tsx`, `main.tsx`, `useDesktop.ts`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `useMenuCommands.ts`, `i18n/index.ts`, `react`, `mailBackend.ts`, `EmailMessage`, `demoMail.ts`, `HtmlBody.tsx`, `@tauri-apps/api`, `storage.ts`, `useSenderLearning.ts`, `ComposeModal.tsx`, `useNewsletters.ts`, `FontSetting.tsx`, `MailSettings`, `EmailMessage`, `AddressBookPanel.tsx`, `useUpdater.ts`, `MessageWindow.tsx`, `MessageList.tsx`, `backendAvailable`, `useBlocklists.ts`, `SettingsModal.tsx`, `useDesktop.ts`, `threadKeys`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._