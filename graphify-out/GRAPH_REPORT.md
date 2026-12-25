# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 303 files · ~204,425 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2861 nodes · 7815 edges · 137 communities (125 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 183 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dbb13d2b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- sender_check.rs
- csp
- create-release
- with
- useMenuCommands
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
- .parse
- updater.rs
- contents
- imap.sh
- photo.rs
- MailApp
- blocklist.rs
- useExtendedCommands
- AddAccountModal.tsx
- release-cleanup.yml
- mailBackend.ts
- smtp_limit.rs
- i18n.rs
- parse_message
- pgp.rs
- smtp_limit.rs
- Delta
- useWritingLanguage.ts
- i18n/index.ts
- bridge.rs
- carddav.rs
- IconSetSetting.tsx
- HtmlBody.tsx
- SignaturesTab.tsx
- lib.rs
- html.rs
- @tauri-apps/api
- App.tsx
- demoMail.ts
- tauri.macos.conf.json
- MacSelect
- ThreadMessage.tsx
- EmailMessage
- storage.ts
- ComposeModal
- packageLoader.ts
- unsubscribe.rs
- compose
- 0.0.34b
- FontSetting.tsx
- McpTab.tsx
- quoting.ts
- linux.rs
- PackageList.tsx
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
- photoCache.ts
- README.it.md
- WindowControls.tsx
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
- smtp_transport
- useExtendedCommands.ts
- useMailSync.ts
- install
- 0.0.32b
- main.tsx
- check-i18n.mjs
- MessageList.tsx
- utf7.rs
- sync.rs
- pdf.ts
- useAddressBookManager
- words.rs
- unsubscribe.rs
- MailSettings
- useCustomPackages.ts
- XOauth2
- useBlocklists.ts
- events
- SettingsModal.tsx
- useBodyImage.ts
- backendAvailable
- useDesktop.ts
- 0.0.11b
- 0.0.28b

## God Nodes (most connected - your core abstractions)
1. `t()` - 261 edges
2. `MailApp()` - 142 edges
3. `react` - 122 edges
4. `EmailMessage` - 87 edges
5. `Store` - 85 edges
6. `backendAvailable()` - 73 edges
7. `call()` - 69 edges
8. `MailSettings` - 65 edges
9. `AppIcon()` - 60 edges
10. `MailAccount` - 50 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Pacchetto Icone (`.zip`)` --references--> `headerFields()`  [INFERRED]
  README.it.md → src/utils/headerFields.ts
- `Icon pack (`.zip`)` --references--> `headerFields()`  [INFERRED]
  README.md → src/utils/headerFields.ts
- `Traduzioni` --references--> `providers()`  [INFERRED]
  AGENTS.md → src/data/providers.ts
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.it.md → src/components/AddAccountModal.tsx

## Import Cycles
- 2-file cycle: `src-tauri/src/carddav.rs -> src-tauri/src/contacts.rs -> src-tauri/src/carddav.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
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

## Communities (137 total, 12 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.16
Nodes (16): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, vite@^6.0.1, @vitejs/plugin-react@^4.3.4 (+8 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "sender_check.rs"
Cohesion: 0.09
Nodes (48): a_link_that_names_another_place_is_seen(), archive(), check_sender(), clean(), COMPANIES, Contact, COUNTERS, doubt() (+40 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (34): app, macOSPrivateApi, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl (+26 more)

### Community 4 - "create-release"
Cohesion: 0.29
Nodes (7): if, outputs, permissions, runs-on, create-release, release_id, version

### Community 5 - "with"
Cohesion: 0.12
Nodes (16): with, args, cache, key, name, node-version, path, persist-credentials (+8 more)

### Community 6 - "useMenuCommands"
Cohesion: 0.12
Nodes (23): compose(), exec(), useMenuCommands(), goTo(), pasteText(), stepBox(), stepUnread(), capitalize() (+15 more)

### Community 7 - "Store"
Cohesion: 0.07
Nodes (17): RemoteMessage, Item, an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job() (+9 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.05
Nodes (11): ATTACHMENT_LIMIT, attachment_part(), classifies_folders_by_name(), classify_mailbox(), INLINE_LIMIT, KEYRING_SERVICE, text_header!, NET_TIMEOUT (+3 more)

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
Cohesion: 0.20
Nodes (20): removeAccount(), resetAllData(), AccountBook(), addresses(), ContactsSettings(), Props, useAddressBook(), disable() (+12 more)

### Community 15 - "mcp.rs"
Cohesion: 0.09
Nodes (34): ask(), Url, allowed(), is_plain_http(), only_plain_http_asks_for_confirmation(), only_web_addresses_are_allowed(), open_link(), a_server_error_is_not_a_success() (+26 more)

### Community 20 - "AppIcon"
Cohesion: 0.10
Nodes (27): AppIcon(), AppIconProps, AppIconsProvider, CustomIcons, AttachmentArea(), entries(), canPreview(), copyPicture() (+19 more)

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
Cohesion: 0.17
Nodes (13): check_signed(), mail_store_password(), a_password_only_goes_to_its_servers(), entry(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted(), password_for(), read_password() (+5 more)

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
Cohesion: 0.07
Nodes (51): App(), errorText(), handleWindowControl(), MailApp(), announce(), composeFrom(), confirmEmpty(), deleteFolder() (+43 more)

### Community 31 - "blocklist.rs"
Cohesion: 0.09
Nodes (19): download(), entry(), fetch(), file_of(), FLOOR, Format, Csv, Domains (+11 more)

### Community 32 - "useExtendedCommands"
Cohesion: 0.09
Nodes (21): emit(), errorText(), useExtendedCommands(), find(), newSmartFolder(), openInWindow(), priority(), readAloud() (+13 more)

### Community 33 - "AddAccountModal.tsx"
Cohesion: 0.10
Nodes (28): AccountAssistant(), handleOpenUrl(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, MailAccount, POP_SERVERS (+20 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.07
Nodes (58): RFC-5322, dropDraft(), handleSaveDraft(), handleSend(), handleCancelOauth(), handleCreate(), handleReopenOauth(), isArubaFreeAddress() (+50 more)

### Community 36 - "smtp_limit.rs"
Cohesion: 0.12
Nodes (25): host_key(), bad_replies_are_refused(), CACHE, cache_key(), cached(), conversation_with_a_server(), DEFAULT_LIMIT, ehlo() (+17 more)

### Community 37 - "i18n.rs"
Cohesion: 0.05
Nodes (41): embed(), embed_demo(), main(), check_spelling_in(), enable_spell_checking(), open_message_window(), refresh_spell_checking(), speak() (+33 more)

### Community 38 - "parse_message"
Cohesion: 0.15
Nodes (18): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+10 more)

### Community 39 - "pgp.rs"
Cohesion: 0.13
Nodes (19): pgp_round_trip(), armored(), choose_key(), decrypt(), encrypted_block(), find(), gpg(), intact() (+11 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.11
Nodes (28): oauth_cancel(), oauth_login(), oauth_reopen(), forget_password(), access_token(), ACTIVE, ActiveSession, allowed() (+20 more)

### Community 43 - "Delta"
Cohesion: 0.22
Nodes (17): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), rewrite() (+9 more)

### Community 44 - "useWritingLanguage.ts"
Cohesion: 0.20
Nodes (13): SpellLanguageMenu(), SpellLanguageMenuProps, PREVIEW, useSpellInfo(), Options, useWritingLanguage(), detectLanguage(), setSpellLanguage() (+5 more)

### Community 45 - "i18n/index.ts"
Cohesion: 0.22
Nodes (13): MessageWindow(), link(), Prompt, PromptDialog(), useLanguage(), useSafeLinks(), useUnsubscribe(), Language (+5 more)

### Community 46 - "bridge.rs"
Cohesion: 0.09
Nodes (23): Answer, BLOCKED, Bridge, Call, EVENTS, failure(), from_page(), Head (+15 more)

### Community 47 - "carddav.rs"
Cohesion: 0.10
Nodes (34): add(), book_href(), candidates(), card_url(), client(), consent(), credentials_stay_in_the_domain(), delete() (+26 more)

### Community 48 - "IconSetSetting.tsx"
Cohesion: 0.16
Nodes (16): builtinIconSets(), IconSetSetting(), upload(), preview(), PREVIEW_BOXES, PackageList(), upload(), IconPack (+8 more)

### Community 49 - "HtmlBody.tsx"
Cohesion: 0.19
Nodes (13): darken(), flip(), wire(), light(), page(), parse(), policy(), Rgb (+5 more)

### Community 50 - "SignaturesTab.tsx"
Cohesion: 0.12
Nodes (26): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+18 more)

### Community 51 - "lib.rs"
Cohesion: 0.05
Nodes (73): demo_attachment(), is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE (+65 more)

### Community 52 - "html.rs"
Cohesion: 0.13
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 53 - "@tauri-apps/api"
Cohesion: 0.08
Nodes (42): @tauri-apps/api, HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps (+34 more)

### Community 54 - "App.tsx"
Cohesion: 0.10
Nodes (36): NO_ICONS, ContextMenuEntry, ContextMenuProps, FLAG_COLORS, Props, FavoritesBar(), MenuDialog, MessageViewer() (+28 more)

### Community 55 - "demoMail.ts"
Cohesion: 0.19
Nodes (17): startDemo(), DEMO_ACCOUNTS, demoMessages(), demoSignatures(), loadDemoFile(), MESSAGES, Sample, DEMO_BLOCKED_SENDERS (+9 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "MacSelect"
Cohesion: 0.20
Nodes (13): Architettura SOLID, SOLID architecture, ComposeFormatBar(), ComposeFormatBarProps, MacSelect(), MacSelectOption, MacSelectProps, Onboarding() (+5 more)

### Community 58 - "ThreadMessage.tsx"
Cohesion: 0.08
Nodes (39): AttachmentPreviews, ContentSchemeButton(), Props, CopyCodeButton(), HtmlBody(), errorText(), InviteCard(), answer() (+31 more)

### Community 59 - "EmailMessage"
Cohesion: 0.08
Nodes (36): RFC-8058, Props, handleAttachFiles(), MessageListProps, SearchBarProps, UseMailActionsParams, SelectionClickEvent, useMessageSelection() (+28 more)

### Community 60 - "storage.ts"
Cohesion: 0.22
Nodes (15): DEFAULT_SETTINGS, hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile(), emptyProfile() (+7 more)

### Community 61 - "ComposeModal"
Cohesion: 0.13
Nodes (12): ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), payload(), storeDraft(), laterOptions(), escapeHtml() (+4 more)

### Community 62 - "packageLoader.ts"
Cohesion: 0.14
Nodes (15): lucide-react@^1.91.0, lucide-react, APP_ICON_IDS, APP_ICONS, AppIconDef, FontPackManifest, IconMap, IconPackManifest (+7 more)

### Community 63 - "unsubscribe.rs"
Cohesion: 0.22
Nodes (8): accepted(), one_click(), only_plain_https_is_accepted(), only_the_declared_header_counts(), public(), public_v4(), the_local_network_is_refused(), unsubscribe()

### Community 64 - "compose"
Cohesion: 0.19
Nodes (11): angled(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), images_in_the_text_travel_as_related_parts_and_come_back(), OutgoingAttachment (+3 more)

### Community 65 - "0.0.34b"
Cohesion: 0.67
Nodes (3): 0.0.34b, Correzioni, Novità

### Community 66 - "FontSetting.tsx"
Cohesion: 0.32
Nodes (11): builtinChoices(), FontPackageSample(), FontSetting(), upload(), fontSize(), sample(), useFontPreview(), dropFont() (+3 more)

### Community 67 - "McpTab.tsx"
Cohesion: 0.22
Nodes (11): McpTab(), addServer(), patchServer(), removeServer(), runTest(), updateServers(), McpTabProps, McpServerConfig (+3 more)

### Community 68 - "quoting.ts"
Cohesion: 0.19
Nodes (16): forward(), handleReply(), quoteHeaders(), findLines(), useQuoteLanguage(), translate(), forwardBody(), forwardSubject() (+8 more)

### Community 69 - "linux.rs"
Cohesion: 0.08
Nodes (15): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), refresh(), show_icon() (+7 more)

### Community 70 - "PackageList.tsx"
Cohesion: 0.27
Nodes (13): BuiltinChoice, PackageListProps, Status, usePackageList(), remove(), clearPackages(), deletePackage(), listPackages() (+5 more)

### Community 71 - "code.rs"
Cohesion: 0.30
Nodes (11): before(), candidates(), find(), find_code(), finds_the_code_to_sign_in(), is_word_start(), leaves_other_numbers_alone(), looks_like() (+3 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "ComposeModal.tsx"
Cohesion: 0.11
Nodes (24): Props, TemplatePicker(), insertTemplate(), triggerSend(), ComposeModalProps, QUICK_EMOJIS, Props, MailSignature (+16 more)

### Community 74 - "pop3.rs"
Cohesion: 0.12
Nodes (17): mail_diagnose(), mail_test_connection(), Endpoint, imap_login(), test_imap(), tls_connector(), inbox(), live_pop() (+9 more)

### Community 75 - "0.0.29b"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "MailSettings"
Cohesion: 0.10
Nodes (35): AddressBookPanel(), editable(), labelOf(), mark(), remove(), toggle(), warning(), AddressBookPanelProps (+27 more)

### Community 77 - "contents"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 79 - "contacts.rs"
Cohesion: 0.16
Nodes (17): Book, components(), Contact, fetch(), keeps_where_each_card_is(), MAX_LINKED, MAX_RESPONSE, parse() (+9 more)

### Community 81 - "EmailMessage"
Cohesion: 0.15
Nodes (18): ConditionsEditor(), Props, RulePreview(), AddressList(), JunkTab(), SmartMailboxDialog(), Actions, useApplyRule() (+10 more)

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

### Community 88 - "en/index.ts"
Cohesion: 0.07
Nodes (32): account, app, 0.0.34b, Fixes, New, compose, dates, Custom package rules (`.zip`) (+24 more)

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

### Community 96 - "photoCache.ts"
Cohesion: 0.16
Nodes (16): PhotoBackend, readFile(), useContactPhoto(), load(), SenderPhotoRules, useSenderPhoto(), chosenPhoto(), photoFromFile() (+8 more)

### Community 97 - "README.it.md"
Cohesion: 0.05
Nodes (41): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, README, Regole per le IA che lavorano su Open Mail App, SOLID (+33 more)

### Community 98 - "WindowControls.tsx"
Cohesion: 0.31
Nodes (7): ControlsSide, Side, WindowControlsProps, WindowControlsSideProvider, fills(), inTauri(), useMaximized()

### Community 99 - "avatar.rs"
Cohesion: 0.17
Nodes (19): accepts_only_small_images(), chosen_folder(), chosen_photo(), clear_photos(), data_url(), download(), folder(), fresh() (+11 more)

### Community 100 - "Blocklists"
Cohesion: 0.15
Nodes (12): blocklist_set_key(), blocklist_status(), blocklist_sync(), Blocklists, Entries, Loaded, now(), saved() (+4 more)

### Community 103 - "vcard_edit.rs"
Cohesion: 0.16
Nodes (16): escape(), an_attached_message_travels_unencoded(), apply(), CARD, Change, changes_only_what_was_changed(), details(), head() (+8 more)

### Community 104 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0, @fontsource-variable/inter (+3 more)

### Community 105 - "Doubt"
Cohesion: 0.20
Nodes (10): Doubt, Imitates, Mixed, NotFrom, OtherAddress, OtherPlace, Private, SaysOther (+2 more)

### Community 106 - "react"
Cohesion: 0.10
Nodes (28): react, ActivityDialog(), describe(), Check, ConnectionDialog(), DocDialogProps, MenuDialogs(), MenuDialogsProps (+20 more)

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
Nodes (16): RecipientInput(), RecipientInputProps, useRecipientSuggest(), close(), onKeyDown(), pick(), addressAt(), addressesIn() (+8 more)

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "smtp_transport"
Cohesion: 0.29
Nodes (6): live_smtp_roundtrip(), redirect(), resent(), smtp_transport(), test_smtp(), address()

### Community 113 - "useExtendedCommands.ts"
Cohesion: 0.11
Nodes (24): remind(), categoryBoxes(), ICONS, ExtendedDialog, Params, Place, same(), useHistory() (+16 more)

### Community 114 - "useMailSync.ts"
Cohesion: 0.30
Nodes (11): applyDelta(), connectionKey(), errorText(), INTERVALS_MS, localFields(), Options, useMailSync(), listenMail() (+3 more)

### Community 115 - "install"
Cohesion: 0.29
Nodes (4): Callback, install(), call(), invoke()

### Community 116 - "0.0.32b"
Cohesion: 0.33
Nodes (6): 0.0.32b, Composizione, Messaggi, Modelli e regole, Pacchetti icone, Sicurezza

### Community 117 - "main.tsx"
Cohesion: 0.26
Nodes (7): OpenedWindow, ThemePreference, useTheme(), Window, active(), initVibrancy(), syncWindowTheme()

### Community 118 - "check-i18n.mjs"
Cohesion: 0.11
Nodes (16): baseline, baselinePath, counts, files, frozen, frozenIn(), grown, isText() (+8 more)

### Community 119 - "MessageList.tsx"
Cohesion: 0.09
Nodes (37): ContactPhotoField(), DocDialog(), categoryHelp(), ExtendedDialogs(), typing(), MessageHeader(), Props, ListDetails (+29 more)

### Community 120 - "utf7.rs"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 121 - "sync.rs"
Cohesion: 0.15
Nodes (48): ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds, delete() (+40 more)

### Community 122 - "pdf.ts"
Cohesion: 0.28
Nodes (7): pdfjs-dist@^6.5.438, pdfjs-dist, asset(), PDF_MAX_PAGES, PDF_MAX_PREVIEWS, pdfjs(), renderPdf()

### Community 123 - "useAddressBookManager"
Cohesion: 0.39
Nodes (4): useAddressBookManager(), change(), removeLocal(), updateLocal()

### Community 124 - "words.rs"
Cohesion: 0.36
Nodes (6): Code, Folders, merged(), Sender, Words, words()

### Community 125 - "unsubscribe.rs"
Cohesion: 0.11
Nodes (23): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write(), ARG (+15 more)

### Community 126 - "MailSettings"
Cohesion: 0.29
Nodes (7): OnboardingProps, FontSettingProps, GeneralTabProps, IconSetSettingProps, Props, MailSettings, Reminder

### Community 127 - "useCustomPackages.ts"
Cohesion: 0.48
Nodes (5): useCustomPackages(), BuiltinFont, builtinFonts(), fontOverride(), getPackage()

### Community 129 - "useBlocklists.ts"
Cohesion: 0.29
Nodes (6): Blocklists, useBlocklists(), blocklistSetKey(), BlocklistStatus, blocklistStatus(), blocklistSync()

### Community 132 - "SettingsModal.tsx"
Cohesion: 0.11
Nodes (28): Traduzioni, ComposeTab(), FontsTab(), TabProps, ViewerTab(), RulesTab(), add(), save() (+20 more)

### Community 134 - "useBodyImage.ts"
Cohesion: 0.39
Nodes (7): isImageFile(), useSafePaste(), imageIn(), insert(), onDrop(), onPaste(), sanitizeHtml()

### Community 139 - "backendAvailable"
Cohesion: 0.14
Nodes (21): UpdatesTab(), UpdatesTabProps, APP_VERSION, UpdateActions(), UpdateCard(), useLoginCode(), Options, UpdatePhase (+13 more)

### Community 140 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 142 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 143 - "0.0.28b"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

## Knowledge Gaps
- **27 isolated node(s):** `TAG`, `Keep`, `Remove`, `Imitates`, `Mixed` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 731 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `t()` connect `MessageList.tsx` to `useMenuCommands`, `useAddressBook.ts`, `AppIcon`, `MailApp`, `useExtendedCommands`, `AddAccountModal.tsx`, `mailBackend.ts`, `useWritingLanguage.ts`, `i18n/index.ts`, `IconSetSetting.tsx`, `HtmlBody.tsx`, `SignaturesTab.tsx`, `@tauri-apps/api`, `App.tsx`, `demoMail.ts`, `MacSelect`, `ThreadMessage.tsx`, `EmailMessage`, `ComposeModal`, `packageLoader.ts`, `FontSetting.tsx`, `McpTab.tsx`, `quoting.ts`, `PackageList.tsx`, `ComposeModal.tsx`, `MailSettings`, `EmailMessage`, `photoCache.ts`, `WindowControls.tsx`, `react`, `useExtendedCommands.ts`, `useCustomPackages.ts`, `useBlocklists.ts`, `SettingsModal.tsx`, `backendAvailable`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `EmailMessage` (e.g. with `Architettura SOLID` and `SOLID architecture`) actually correct?**
  _`EmailMessage` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TAG`, `Keep`, `Remove` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.08735150244584207 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `useAddressBook.ts`, `AppIcon`, `AddAccountModal.tsx`, `useWritingLanguage.ts`, `i18n/index.ts`, `IconSetSetting.tsx`, `HtmlBody.tsx`, `SignaturesTab.tsx`, `@tauri-apps/api`, `App.tsx`, `MacSelect`, `ThreadMessage.tsx`, `EmailMessage`, `storage.ts`, `FontSetting.tsx`, `McpTab.tsx`, `quoting.ts`, `PackageList.tsx`, `ComposeModal.tsx`, `MailSettings`, `EmailMessage`, `photoCache.ts`, `WindowControls.tsx`, `dependencies`, `recipientSuggestions.ts`, `useExtendedCommands.ts`, `useMailSync.ts`, `main.tsx`, `MessageList.tsx`, `useCustomPackages.ts`, `useBlocklists.ts`, `SettingsModal.tsx`, `useBodyImage.ts`, `backendAvailable`, `useDesktop.ts`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `Delta`, `lib.rs`, `pop3.rs`, `crypt.rs`, `sync.rs`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._