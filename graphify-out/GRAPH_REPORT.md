# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 304 files · ~205,662 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2870 nodes · 7829 edges · 141 communities (129 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 187 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `369b84ed`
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
- Details
- mcp.rs
- mail-linux
- sfIcons.ts
- locale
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
- desktop.rs
- smtp_limit.rs
- Delta
- addressKey
- i18n/index.ts
- bridge.rs
- carddav.rs
- AccountRef
- pgp.rs
- ThreadMessage
- lib.rs
- html.rs
- useMenuBar.ts
- EmailMessage
- demoMail.ts
- tauri.macos.conf.json
- AppIcon
- ThreadMessage.tsx
- MailState
- storage.ts
- useAddressBook.ts
- FontSetting.tsx
- unsubscribe.rs
- ContactDialog.tsx
- 0.0.34b
- attachment_parts
- looks
- RulesTab.tsx
- linux.rs
- compose
- code.rs
- message.json
- @tauri-apps/api
- pop3.rs
- 0.0.29b
- useRemoteContacts.ts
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
- en/index.ts
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- scripts
- App.tsx
- README.it.md
- useContactPhoto.ts
- avatar.rs
- Blocklists
- vite.config.ts
- vcard_edit.rs
- dependencies
- Doubt
- i18n/index.ts
- SignaturesTab
- 0.0.26b
- 0.0.21b
- ComposeModal.tsx
- spam.ts
- smtp_transport
- useExtendedCommands.ts
- backendAvailable
- install
- 0.0.32b
- useBlocklists.ts
- check-i18n.mjs
- MessageList.tsx
- utf7.rs
- sync.rs
- pdf.ts
- extras.rs
- words.rs
- useDesktop.ts
- useHistory.ts
- message_ops.rs
- XOauth2
- useMaximized.ts
- events
- organize
- SettingsModal.tsx
- useBodyImage.ts
- useNewsletters.ts
- useSenderTrust.ts
- threadKeys
- backendAvailable
- useCloseBehavior.ts
- 0.0.11b
- 0.0.28b

## God Nodes (most connected - your core abstractions)
1. `t()` - 261 edges
2. `MailApp()` - 143 edges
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
- `Icon pack (`.zip`)` --references--> `headerFields()`  [INFERRED]
  README.md → src/utils/headerFields.ts
- `Pacchetto Icone (`.zip`)` --references--> `headerFields()`  [INFERRED]
  README.it.md → src/utils/headerFields.ts
- `Traduzioni` --references--> `locale()`  [INFERRED]
  AGENTS.md → src/i18n/index.ts
- `Traduzioni` --references--> `isRtl()`  [INFERRED]
  AGENTS.md → src/utils/direction.ts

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
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/html.rs -> src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/html.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/utf7.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/mail.rs -> src-tauri/src/lib.rs`

## Communities (141 total, 12 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.18
Nodes (14): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, @vitejs/plugin-react@^4.3.4, name (+6 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "sender_check.rs"
Cohesion: 0.10
Nodes (37): a_link_that_names_another_place_is_seen(), archive(), check_sender(), clean(), COMPANIES, Contact, COUNTERS, doubt() (+29 more)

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
Cohesion: 0.08
Nodes (43): FLAG_COLORS, HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps (+35 more)

### Community 7 - "Store"
Cohesion: 0.06
Nodes (18): RemoteAttachment, RemoteMessage, Item, inbox(), links(), an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION (+10 more)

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
Cohesion: 0.09
Nodes (22): 0.0.13b, 0.0.17b, 0.0.19b, 0.0.22b, 0.0.23b, 0.0.25b, 0.0.27b, 0.0.30b (+14 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 14 - "Details"
Cohesion: 0.28
Nodes (7): add(), Details, book_password(), contacts_add(), contacts_delete(), contacts_fetch(), contacts_update()

### Community 15 - "mcp.rs"
Cohesion: 0.08
Nodes (34): ask(), Url, allowed(), is_plain_http(), only_plain_http_asks_for_confirmation(), only_web_addresses_are_allowed(), open_link(), a_server_error_is_not_a_success() (+26 more)

### Community 20 - "locale"
Cohesion: 0.16
Nodes (15): FindBar(), FindCommand, selection(), KeyField(), SecurityTab(), when(), Blocklists, locale() (+7 more)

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
Cohesion: 0.16
Nodes (14): blocklist_set_key(), check_signed(), a_password_only_goes_to_its_servers(), entry(), find_password(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted(), password_for() (+6 more)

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
Cohesion: 0.08
Nodes (56): errorText(), MailApp(), composeFrom(), confirmEmpty(), deleteFolder(), deleteRow(), deleteRows(), dropDraft() (+48 more)

### Community 31 - "blocklist.rs"
Cohesion: 0.10
Nodes (18): download(), entry(), fetch(), file_of(), FLOOR, Format, Csv, Domains (+10 more)

### Community 32 - "useExtendedCommands"
Cohesion: 0.08
Nodes (34): Props, emit(), errorText(), useExtendedCommands(), find(), newSmartFolder(), openInWindow(), priority() (+26 more)

### Community 33 - "AddAccountModal.tsx"
Cohesion: 0.07
Nodes (45): Traduzioni, react, ActivityDialog(), describe(), AccountAssistant(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps (+37 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.08
Nodes (58): RFC-5322, handleSend(), handleCancelOauth(), handleCreate(), handleReopenOauth(), isArubaFreeAddress(), submit(), sameMessage() (+50 more)

### Community 36 - "smtp_limit.rs"
Cohesion: 0.11
Nodes (25): host_key(), bad_replies_are_refused(), CACHE, cache_key(), cached(), conversation_with_a_server(), DEFAULT_LIMIT, ehlo() (+17 more)

### Community 37 - "i18n.rs"
Cohesion: 0.05
Nodes (41): embed(), embed_demo(), main(), check_spelling_in(), enable_spell_checking(), open_message_window(), refresh_spell_checking(), speak() (+33 more)

### Community 38 - "parse_message"
Cohesion: 0.13
Nodes (20): addr_list(), attachment_kind(), build_stored_copy(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size() (+12 more)

### Community 39 - "desktop.rs"
Cohesion: 0.17
Nodes (17): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+9 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.11
Nodes (28): oauth_cancel(), oauth_login(), oauth_reopen(), forget_password(), access_token(), ACTIVE, ActiveSession, allowed() (+20 more)

### Community 43 - "Delta"
Cohesion: 0.21
Nodes (21): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+13 more)

### Community 44 - "addressKey"
Cohesion: 0.14
Nodes (23): RecipientInputProps, useRecipientSuggest(), close(), onKeyDown(), pick(), parseAddress(), previousRecipients(), addressAt() (+15 more)

### Community 45 - "i18n/index.ts"
Cohesion: 0.17
Nodes (14): MessageWindow(), OpenedWindow, Prompt, PromptDialog(), useSafeLinks(), ThemePreference, useTheme(), useUnsubscribe() (+6 more)

### Community 46 - "bridge.rs"
Cohesion: 0.09
Nodes (23): Answer, BLOCKED, Bridge, Call, EVENTS, failure(), from_page(), Head (+15 more)

### Community 47 - "carddav.rs"
Cohesion: 0.11
Nodes (29): book_href(), candidates(), card_url(), client(), consent(), credentials_stay_in_the_domain(), delete(), discover() (+21 more)

### Community 48 - "AccountRef"
Cohesion: 0.34
Nodes (10): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+2 more)

### Community 49 - "pgp.rs"
Cohesion: 0.14
Nodes (19): pgp_round_trip(), armored(), choose_key(), decrypt(), encrypted_block(), find(), gpg(), intact() (+11 more)

### Community 50 - "ThreadMessage"
Cohesion: 0.19
Nodes (15): darken(), flip(), HtmlBody(), wire(), light(), page(), parse(), policy() (+7 more)

### Community 51 - "lib.rs"
Cohesion: 0.13
Nodes (12): dispatch_outbox(), mail_outbox_cancel(), mail_outbox_retry(), mail_queue(), menu_strip(), prefer_movable_window(), PREVIEW_LIMIT, private_folders() (+4 more)

### Community 52 - "html.rs"
Cohesion: 0.13
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 53 - "useMenuBar.ts"
Cohesion: 0.21
Nodes (14): inTauri(), MenuBarMode, MenuView, PREDEFINED, resized(), setStrip(), useHoverMenu(), useNativeMenu() (+6 more)

### Community 54 - "EmailMessage"
Cohesion: 0.10
Nodes (33): RFC-8058, Props, Props, MessageListProps, BoxOption, SearchBarProps, LUCIDE_MAP, SidebarIconProps (+25 more)

### Community 55 - "demoMail.ts"
Cohesion: 0.19
Nodes (17): startDemo(), DEMO_ACCOUNTS, demoMessages(), demoSignatures(), loadDemoFile(), MESSAGES, Sample, DEMO_BLOCKED_SENDERS (+9 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "AppIcon"
Cohesion: 0.09
Nodes (30): AppIcon(), AppIconProps, CustomIcons, AttachmentArea(), entries(), canPreview(), copyPicture(), Icon() (+22 more)

### Community 58 - "ThreadMessage.tsx"
Cohesion: 0.23
Nodes (17): AttachmentPreviews, errorText(), InviteCard(), answer(), MessageServices, ProtectedBar(), run(), MessageViewerProps (+9 more)

### Community 59 - "MailState"
Cohesion: 0.18
Nodes (10): Content, mail_content(), mail_forget_password(), mail_load(), mail_outbox(), mail_preview(), mail_store_warning(), MailState (+2 more)

### Community 60 - "storage.ts"
Cohesion: 0.22
Nodes (15): DEFAULT_SETTINGS, hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile(), emptyProfile() (+7 more)

### Community 61 - "useAddressBook.ts"
Cohesion: 0.26
Nodes (16): removeAccount(), resetAllData(), useAddressBook(), disable(), download(), enable(), refresh(), run() (+8 more)

### Community 62 - "FontSetting.tsx"
Cohesion: 0.07
Nodes (51): builtinChoices(), FontPackageSample(), FontSetting(), upload(), fontSize(), sample(), builtinIconSets(), IconSetSetting() (+43 more)

### Community 63 - "unsubscribe.rs"
Cohesion: 0.07
Nodes (31): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write(), ARG (+23 more)

### Community 64 - "ContactDialog.tsx"
Cohesion: 0.15
Nodes (13): AddressBookPanel(), mark(), remove(), toggle(), warning(), ContactDialog(), field(), submit() (+5 more)

### Community 65 - "0.0.34b"
Cohesion: 0.67
Nodes (3): 0.0.34b, Correzioni, Novità

### Community 66 - "attachment_parts"
Cohesion: 0.25
Nodes (10): demo_attachment(), attachment_names_stay_inside_the_folder(), attachment_parts(), can_open(), hand_over(), is_invisible(), mail_attachment(), safe_name() (+2 more)

### Community 67 - "looks"
Cohesion: 0.31
Nodes (12): is_mixed(), is_named(), label_of(), looks(), owned(), place_of(), plain(), shape() (+4 more)

### Community 68 - "RulesTab.tsx"
Cohesion: 0.24
Nodes (10): ConditionsEditor(), AddressList(), JunkTab(), Props, RulesTab(), add(), save(), update() (+2 more)

### Community 69 - "linux.rs"
Cohesion: 0.08
Nodes (15): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), refresh(), show_icon() (+7 more)

### Community 70 - "compose"
Cohesion: 0.22
Nodes (9): angled(), build_message(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), OutgoingAttachment, OutgoingMail, send_mail() (+1 more)

### Community 71 - "code.rs"
Cohesion: 0.28
Nodes (12): before(), candidates(), find(), find_code(), finds_the_code_in_other_languages(), finds_the_code_to_sign_in(), is_word_start(), leaves_other_numbers_alone() (+4 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "@tauri-apps/api"
Cohesion: 0.23
Nodes (8): @tauri-apps/api, handleOpenUrl(), link(), useUpdater(), openLink(), canInstallUpdates(), installUpdate(), restartToUpdate()

### Community 74 - "pop3.rs"
Cohesion: 0.14
Nodes (10): imap_login(), tls_connector(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session (+2 more)

### Community 75 - "0.0.29b"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "useRemoteContacts.ts"
Cohesion: 0.10
Nodes (30): editable(), labelOf(), AddressBookPanelProps, Draft, ContactDialogProps, AccountBook(), addresses(), ContactsSettings() (+22 more)

### Community 77 - "contents"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 79 - "contacts.rs"
Cohesion: 0.20
Nodes (16): Book, components(), Contact, fetch(), keeps_where_each_card_is(), MAX_LINKED, MAX_RESPONSE, parse() (+8 more)

### Community 81 - "rules.ts"
Cohesion: 0.20
Nodes (16): Props, RulePreview(), useApplyRule(), inSmart(), useMailFilter(), changed(), OUTSIDE, RuleEffect (+8 more)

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
Nodes (33): account, app, 0.0.34b, Fixes, New, compose, dates, Custom package rules (`.zip`) (+25 more)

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

### Community 96 - "App.tsx"
Cohesion: 0.07
Nodes (35): App(), handleWindowControl(), NO_ICONS, AppIconsProvider, FavoritesBar(), SmartFolders(), WindowControlsSideProvider, PhotoBackend (+27 more)

### Community 97 - "README.it.md"
Cohesion: 0.05
Nodes (41): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, README, Regole per le IA che lavorano su Open Mail App, SOLID (+33 more)

### Community 98 - "useContactPhoto.ts"
Cohesion: 0.33
Nodes (6): readFile(), useContactPhoto(), load(), chosenPhoto(), photoFromFile(), photoFromLink()

### Community 99 - "avatar.rs"
Cohesion: 0.17
Nodes (19): accepts_only_small_images(), chosen_folder(), chosen_photo(), clear_photos(), data_url(), download(), folder(), fresh() (+11 more)

### Community 100 - "Blocklists"
Cohesion: 0.17
Nodes (10): blocklist_status(), blocklist_sync(), Blocklists, Entries, Loaded, now(), saved(), Status (+2 more)

### Community 101 - "vite.config.ts"
Cohesion: 0.25
Nodes (3): vite@^6.0.1, vite, pdfAssets()

### Community 103 - "vcard_edit.rs"
Cohesion: 0.16
Nodes (15): an_attached_message_travels_unencoded(), apply(), CARD, Change, changes_only_what_was_changed(), details(), head(), kind() (+7 more)

### Community 104 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0 (+5 more)

### Community 105 - "Doubt"
Cohesion: 0.20
Nodes (10): Doubt, Imitates, Mixed, NotFrom, OtherAddress, OtherPlace, Private, SaysOther (+2 more)

### Community 106 - "i18n/index.ts"
Cohesion: 0.19
Nodes (17): DocDialogProps, helpTopics(), releaseNotes(), useLanguage(), activeLanguage(), Language, LanguagePreference, LANGUAGES (+9 more)

### Community 107 - "SignaturesTab"
Cohesion: 0.67
Nodes (3): 0.0.31b, Barra dei menu, Correzioni

### Community 108 - "0.0.26b"
Cohesion: 0.67
Nodes (3): 0.0.26b, Correzioni, Finestra

### Community 109 - "0.0.21b"
Cohesion: 0.67
Nodes (3): 0.0.21b, Messaggi e interfaccia, Ricezione e sincronizzazione

### Community 110 - "ComposeModal.tsx"
Cohesion: 0.04
Nodes (70): RecipientInput(), ComposeModal(), bodyHtml(), bodyText(), formattedHtml(), handleAttachFiles(), handleToolbarMouseDown(), insertTemplate() (+62 more)

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "smtp_transport"
Cohesion: 0.29
Nodes (6): live_smtp_roundtrip(), redirect(), resent(), smtp_transport(), test_smtp(), address()

### Community 113 - "useExtendedCommands.ts"
Cohesion: 0.16
Nodes (17): remind(), CATEGORIES, Category, categoryOf(), isUrgent(), Kind, Priority, PROMOTION (+9 more)

### Community 114 - "backendAvailable"
Cohesion: 0.12
Nodes (23): announce(), useLoginCode(), useOutbox(), useSenderLearning(), PREVIEW, useSpellInfo(), Options, useWritingLanguage() (+15 more)

### Community 115 - "install"
Cohesion: 0.29
Nodes (4): Callback, install(), call(), invoke()

### Community 116 - "0.0.32b"
Cohesion: 0.33
Nodes (6): 0.0.32b, Composizione, Messaggi, Modelli e regole, Pacchetti icone, Sicurezza

### Community 117 - "useBlocklists.ts"
Cohesion: 0.31
Nodes (5): useBlocklists(), blocklistSetKey(), BlocklistStatus, blocklistStatus(), blocklistSync()

### Community 118 - "check-i18n.mjs"
Cohesion: 0.11
Nodes (16): baseline, baselinePath, counts, files, frozen, frozenIn(), grown, isText() (+8 more)

### Community 119 - "MessageList.tsx"
Cohesion: 0.09
Nodes (34): CopyCodeButton(), DocDialog(), categoryHelp(), ExtendedDialog, ExtendedDialogs(), typing(), MessageHeader(), ListDetails (+26 more)

### Community 120 - "utf7.rs"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 121 - "sync.rs"
Cohesion: 0.14
Nodes (49): ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds, delete() (+41 more)

### Community 122 - "pdf.ts"
Cohesion: 0.28
Nodes (7): pdfjs-dist@^6.5.438, pdfjs-dist, asset(), PDF_MAX_PAGES, PDF_MAX_PREVIEWS, pdfjs(), renderPdf()

### Community 123 - "extras.rs"
Cohesion: 0.23
Nodes (15): Check, check(), invite_reply(), mail_diagnose(), open_protected(), Opened, pgp_open(), deliver() (+7 more)

### Community 124 - "words.rs"
Cohesion: 0.43
Nodes (5): Code, Folders, merged(), Sender, Words

### Community 125 - "useDesktop.ts"
Cohesion: 0.36
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 126 - "useHistory.ts"
Cohesion: 0.47
Nodes (3): Place, same(), useHistory()

### Community 129 - "useMaximized.ts"
Cohesion: 0.83
Nodes (3): fills(), inTauri(), useMaximized()

### Community 131 - "organize"
Cohesion: 0.53
Nodes (4): organize(), count(), junkClassifier(), words()

### Community 132 - "SettingsModal.tsx"
Cohesion: 0.06
Nodes (54): Architettura SOLID, SOLID architecture, SpellLanguageMenu(), SpellLanguageMenuProps, Props, TemplatePicker(), ContextMenuEntry, MacSelect() (+46 more)

### Community 134 - "useBodyImage.ts"
Cohesion: 0.60
Nodes (5): useSafePaste(), imageIn(), insert(), onDrop(), onPaste()

### Community 135 - "useNewsletters.ts"
Cohesion: 0.27
Nodes (5): Actions, useNewsletters(), Newsletter, newsletters(), OUTSIDE

### Community 136 - "useSenderTrust.ts"
Cohesion: 0.20
Nodes (9): Props, SenderWarning(), useSenderCheck(), SenderTrust, senderTrust(), choose(), SenderTrustValue, checkSender() (+1 more)

### Community 137 - "threadKeys"
Cohesion: 0.67
Nodes (3): threadKeys(), node(), own()

### Community 139 - "backendAvailable"
Cohesion: 0.24
Nodes (13): UpdatesTabProps, APP_VERSION, UpdateActions(), UpdateCard(), Options, UpdatePhase, Updater, compareVersions() (+5 more)

### Community 140 - "useCloseBehavior.ts"
Cohesion: 0.23
Nodes (10): useAutostart(), set(), Choice, Options, useCloseBehavior(), autostartEnabled(), closeWindow(), hideToTray() (+2 more)

### Community 142 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 143 - "0.0.28b"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

## Knowledge Gaps
- **27 isolated node(s):** `TAG`, `Keep`, `Remove`, `Imitates`, `Mixed` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 734 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `t()` connect `MessageList.tsx` to `useMenuCommands.ts`, `locale`, `MailApp`, `useExtendedCommands`, `AddAccountModal.tsx`, `mailBackend.ts`, `i18n/index.ts`, `ThreadMessage`, `EmailMessage`, `demoMail.ts`, `AppIcon`, `ThreadMessage.tsx`, `useAddressBook.ts`, `FontSetting.tsx`, `ContactDialog.tsx`, `RulesTab.tsx`, `@tauri-apps/api`, `useRemoteContacts.ts`, `rules.ts`, `App.tsx`, `useContactPhoto.ts`, `i18n/index.ts`, `ComposeModal.tsx`, `backendAvailable`, `useBlocklists.ts`, `SettingsModal.tsx`, `useSenderTrust.ts`, `backendAvailable`, `useCloseBehavior.ts`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `EmailMessage` (e.g. with `Architettura SOLID` and `SOLID architecture`) actually correct?**
  _`EmailMessage` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TAG`, `Keep`, `Remove` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `react` connect `AddAccountModal.tsx` to `package.json`, `useMenuCommands.ts`, `locale`, `useExtendedCommands`, `mailBackend.ts`, `addressKey`, `i18n/index.ts`, `ThreadMessage`, `useMenuBar.ts`, `EmailMessage`, `AppIcon`, `ThreadMessage.tsx`, `storage.ts`, `useAddressBook.ts`, `FontSetting.tsx`, `ContactDialog.tsx`, `RulesTab.tsx`, `useRemoteContacts.ts`, `rules.ts`, `App.tsx`, `useContactPhoto.ts`, `dependencies`, `i18n/index.ts`, `ComposeModal.tsx`, `backendAvailable`, `useBlocklists.ts`, `MessageList.tsx`, `useDesktop.ts`, `useHistory.ts`, `useMaximized.ts`, `SettingsModal.tsx`, `useNewsletters.ts`, `useSenderTrust.ts`, `backendAvailable`, `useCloseBehavior.ts`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `EmailMessage` connect `EmailMessage` to `useMenuCommands.ts`, `locale`, `useExtendedCommands`, `AddAccountModal.tsx`, `mailBackend.ts`, `addressKey`, `i18n/index.ts`, `demoMail.ts`, `ThreadMessage.tsx`, `RulesTab.tsx`, `rules.ts`, `App.tsx`, `ComposeModal.tsx`, `useExtendedCommands.ts`, `backendAvailable`, `MessageList.tsx`, `useDesktop.ts`, `organize`, `SettingsModal.tsx`, `useNewsletters.ts`, `useSenderTrust.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._