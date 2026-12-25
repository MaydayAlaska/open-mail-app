# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 304 files · ~205,935 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2874 nodes · 7881 edges · 145 communities (134 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 188 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dbdc1936`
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
- ComposeModal.tsx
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
- src/types.ts
- demoMail.ts
- tauri.macos.conf.json
- AppIcon
- EmailMessage
- MenuBar.tsx
- storage.ts
- ComposeModal
- FontSetting.tsx
- duration
- ContactDialog.tsx
- 0.0.34b
- attachment_parts
- looks
- utils/dates.ts
- linux.rs
- sync_folder
- code.rs
- message.json
- replyAttachments.ts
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
- useSenderPhoto.ts
- README.it.md
- unsubscribe.rs
- avatar.rs
- Entries
- vite.config.ts
- vcard_edit.rs
- dependencies
- Doubt
- i18n/index.ts
- SignaturesTab
- 0.0.26b
- 0.0.21b
- SignaturesTab.tsx
- 0.0.13b
- smtp_transport
- useExtendedCommands.ts
- useWritingLanguage.ts
- install
- 0.0.32b
- useBlocklists.ts
- check-i18n.mjs
- MessageList.tsx
- utf7.rs
- sync.rs
- McpTab.tsx
- extras.rs
- words.rs
- AppIcon.tsx
- profile.rs
- message_ops.rs
- XOauth2
- MacSelect
- events
- organize
- SettingsModal.tsx
- packageLoader.ts
- useBodyImage.ts
- react
- useMailSync.ts
- useAddressBookManager
- pathbuf
- backendAvailable
- useCloseBehavior.ts
- TemplatesTab
- 0.0.11b
- 0.0.28b
- 0.0.34b

## God Nodes (most connected - your core abstractions)
1. `t()` - 262 edges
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
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.it.md → src/components/AddAccountModal.tsx
- `SOLID architecture` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx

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

## Communities (145 total, 11 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.18
Nodes (14): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, @vitejs/plugin-react@^4.3.4, name (+6 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "sender_check.rs"
Cohesion: 0.11
Nodes (26): a_link_that_names_another_place_is_seen(), check_sender(), clean(), COMPANIES, Contact, COUNTERS, EVERYWHERE, explain() (+18 more)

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
Nodes (17): RemoteMessage, inbox(), an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, contents_are_encrypted_on_disk(), job() (+9 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.04
Nodes (41): addr_list(), angled(), attachment_kind(), ATTACHMENT_LIMIT, attachment_part(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input() (+33 more)

### Community 11 - "CHANGELOG.md"
Cohesion: 0.10
Nodes (19): 0.0.17b, 0.0.19b, 0.0.22b, 0.0.23b, 0.0.25b, 0.0.27b, 0.0.30b, 0.0.33b (+11 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 14 - "Details"
Cohesion: 0.40
Nodes (3): book_password(), contacts_delete(), contacts_fetch()

### Community 15 - "mcp.rs"
Cohesion: 0.08
Nodes (34): ask(), Url, allowed(), is_plain_http(), only_plain_http_asks_for_confirmation(), only_web_addresses_are_allowed(), open_link(), a_server_error_is_not_a_success() (+26 more)

### Community 20 - "locale"
Cohesion: 0.21
Nodes (12): FindBar(), FindCommand, selection(), KeyField(), SecurityTab(), when(), locale(), findRanges() (+4 more)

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
Cohesion: 0.21
Nodes (10): check_signed(), mail_store_password(), a_password_only_goes_to_its_servers(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted(), password_for(), seal_password(), Sealed (+2 more)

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
Cohesion: 0.09
Nodes (44): errorText(), handleWindowControl(), MailApp(), announce(), composeFrom(), deleteRow(), deleteRows(), dropDraft() (+36 more)

### Community 31 - "blocklist.rs"
Cohesion: 0.09
Nodes (19): blocklist_set_key(), blocklist_status(), blocklist_sync(), Blocklists, download(), fetch(), file_of(), FLOOR (+11 more)

### Community 32 - "useExtendedCommands"
Cohesion: 0.10
Nodes (27): remind(), emit(), errorText(), useExtendedCommands(), find(), openInWindow(), priority(), readAloud() (+19 more)

### Community 33 - "AddAccountModal.tsx"
Cohesion: 0.08
Nodes (33): AccountAssistant(), handleCancelOauth(), handleOpenUrl(), handleReopenOauth(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS (+25 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.08
Nodes (58): RFC-5322, handleCreate(), submit(), useCleanSignature(), sameMessage(), useMailActions(), UseMailActionsParams, useSizeLimit() (+50 more)

### Community 36 - "smtp_limit.rs"
Cohesion: 0.09
Nodes (28): host_key(), tls_connector(), MAX_MESSAGE, TIMEOUT, bad_replies_are_refused(), CACHE, cache_key(), cached() (+20 more)

### Community 37 - "i18n.rs"
Cohesion: 0.06
Nodes (38): check_spelling_in(), enable_spell_checking(), open_message_window(), refresh_spell_checking(), speak(), stop_speaking(), a_language_is_found_from_its_system_code(), active() (+30 more)

### Community 38 - "ComposeModal.tsx"
Cohesion: 0.12
Nodes (22): Props, TemplatePicker(), insertTemplate(), triggerSend(), ComposeModalProps, QUICK_EMOJIS, MailSignature, beforeCaret() (+14 more)

### Community 39 - "desktop.rs"
Cohesion: 0.16
Nodes (17): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+9 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.14
Nodes (25): oauth_cancel(), store_password(), access_token(), ACTIVE, ActiveSession, allowed(), CACHE, callback() (+17 more)

### Community 43 - "Delta"
Cohesion: 0.22
Nodes (20): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+12 more)

### Community 44 - "addressKey"
Cohesion: 0.18
Nodes (20): RecipientInput(), RecipientInputProps, useRecipientSuggest(), close(), onKeyDown(), pick(), parseAddress(), previousRecipients() (+12 more)

### Community 45 - "i18n/index.ts"
Cohesion: 0.11
Nodes (24): App(), NO_ICONS, MessageWindow(), OpenedWindow, Prompt, PromptDialog(), useSafeLinks(), ThemePreference (+16 more)

### Community 46 - "bridge.rs"
Cohesion: 0.10
Nodes (23): Answer, BLOCKED, Bridge, Call, EVENTS, failure(), from_page(), Head (+15 more)

### Community 47 - "carddav.rs"
Cohesion: 0.11
Nodes (30): add(), book_href(), candidates(), card_url(), client(), consent(), credentials_stay_in_the_domain(), delete() (+22 more)

### Community 48 - "AccountRef"
Cohesion: 0.21
Nodes (19): AccountRef, add_message(), attachment_parts(), mail_attachment(), mail_content(), mail_delete(), mail_folder(), mail_forget_password() (+11 more)

### Community 49 - "pgp.rs"
Cohesion: 0.14
Nodes (20): pgp_round_trip(), an_unverified_key_is_used_only_when_it_is_the_only_one(), armored(), choose_key(), decrypt(), encrypted_block(), find(), gpg() (+12 more)

### Community 50 - "ThreadMessage"
Cohesion: 0.13
Nodes (18): ContentSchemeButton(), Props, CopyCodeButton(), darken(), flip(), HtmlBody(), wire(), light() (+10 more)

### Community 51 - "lib.rs"
Cohesion: 0.11
Nodes (19): Content, deliver(), dispatch_outbox(), keeps_sent_copy(), mail_outbox(), mail_outbox_cancel(), mail_outbox_retry(), mail_queue() (+11 more)

### Community 52 - "html.rs"
Cohesion: 0.13
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 53 - "useMenuBar.ts"
Cohesion: 0.20
Nodes (15): inTauri(), MenuBarMode, MenuView, PREDEFINED, resized(), setStrip(), useFixedMenu(), useHoverMenu() (+7 more)

### Community 54 - "src/types.ts"
Cohesion: 0.05
Nodes (58): RFC-8058, confirmEmpty(), deleteFolder(), exportBox(), newFolder(), openMailboxContextMenu(), inBox(), renameFolder() (+50 more)

### Community 55 - "demoMail.ts"
Cohesion: 0.19
Nodes (17): startDemo(), DEMO_ACCOUNTS, demoMessages(), demoSignatures(), loadDemoFile(), MESSAGES, Sample, DEMO_BLOCKED_SENDERS (+9 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "AppIcon"
Cohesion: 0.13
Nodes (21): AppIcon(), AttachmentArea(), entries(), canPreview(), copyPicture(), Icon(), isImage(), Preview() (+13 more)

### Community 58 - "EmailMessage"
Cohesion: 0.09
Nodes (34): AttachmentPreviews, errorText(), InviteCard(), answer(), MessageServices, ProtectedBar(), run(), MessageViewerProps (+26 more)

### Community 59 - "MenuBar.tsx"
Cohesion: 0.18
Nodes (19): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode (+11 more)

### Community 60 - "storage.ts"
Cohesion: 0.21
Nodes (16): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+8 more)

### Community 61 - "ComposeModal"
Cohesion: 0.13
Nodes (14): ComposeModal(), bodyHtml(), bodyText(), formattedHtml(), handleAttachFiles(), handleToolbarMouseDown(), payload(), storeDraft() (+6 more)

### Community 62 - "FontSetting.tsx"
Cohesion: 0.08
Nodes (44): builtinChoices(), FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize(), sample(), GeneralTab() (+36 more)

### Community 63 - "duration"
Cohesion: 0.14
Nodes (16): ARG, ATTEMPTS, autostart_enabled(), autostart_set(), open_window(), PAUSE, supported(), wants_hidden() (+8 more)

### Community 64 - "ContactDialog.tsx"
Cohesion: 0.13
Nodes (17): ContactDialog(), field(), submit(), ContactDialogProps, Field, FIELDS, REQUIRED, split() (+9 more)

### Community 65 - "0.0.34b"
Cohesion: 0.67
Nodes (3): 0.0.35b, Correzioni, Novità

### Community 66 - "attachment_parts"
Cohesion: 0.28
Nodes (8): demo_attachment(), attachment_names_stay_inside_the_folder(), can_open(), hand_over(), is_invisible(), safe_name(), choose_and_write(), mail_attachment_save_as()

### Community 67 - "looks"
Cohesion: 0.30
Nodes (14): archive(), is_named(), judge(), Known, label_of(), looks(), owned(), place_of() (+6 more)

### Community 68 - "utils/dates.ts"
Cohesion: 0.23
Nodes (15): SearchBar(), SearchBarProps, SearchToken, inSmart(), useMailFilter(), UseMailFilterParams, daysBetween(), fullDate() (+7 more)

### Community 69 - "linux.rs"
Cohesion: 0.08
Nodes (15): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), refresh(), show_icon() (+7 more)

### Community 70 - "sync_folder"
Cohesion: 0.28
Nodes (15): ImapSession, deleting_a_folder_takes_its_children_first(), Folder, folder_op(), gmail_categories(), has_gmail_ext(), leaf_name(), list_folders() (+7 more)

### Community 71 - "code.rs"
Cohesion: 0.28
Nodes (12): before(), candidates(), find(), find_code(), finds_the_code_in_other_languages(), finds_the_code_to_sign_in(), is_word_start(), leaves_other_numbers_alone() (+4 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "replyAttachments.ts"
Cohesion: 0.24
Nodes (13): Attachment, attachmentType(), formatBytes(), fromFile(), fromRemote(), readBase64(), emlAttachment(), mailSource() (+5 more)

### Community 74 - "pop3.rs"
Cohesion: 0.22
Nodes (7): Removal, AfterDays, Never, WhenRemovedFromInbox, Session, sync(), test()

### Community 75 - "0.0.29b"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "useRemoteContacts.ts"
Cohesion: 0.08
Nodes (46): removeAccount(), resetAllData(), AddressBookPanel(), editable(), labelOf(), mark(), remove(), toggle() (+38 more)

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
Nodes (27): ConditionsEditor(), Props, RulePreview(), AddressList(), JunkTab(), Props, RulesTab(), add() (+19 more)

### Community 82 - "invite.rs"
Cohesion: 0.26
Nodes (13): invite_reply(), date(), event(), ICS, Invite, mail_address(), parse(), reads_and_answers_an_invite() (+5 more)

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
Cohesion: 0.06
Nodes (36): account, app, 0.0.34b, 0.0.35b, Fixes, Fixes, New, New (+28 more)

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

### Community 96 - "useSenderPhoto.ts"
Cohesion: 0.39
Nodes (7): PhotoBackend, SenderPhotoRules, SenderPhotos, useSenderPhoto(), onPhotosChanged(), photoOf(), photoRevision()

### Community 97 - "README.it.md"
Cohesion: 0.04
Nodes (42): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, README, Regole per le IA che lavorano su Open Mail App, SOLID (+34 more)

### Community 98 - "unsubscribe.rs"
Cohesion: 0.24
Nodes (8): accepted(), one_click(), only_plain_https_is_accepted(), only_the_declared_header_counts(), public(), public_v4(), the_local_network_is_refused(), unsubscribe()

### Community 99 - "avatar.rs"
Cohesion: 0.17
Nodes (19): accepts_only_small_images(), chosen_folder(), chosen_photo(), clear_photos(), data_url(), download(), folder(), fresh() (+11 more)

### Community 100 - "Entries"
Cohesion: 0.15
Nodes (13): Entries, entry(), Format, Csv, Domains, Links, link_of(), list() (+5 more)

### Community 101 - "vite.config.ts"
Cohesion: 0.25
Nodes (3): vite@^6.0.1, vite, pdfAssets()

### Community 103 - "vcard_edit.rs"
Cohesion: 0.18
Nodes (17): escape(), update(), property(), apply(), CARD, Change, changes_only_what_was_changed(), details() (+9 more)

### Community 104 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0 (+6 more)

### Community 105 - "Doubt"
Cohesion: 0.13
Nodes (18): Doubt, doubt(), Imitates, Mixed, NotFrom, OtherAddress, OtherPlace, Private (+10 more)

### Community 106 - "i18n/index.ts"
Cohesion: 0.14
Nodes (25): DocDialogProps, helpTopics(), releaseNotes(), useLanguage(), findLines(), useQuoteLanguage(), activeLanguage(), Language (+17 more)

### Community 107 - "SignaturesTab"
Cohesion: 0.67
Nodes (3): 0.0.31b, Barra dei menu, Correzioni

### Community 108 - "0.0.26b"
Cohesion: 0.67
Nodes (3): 0.0.26b, Correzioni, Finestra

### Community 109 - "0.0.21b"
Cohesion: 0.67
Nodes (3): 0.0.21b, Messaggi e interfaccia, Ricezione e sincronizzazione

### Community 110 - "SignaturesTab.tsx"
Cohesion: 0.13
Nodes (24): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+16 more)

### Community 111 - "0.0.13b"
Cohesion: 0.27
Nodes (6): 0.0.13b, 0.0.24b, Aggiornamenti, Icone, Messaggi, Pacchetti personalizzati

### Community 112 - "smtp_transport"
Cohesion: 0.27
Nodes (9): mail_test_connection(), Endpoint, live_smtp_roundtrip(), redirect(), resent(), smtp_transport(), test_imap(), test_smtp() (+1 more)

### Community 113 - "useExtendedCommands.ts"
Cohesion: 0.19
Nodes (13): Category, categoryOf(), isUrgent(), Kind, Priority, PROMOTION, TRANSACTION, URGENT (+5 more)

### Community 114 - "useWritingLanguage.ts"
Cohesion: 0.24
Nodes (11): SpellLanguageMenu(), SpellLanguageMenuProps, ComposeTab(), useSpellInfo(), Options, useWritingLanguage(), detectLanguage(), setSpellLanguage() (+3 more)

### Community 115 - "install"
Cohesion: 0.29
Nodes (4): Callback, install(), call(), invoke()

### Community 116 - "0.0.32b"
Cohesion: 0.33
Nodes (6): 0.0.32b, Composizione, Messaggi, Modelli e regole, Pacchetti icone, Sicurezza

### Community 117 - "useBlocklists.ts"
Cohesion: 0.29
Nodes (6): Blocklists, useBlocklists(), blocklistSetKey(), BlocklistStatus, blocklistStatus(), blocklistSync()

### Community 118 - "check-i18n.mjs"
Cohesion: 0.11
Nodes (16): baseline, baselinePath, counts, files, frozen, frozenIn(), grown, isText() (+8 more)

### Community 119 - "MessageList.tsx"
Cohesion: 0.10
Nodes (29): DocDialog(), categoryHelp(), ExtendedDialog, ExtendedDialogs(), typing(), MessageHeader(), Props, ListDetails (+21 more)

### Community 120 - "utf7.rs"
Cohesion: 0.29
Nodes (8): classifies_folders_by_name(), classify_mailbox(), ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 121 - "sync.rs"
Cohesion: 0.17
Nodes (33): imap_login(), append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds, delete() (+25 more)

### Community 122 - "McpTab.tsx"
Cohesion: 0.22
Nodes (11): McpTab(), addServer(), patchServer(), removeServer(), runTest(), updateServers(), McpTabProps, McpServerConfig (+3 more)

### Community 123 - "extras.rs"
Cohesion: 0.27
Nodes (9): Check, check(), mail_diagnose(), oauth_login(), oauth_reopen(), open_protected(), Opened, pgp_open() (+1 more)

### Community 124 - "words.rs"
Cohesion: 0.43
Nodes (5): Code, Folders, merged(), Sender, Words

### Community 125 - "AppIcon.tsx"
Cohesion: 0.24
Nodes (10): lucide-react, AppIconProps, AppIconsProvider, CustomIcons, categoryBoxes(), ICONS, APP_ICONS, AppIconDef (+2 more)

### Community 126 - "profile.rs"
Cohesion: 0.30
Nodes (7): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write()

### Community 127 - "message_ops.rs"
Cohesion: 0.39
Nodes (4): emit(), mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 129 - "MacSelect"
Cohesion: 0.14
Nodes (19): Architettura SOLID, SOLID architecture, ComposeFormatBar(), ComposeFormatBarProps, ContextMenuEntry, MacSelect(), MacSelectOption, MacSelectProps (+11 more)

### Community 131 - "organize"
Cohesion: 0.53
Nodes (4): organize(), count(), junkClassifier(), words()

### Community 132 - "SettingsModal.tsx"
Cohesion: 0.17
Nodes (18): OnboardingProps, FontsTab(), TabProps, ViewerTab(), GeneralTabProps, IconSetSettingProps, Props, UpdatesTab() (+10 more)

### Community 133 - "packageLoader.ts"
Cohesion: 0.24
Nodes (9): APP_ICON_IDS, FontPackManifest, IconMap, IconPackManifest, loadEntry(), readEntry(), readManifest(), uint8ToDataUrl() (+1 more)

### Community 134 - "useBodyImage.ts"
Cohesion: 0.39
Nodes (7): isImageFile(), useSafePaste(), imageIn(), insert(), onDrop(), onPaste(), sanitizeHtml()

### Community 135 - "react"
Cohesion: 0.16
Nodes (18): react, ActivityDialog(), describe(), Check, ConnectionDialog(), MenuDialogs(), MenuDialogsProps, NewslettersDialog() (+10 more)

### Community 136 - "useMailSync.ts"
Cohesion: 0.42
Nodes (8): applyDelta(), connectionKey(), errorText(), INTERVALS_MS, localFields(), useMailSync(), listenMail(), loadMail()

### Community 137 - "useAddressBookManager"
Cohesion: 0.39
Nodes (4): useAddressBookManager(), change(), removeLocal(), updateLocal()

### Community 138 - "pathbuf"
Cohesion: 0.38
Nodes (3): embed(), embed_demo(), main()

### Community 139 - "backendAvailable"
Cohesion: 0.16
Nodes (17): UpdatesTabProps, APP_VERSION, UpdateActions(), UpdateCard(), Options, UpdatePhase, Updater, useUpdater() (+9 more)

### Community 140 - "useCloseBehavior.ts"
Cohesion: 0.14
Nodes (20): @tauri-apps/api, useAutostart(), set(), Choice, Options, useCloseBehavior(), Shortcuts, typing() (+12 more)

### Community 141 - "TemplatesTab"
Cohesion: 0.83
Nodes (4): TemplatesTab(), add(), save(), update()

### Community 142 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 143 - "0.0.28b"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

### Community 144 - "0.0.34b"
Cohesion: 0.67
Nodes (3): 0.0.34b, Correzioni, Novità

## Knowledge Gaps
- **27 isolated node(s):** `TAG`, `mail-linux`, `CardDav`, `Gravatar`, `Domains` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 734 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `t()` connect `MessageList.tsx` to `useMenuCommands`, `locale`, `MailApp`, `useExtendedCommands`, `AddAccountModal.tsx`, `mailBackend.ts`, `ComposeModal.tsx`, `i18n/index.ts`, `ThreadMessage`, `src/types.ts`, `demoMail.ts`, `AppIcon`, `EmailMessage`, `MenuBar.tsx`, `ComposeModal`, `FontSetting.tsx`, `ContactDialog.tsx`, `utils/dates.ts`, `replyAttachments.ts`, `useRemoteContacts.ts`, `rules.ts`, `useSenderPhoto.ts`, `i18n/index.ts`, `SignaturesTab.tsx`, `useWritingLanguage.ts`, `useBlocklists.ts`, `McpTab.tsx`, `AppIcon.tsx`, `MacSelect`, `SettingsModal.tsx`, `packageLoader.ts`, `react`, `backendAvailable`, `useCloseBehavior.ts`, `TemplatesTab`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `EmailMessage` (e.g. with `Architettura SOLID` and `SOLID architecture`) actually correct?**
  _`EmailMessage` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TAG`, `mail-linux`, `CardDav` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.11397849462365592 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `locale`, `useExtendedCommands`, `AddAccountModal.tsx`, `mailBackend.ts`, `ComposeModal.tsx`, `addressKey`, `i18n/index.ts`, `ThreadMessage`, `useMenuBar.ts`, `src/types.ts`, `AppIcon`, `EmailMessage`, `MenuBar.tsx`, `storage.ts`, `FontSetting.tsx`, `ContactDialog.tsx`, `utils/dates.ts`, `useRemoteContacts.ts`, `rules.ts`, `useSenderPhoto.ts`, `dependencies`, `i18n/index.ts`, `SignaturesTab.tsx`, `useWritingLanguage.ts`, `useBlocklists.ts`, `MessageList.tsx`, `McpTab.tsx`, `AppIcon.tsx`, `MacSelect`, `SettingsModal.tsx`, `useBodyImage.ts`, `useMailSync.ts`, `backendAvailable`, `useCloseBehavior.ts`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `smtp_limit.rs`, `Delta`, `AccountRef`, `lib.rs`, `sync_folder`, `pop3.rs`, `crypt.rs`, `sync.rs`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._