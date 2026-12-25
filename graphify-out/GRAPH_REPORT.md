# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 302 files · ~201,887 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2842 nodes · 7788 edges · 149 communities (127 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 175 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2eeabd18`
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
- useAddressBook.ts
- mcp.rs
- mail-linux
- sfIcons.ts
- AppIcon
- fake_imap.py
- steps
- prova
- build-tauri
- Vault
- updater.rs
- contents
- imap.sh
- photo.rs
- MailApp
- blocklist.rs
- MessageExtras.tsx
- AddAccountModal.tsx
- release-cleanup.yml
- mailBackend.ts
- smtp_limit.rs
- i18n.rs
- useMessageSelection.ts
- pgp.rs
- smtp_limit.rs
- Delta
- i18n/index.ts
- desktop.rs
- bridge.rs
- carddav.rs
- extras.rs
- HtmlBody.tsx
- SignaturesTab.tsx
- lib.rs
- html.rs
- @tauri-apps/api
- EmailMessage
- demoMail.ts
- tauri.macos.conf.json
- save_as.rs
- ThreadMessage.tsx
- attachments.ts
- en/mail.ts
- ComposeModal
- useSenderPhoto.ts
- useSenderTrust.ts
- errorText
- 0.0.34b
- locale
- mailboxes
- quoting.ts
- linux.rs
- FontSetting.tsx
- code.rs
- message.json
- ComposeModal.tsx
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
- en/index.ts
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- scripts
- ContactDialog.tsx
- Regole per le IA che lavorano su Open Mail App
- README.md
- avatar.rs
- Blocklists
- vite.config.ts
- vcard_edit.rs
- dependencies
- Doubt
- react
- SignaturesTab
- 0.0.26b
- 0.0.21b
- recipientSuggestions.ts
- spam.ts
- Details
- useExtendedCommands.ts
- useMailSync.ts
- install
- 0.0.32b
- MessageWindow.tsx
- check-i18n.mjs
- MessageList.tsx
- utf7.rs
- sync.rs
- AttachmentArea.tsx
- it/index.ts
- words.rs
- unsubscribe.rs
- SignaturesTab
- renderMarkdownToHtml
- help.md
- useBlocklists.ts
- events
- en/app.ts
- SettingsModal.tsx
- 0.0.34b
- useBodyImage.ts
- en/compose.ts
- en/dates.ts
- senderTrust
- en/reader.ts
- useLoginCode.ts
- useDesktop.ts
- parseMailto
- 0.0.11b
- 0.0.28b
- menu_strip
- threadKeys
- replyRecipients.ts
- spam.ts
- Call

## God Nodes (most connected - your core abstractions)
1. `t()` - 261 edges
2. `MailApp()` - 142 edges
3. `react` - 122 edges
4. `EmailMessage` - 86 edges
5. `Store` - 85 edges
6. `backendAvailable()` - 73 edges
7. `call()` - 69 edges
8. `MailSettings` - 64 edges
9. `AppIcon()` - 60 edges
10. `MailAccount` - 49 edges

## Surprising Connections (you probably didn't know these)
- `Pacchetto Icone (`.zip`)` --references--> `headerFields()`  [INFERRED]
  README.md → src/utils/headerFields.ts
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Traduzioni` --references--> `providers()`  [INFERRED]
  AGENTS.md → src/data/providers.ts
- `Traduzioni` --references--> `locale()`  [INFERRED]
  AGENTS.md → src/i18n/index.ts
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts

## Import Cycles
- 2-file cycle: `src-tauri/src/carddav.rs -> src-tauri/src/contacts.rs -> src-tauri/src/carddav.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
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

## Communities (149 total, 22 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.18
Nodes (14): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, @vitejs/plugin-react@^4.3.4, name (+6 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "sender_check.rs"
Cohesion: 0.10
Nodes (41): a_link_that_names_another_place_is_seen(), archive(), check_sender(), clean(), COMPANIES, Contact, COUNTERS, EVERYWHERE (+33 more)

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
Cohesion: 0.07
Nodes (44): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode (+36 more)

### Community 7 - "Store"
Cohesion: 0.07
Nodes (15): Item, links(), an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job() (+7 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.03
Nodes (58): Content, mail_store_password(), a_password_only_goes_to_its_servers(), addr_list(), angled(), attachment_kind(), ATTACHMENT_LIMIT, attachment_part() (+50 more)

### Community 11 - "CHANGELOG.md"
Cohesion: 0.09
Nodes (22): 0.0.13b, 0.0.17b, 0.0.19b, 0.0.22b, 0.0.23b, 0.0.25b, 0.0.27b, 0.0.30b (+14 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 14 - "useAddressBook.ts"
Cohesion: 0.24
Nodes (17): removeAccount(), resetAllData(), handleCreate(), isArubaFreeAddress(), useAddressBook(), disable(), download(), enable() (+9 more)

### Community 15 - "mcp.rs"
Cohesion: 0.09
Nodes (34): ask(), Url, allowed(), is_plain_http(), only_plain_http_asks_for_confirmation(), only_web_addresses_are_allowed(), open_link(), a_server_error_is_not_a_success() (+26 more)

### Community 20 - "AppIcon"
Cohesion: 0.08
Nodes (32): lucide-react, AppIcon(), AppIconProps, AppIconsProvider, CustomIcons, categoryBoxes(), ICONS, ComposeFormatBar() (+24 more)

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
Cohesion: 0.13
Nodes (23): handleWindowControl(), MailApp(), composeFrom(), deleteRow(), deleteRows(), flushHeldUnread(), handleListKeyDown(), members() (+15 more)

### Community 31 - "blocklist.rs"
Cohesion: 0.10
Nodes (19): blocklist_set_key(), download(), entry(), fetch(), file_of(), FLOOR, Format, Csv (+11 more)

### Community 32 - "MessageExtras.tsx"
Cohesion: 0.33
Nodes (9): errorText(), InviteCard(), answer(), ProtectedBar(), run(), OpenedMessage, describeSignature(), inviteDate() (+1 more)

### Community 33 - "AddAccountModal.tsx"
Cohesion: 0.10
Nodes (25): AccountAssistant(), handleCancelOauth(), handleOpenUrl(), handleReopenOauth(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS (+17 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.08
Nodes (61): RFC-5322, handleSend(), NO_ICONS, sameMessage(), useMailActions(), useOutbox(), useSizeLimit(), useUiStyle() (+53 more)

### Community 36 - "smtp_limit.rs"
Cohesion: 0.12
Nodes (25): host_key(), bad_replies_are_refused(), CACHE, cache_key(), cached(), conversation_with_a_server(), DEFAULT_LIMIT, ehlo() (+17 more)

### Community 37 - "i18n.rs"
Cohesion: 0.05
Nodes (41): embed(), embed_demo(), main(), check_spelling_in(), enable_spell_checking(), open_message_window(), refresh_spell_checking(), speak() (+33 more)

### Community 38 - "useMessageSelection.ts"
Cohesion: 0.29
Nodes (8): SelectionClickEvent, useMessageSelection(), UseMessageSelectionParams, buildMultiMessageContextMenu(), computeRangeSelection(), normalizeSelection(), resolveActionTargets(), shouldMarkRead()

### Community 39 - "pgp.rs"
Cohesion: 0.11
Nodes (22): check_signed(), pgp_round_trip(), signed_boundary(), signed_extra_parts(), armored(), choose_key(), decrypt(), encrypted_block() (+14 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.11
Nodes (27): oauth_cancel(), oauth_login(), oauth_reopen(), access_token(), ACTIVE, ActiveSession, allowed(), CACHE (+19 more)

### Community 43 - "Delta"
Cohesion: 0.16
Nodes (23): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+15 more)

### Community 44 - "i18n/index.ts"
Cohesion: 0.10
Nodes (30): SpellLanguageMenu(), SpellLanguageMenuProps, DocDialogProps, ComposeTab(), helpTopics(), releaseNotes(), useLanguage(), PREVIEW (+22 more)

### Community 45 - "desktop.rs"
Cohesion: 0.15
Nodes (19): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+11 more)

### Community 46 - "bridge.rs"
Cohesion: 0.10
Nodes (22): Answer, BLOCKED, Bridge, EVENTS, failure(), from_page(), Head, headers() (+14 more)

### Community 47 - "carddav.rs"
Cohesion: 0.11
Nodes (29): book_href(), candidates(), card_url(), client(), consent(), credentials_stay_in_the_domain(), delete(), discover() (+21 more)

### Community 48 - "extras.rs"
Cohesion: 0.26
Nodes (7): Check, check(), invite_reply(), open_protected(), Opened, pgp_open(), SendResult

### Community 49 - "HtmlBody.tsx"
Cohesion: 0.19
Nodes (15): darken(), flip(), HtmlBody(), wire(), light(), page(), parse(), policy() (+7 more)

### Community 50 - "SignaturesTab.tsx"
Cohesion: 0.16
Nodes (18): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+10 more)

### Community 51 - "lib.rs"
Cohesion: 0.12
Nodes (35): AccountRef, add_message(), attachment_parts(), deliver(), dispatch_outbox(), emit(), keeps_sent_copy(), mail_attachment() (+27 more)

### Community 52 - "html.rs"
Cohesion: 0.12
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 53 - "@tauri-apps/api"
Cohesion: 0.05
Nodes (57): @tauri-apps/api, DEFAULT_SETTINGS, useAutostart(), set(), Choice, useCloseBehavior(), fills(), inTauri() (+49 more)

### Community 54 - "EmailMessage"
Cohesion: 0.08
Nodes (37): RFC-8058, Props, FavoritesBar(), MenuDialog, NewslettersProps, BoxOption, SearchBarProps, PrefTab (+29 more)

### Community 55 - "demoMail.ts"
Cohesion: 0.22
Nodes (15): startDemo(), DEMO_ACCOUNTS, demoMessages(), demoSignatures(), MESSAGES, Sample, DEMO_BLOCKED_SENDERS, demoSuspiciousMessages() (+7 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "save_as.rs"
Cohesion: 0.28
Nodes (8): demo_attachment(), attachment_names_stay_inside_the_folder(), can_open(), hand_over(), is_invisible(), safe_name(), choose_and_write(), mail_attachment_save_as()

### Community 58 - "ThreadMessage.tsx"
Cohesion: 0.24
Nodes (12): AttachmentPreviews, ContentSchemeButton(), Props, CopyCodeButton(), MessageServices, MessageViewerProps, SearchToken, Props (+4 more)

### Community 59 - "attachments.ts"
Cohesion: 0.21
Nodes (15): handleAttachFiles(), ATTACHMENT_LIMIT, attachmentType(), decodedSize(), formatBytes(), fromFile(), fromRemote(), readBase64() (+7 more)

### Community 61 - "ComposeModal"
Cohesion: 0.13
Nodes (11): ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), insertTemplate(), payload(), storeDraft(), triggerSend() (+3 more)

### Community 62 - "useSenderPhoto.ts"
Cohesion: 0.36
Nodes (8): SenderAvatar(), PhotoBackend, SenderPhotoRules, SenderPhotos, useSenderPhoto(), onPhotosChanged(), photoOf(), photoRevision()

### Community 63 - "useSenderTrust.ts"
Cohesion: 0.27
Nodes (7): Props, SenderWarning(), useSenderCheck(), SenderTrust, SenderTrustValue, checkSender(), SenderWarningInfo

### Community 64 - "errorText"
Cohesion: 0.20
Nodes (16): errorText(), dropDraft(), editDraft(), handleAttachment(), handleForward(), handleForwardAsAttachment(), handleLink(), handleSaveDraft() (+8 more)

### Community 65 - "0.0.34b"
Cohesion: 0.67
Nodes (3): 0.0.34b, Correzioni, Novità

### Community 66 - "locale"
Cohesion: 0.13
Nodes (17): removeAfterOptions(), plain(), AccountsTab(), runDiagnosis(), AccountsTabProps, describeStatus(), KeyField(), SecurityTab() (+9 more)

### Community 67 - "mailboxes"
Cohesion: 0.17
Nodes (14): confirmEmpty(), deleteFolder(), exportBox(), locateMessage(), newFolder(), openMailboxContextMenu(), inBox(), renameFolder() (+6 more)

### Community 68 - "quoting.ts"
Cohesion: 0.26
Nodes (13): forward(), handleReply(), quoteHeaders(), findLines(), useQuoteLanguage(), translate(), forwardBody(), forwardSubject() (+5 more)

### Community 69 - "linux.rs"
Cohesion: 0.08
Nodes (15): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), refresh(), show_icon() (+7 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.07
Nodes (51): builtinChoices(), FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize(), sample(), builtinIconSets() (+43 more)

### Community 71 - "code.rs"
Cohesion: 0.30
Nodes (11): before(), candidates(), find(), find_code(), finds_the_code_to_sign_in(), is_word_start(), leaves_other_numbers_alone(), looks_like() (+3 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "ComposeModal.tsx"
Cohesion: 0.28
Nodes (10): ComposeModalProps, QUICK_EMOJIS, MailSignature, beforeCaret(), useSubstitutions(), Quote, REPLACEMENTS, substitute() (+2 more)

### Community 74 - "pop3.rs"
Cohesion: 0.12
Nodes (16): mail_diagnose(), mail_test_connection(), Endpoint, imap_login(), test_imap(), tls_connector(), inbox(), MAX_MESSAGE (+8 more)

### Community 75 - "0.0.29b"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "MailSettings"
Cohesion: 0.10
Nodes (31): AddressBookPanel(), editable(), labelOf(), mark(), remove(), toggle(), warning(), AddressBookPanelProps (+23 more)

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
Cohesion: 0.13
Nodes (25): ConditionsEditor(), Props, RulePreview(), AddressList(), JunkTab(), Props, RulesTab(), add() (+17 more)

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

### Community 87 - "compose"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 88 - "en/index.ts"
Cohesion: 0.19
Nodes (10): account, dictionary, language, menu, it, menu, DemoTexts, Dictionary (+2 more)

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

### Community 96 - "ContactDialog.tsx"
Cohesion: 0.12
Nodes (17): ContactDialog(), field(), submit(), ContactDialogProps, Field, FIELDS, REQUIRED, split() (+9 more)

### Community 97 - "Regole per le IA che lavorano su Open Mail App"
Cohesion: 0.25
Nodes (7): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, Struttura

### Community 98 - "README.md"
Cohesion: 0.12
Nodes (16): Avvio in sviluppo, Build produzione, Composizione e impostazioni, Funzionalità principali, Installazione dal tar.gz, Limiti noti, Pacchetto Font (`.zip` o file singolo), Pacchetto Icone (`.zip`) (+8 more)

### Community 99 - "avatar.rs"
Cohesion: 0.17
Nodes (19): accepts_only_small_images(), chosen_folder(), chosen_photo(), clear_photos(), data_url(), download(), folder(), fresh() (+11 more)

### Community 100 - "Blocklists"
Cohesion: 0.18
Nodes (9): blocklist_status(), blocklist_sync(), Blocklists, Entries, Loaded, now(), saved(), Status (+1 more)

### Community 101 - "vite.config.ts"
Cohesion: 0.25
Nodes (3): vite@^6.0.1, vite, pdfAssets()

### Community 103 - "vcard_edit.rs"
Cohesion: 0.16
Nodes (15): an_attached_message_travels_unencoded(), apply(), CARD, Change, changes_only_what_was_changed(), details(), head(), kind() (+7 more)

### Community 104 - "dependencies"
Cohesion: 0.17
Nodes (12): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, pdfjs-dist@^6.5.438, react@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0 (+4 more)

### Community 105 - "Doubt"
Cohesion: 0.13
Nodes (18): Doubt, doubt(), Imitates, Mixed, NotFrom, OtherAddress, OtherPlace, Private (+10 more)

### Community 106 - "react"
Cohesion: 0.13
Nodes (22): react, ActivityDialog(), describe(), Check, ConnectionDialog(), MenuDialogs(), MenuDialogsProps, NewslettersDialog() (+14 more)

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
Cohesion: 0.21
Nodes (17): RecipientInput(), RecipientInputProps, useRecipientSuggest(), close(), onKeyDown(), pick(), parseAddress(), addressAt() (+9 more)

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "Details"
Cohesion: 0.28
Nodes (7): add(), Details, book_password(), contacts_add(), contacts_delete(), contacts_fetch(), contacts_update()

### Community 113 - "useExtendedCommands.ts"
Cohesion: 0.06
Nodes (46): remind(), MailAccount, OnboardingResult, emit(), errorText(), Params, useExtendedCommands(), find() (+38 more)

### Community 114 - "useMailSync.ts"
Cohesion: 0.38
Nodes (9): applyDelta(), connectionKey(), errorText(), INTERVALS_MS, localFields(), useMailSync(), listenMail(), loadMail() (+1 more)

### Community 115 - "install"
Cohesion: 0.29
Nodes (4): Callback, install(), call(), invoke()

### Community 116 - "0.0.32b"
Cohesion: 0.33
Nodes (6): 0.0.32b, Composizione, Messaggi, Modelli e regole, Pacchetti icone, Sicurezza

### Community 117 - "MessageWindow.tsx"
Cohesion: 0.11
Nodes (24): react-dom@^18.3.1, react-dom, App(), announce(), MessageWindow(), OpenedWindow, Prompt, PromptDialog() (+16 more)

### Community 118 - "check-i18n.mjs"
Cohesion: 0.11
Nodes (16): baseline, baselinePath, counts, files, frozen, frozenIn(), grown, isText() (+8 more)

### Community 119 - "MessageList.tsx"
Cohesion: 0.11
Nodes (29): DocDialog(), categoryHelp(), ExtendedDialog, ExtendedDialogs(), typing(), MessageHeader(), Props, ListDetails (+21 more)

### Community 120 - "utf7.rs"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 121 - "sync.rs"
Cohesion: 0.14
Nodes (49): ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds, delete() (+41 more)

### Community 122 - "AttachmentArea.tsx"
Cohesion: 0.13
Nodes (19): SOLID, AttachmentArea(), entries(), canPreview(), copyPicture(), Icon(), isImage(), Preview() (+11 more)

### Community 123 - "it/index.ts"
Cohesion: 0.31
Nodes (4): settings, account, language, settings

### Community 124 - "words.rs"
Cohesion: 0.43
Nodes (6): Code, Folders, merged(), Sender, Words, words()

### Community 125 - "unsubscribe.rs"
Cohesion: 0.07
Nodes (31): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write(), ARG (+23 more)

### Community 126 - "SignaturesTab"
Cohesion: 0.70
Nodes (5): SignaturesTab(), addSignature(), removeSignature(), update(), updateSig()

### Community 127 - "renderMarkdownToHtml"
Cohesion: 0.60
Nodes (4): escapeHtml(), renderMarkdownToHtml(), formatInline(), formatText()

### Community 128 - "help.md"
Cohesion: 0.29
Nodes (6): Custom package rules (`.zip`), Font pack (`.zip` or single file), Icon pack (`.zip`), Known limits, Linux requirements, Main features

### Community 129 - "useBlocklists.ts"
Cohesion: 0.29
Nodes (6): Blocklists, useBlocklists(), blocklistSetKey(), BlocklistStatus, blocklistStatus(), blocklistSync()

### Community 132 - "SettingsModal.tsx"
Cohesion: 0.08
Nodes (46): Traduzioni, Architettura SOLID, Props, TemplatePicker(), MacSelect(), MacSelectOption, MacSelectProps, Onboarding() (+38 more)

### Community 133 - "0.0.34b"
Cohesion: 0.50
Nodes (3): 0.0.34b, Fixes, New

### Community 134 - "useBodyImage.ts"
Cohesion: 0.24
Nodes (11): isImageFile(), MAX_BODY_IMAGE_BYTES, naturalWidth(), useBodyImage(), useSafePaste(), imageIn(), insert(), onDrop() (+3 more)

### Community 140 - "useDesktop.ts"
Cohesion: 0.36
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 142 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 143 - "0.0.28b"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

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
- **27 isolated node(s):** `Inline`, `Imitates`, `Mixed`, `SaysOther`, `NotFrom` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 719 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `t()` connect `MessageList.tsx` to `useMenuCommands.ts`, `useAddressBook.ts`, `AppIcon`, `MailApp`, `MessageExtras.tsx`, `AddAccountModal.tsx`, `mailBackend.ts`, `useMessageSelection.ts`, `i18n/index.ts`, `HtmlBody.tsx`, `SignaturesTab.tsx`, `@tauri-apps/api`, `EmailMessage`, `demoMail.ts`, `ThreadMessage.tsx`, `attachments.ts`, `ComposeModal`, `useSenderPhoto.ts`, `useSenderTrust.ts`, `errorText`, `locale`, `mailboxes`, `quoting.ts`, `FontSetting.tsx`, `ComposeModal.tsx`, `MailSettings`, `EmailMessage`, `ContactDialog.tsx`, `react`, `useExtendedCommands.ts`, `MessageWindow.tsx`, `AttachmentArea.tsx`, `SignaturesTab`, `useBlocklists.ts`, `SettingsModal.tsx`, `useBodyImage.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `Inline`, `Imitates`, `Mixed` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.09620721554116558 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `Vault`, `Delta`, `lib.rs`, `pop3.rs`, `sync.rs`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `useMenuCommands.ts`, `useAddressBook.ts`, `AppIcon`, `MessageExtras.tsx`, `AddAccountModal.tsx`, `mailBackend.ts`, `useMessageSelection.ts`, `i18n/index.ts`, `HtmlBody.tsx`, `SignaturesTab.tsx`, `@tauri-apps/api`, `EmailMessage`, `ThreadMessage.tsx`, `useSenderPhoto.ts`, `useSenderTrust.ts`, `locale`, `quoting.ts`, `FontSetting.tsx`, `ComposeModal.tsx`, `MailSettings`, `EmailMessage`, `ContactDialog.tsx`, `dependencies`, `recipientSuggestions.ts`, `useExtendedCommands.ts`, `useMailSync.ts`, `MessageWindow.tsx`, `MessageList.tsx`, `AttachmentArea.tsx`, `useBlocklists.ts`, `SettingsModal.tsx`, `useBodyImage.ts`, `useLoginCode.ts`, `useDesktop.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._