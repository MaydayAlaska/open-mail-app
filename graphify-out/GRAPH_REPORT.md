# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 243 files · ~173,671 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2474 nodes · 6296 edges · 144 communities (127 shown, 17 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 134 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e60bfef6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- sender_check.rs
- csp
- create-release
- with
- unsubscribe.rs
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
- crypt.rs
- MailApp
- blocklist.rs
- recipientSuggestions.ts
- AddAccountModal.tsx
- release-cleanup.yml
- mailBackend.ts
- html.rs
- @tauri-apps/api
- avatar.rs
- AttachmentArea.tsx
- smtp_limit.rs
- Delta
- storage.ts
- desktop.rs
- bridge.rs
- dates.ts
- extras.rs
- MailState
- SignaturesTab.tsx
- lib.rs
- smtp_transport
- useMenuCommands
- react
- smtp_limit.rs
- tauri.macos.conf.json
- types.ts
- attachment_parts
- XOauth2
- useMenuBar.ts
- MailAccount
- Regole per le IA che lavorano su Open Mail App
- blocklist_sync
- FindBar.tsx
- 0.0.34b
- parse_message
- attachments.ts
- MailboxId
- linux.rs
- FontSetting.tsx
- code.rs
- message.json
- ThreadMessage.tsx
- pop3.rs
- 0.0.29b
- ContactsSettings.tsx
- contents
- jobs
- invite.rs
- install.sh
- rules.ts
- AppIcon
- 0.0.10b
- 0.0.12b
- 0.0.20b
- App.tsx
- compose
- ComposeModal
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- looks
- SettingsModal.tsx
- useExtendedCommands
- README.md
- contacts.rs
- EmailMessage
- useNewsletters
- MessageExtras.tsx
- dependencies
- events
- useUpdater.ts
- SignaturesTab
- 0.0.26b
- 0.0.21b
- MailState
- spam.ts
- useBlocklists.ts
- Doubt
- HtmlBody.tsx
- install
- 0.0.32b
- main.tsx
- utf7.rs
- inspect_link
- serve
- sync.rs
- backendAvailable
- Vault
- useSafePaste
- ComposeModal.tsx
- organize
- startup.rs
- from_page
- profile.rs
- invoke
- mod.rs
- help.ts
- pdf.ts
- useDesktop.ts
- message_ops.rs
- scripts
- vite.config.ts
- SignaturesTab
- renderMarkdownToHtml
- TemplatesTab
- senderTrust
- 0.0.11b
- 0.0.28b

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 132 edges
2. `react` - 108 edges
3. `Store` - 85 edges
4. `EmailMessage` - 83 edges
5. `backendAvailable()` - 66 edges
6. `MailSettings` - 57 edges
7. `call()` - 57 edges
8. `AppIcon()` - 57 edges
9. `MailboxId` - 46 edges
10. `MailState` - 45 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx

## Import Cycles
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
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

## Communities (144 total, 17 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.16
Nodes (16): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, vite@^6.0.1, @vitejs/plugin-react@^4.3.4 (+8 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "sender_check.rs"
Cohesion: 0.10
Nodes (31): archive(), check_sender(), CLAIMS, COMPANIES, COUNTERS, doubt(), EVERYWHERE, explain() (+23 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (34): app, macOSPrivateApi, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl (+26 more)

### Community 4 - "create-release"
Cohesion: 0.29
Nodes (7): if, outputs, permissions, runs-on, create-release, release_id, version

### Community 5 - "with"
Cohesion: 0.12
Nodes (16): with, args, cache, key, name, node-version, path, persist-credentials (+8 more)

### Community 6 - "unsubscribe.rs"
Cohesion: 0.24
Nodes (8): accepted(), one_click(), only_plain_https_is_accepted(), only_the_declared_header_counts(), public(), public_v4(), the_local_network_is_refused(), unsubscribe()

### Community 7 - "Store"
Cohesion: 0.07
Nodes (17): RemoteAttachment, RemoteMessage, Item, inbox(), an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY (+9 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.05
Nodes (21): angled(), ATTACHMENT_LIMIT, attachment_part(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), classifies_folders_by_name(), classify_mailbox() (+13 more)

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
Cohesion: 0.05
Nodes (52): Url, enable_spell_checking(), open_message_window(), speak(), stop_speaking(), pgp_round_trip(), a_server_error_is_not_a_success(), answer() (+44 more)

### Community 20 - "sync.rs"
Cohesion: 0.31
Nodes (24): append(), append_many(), capabilities(), Creds, delete(), destination(), expunge(), failed() (+16 more)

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
Cohesion: 0.14
Nodes (16): blocklist_set_key(), a_password_only_goes_to_its_servers(), calendar_text(), entry(), find_password(), forget_password(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted() (+8 more)

### Community 26 - "updater.rs"
Cohesion: 0.05
Nodes (54): ask(), appimage_entries_are_removed(), command(), open(), outside(), allowed(), is_plain_http(), only_plain_http_asks_for_confirmation() (+46 more)

### Community 27 - "contents"
Cohesion: 0.22
Nodes (9): permissions, permissions, publish, attestations, contents, id-token, needs, permissions (+1 more)

### Community 30 - "MailApp"
Cohesion: 0.07
Nodes (47): errorText(), handleWindowControl(), MailApp(), addContact(), announce(), composeFrom(), confirmEmpty(), deleteFolder() (+39 more)

### Community 31 - "blocklist.rs"
Cohesion: 0.10
Nodes (18): download(), entry(), fetch(), file_of(), FLOOR, Format, Csv, Domains (+10 more)

### Community 32 - "recipientSuggestions.ts"
Cohesion: 0.19
Nodes (19): RecipientInput(), RecipientInputProps, useRecipientSuggest(), close(), onKeyDown(), pick(), parseAddress(), addressAt() (+11 more)

### Community 33 - "AddAccountModal.tsx"
Cohesion: 0.08
Nodes (23): handleLink(), AccountAssistant(), handleCancelOauth(), handleOpenUrl(), handleReopenOauth(), AppPasswordGuide(), AppPasswordGuideProps, link() (+15 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.08
Nodes (54): RFC-5322, dropDraft(), handleAttachment(), handleSaveDraft(), handleSend(), importInto(), runDiagnosis(), sameMessage() (+46 more)

### Community 36 - "html.rs"
Cohesion: 0.13
Nodes (24): base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_body() (+16 more)

### Community 37 - "@tauri-apps/api"
Cohesion: 0.24
Nodes (13): @tauri-apps/api, useAutostart(), set(), Choice, useCloseBehavior(), autostartEnabled(), closeWindow(), hideToTray() (+5 more)

### Community 38 - "avatar.rs"
Cohesion: 0.16
Nodes (15): accepts_only_small_images(), clear_photos(), data_url(), download(), folder(), fresh(), gravatar(), GRAVATAR_TTL (+7 more)

### Community 39 - "AttachmentArea.tsx"
Cohesion: 0.22
Nodes (11): AttachmentArea(), entries(), canPreview(), copyPicture(), Icon(), isImage(), Preview(), ContextMenu() (+3 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.13
Nodes (23): access_token(), ACTIVE, ActiveSession, allowed(), CACHE, callback(), cancel(), cancel_active_session() (+15 more)

### Community 43 - "Delta"
Cohesion: 0.23
Nodes (19): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+11 more)

### Community 44 - "storage.ts"
Cohesion: 0.26
Nodes (14): usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile(), emptyProfile() (+6 more)

### Community 45 - "desktop.rs"
Cohesion: 0.17
Nodes (17): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+9 more)

### Community 46 - "bridge.rs"
Cohesion: 0.10
Nodes (10): BLOCKED, Call, EVENTS, MAX_BODY, MAX_HEAD, new_token(), ORIGIN, PORT (+2 more)

### Community 47 - "dates.ts"
Cohesion: 0.58
Nodes (9): daysBetween(), fullDate(), headerDate(), isToday(), listDateTime(), listLabel(), parse(), startOfDay() (+1 more)

### Community 48 - "extras.rs"
Cohesion: 0.15
Nodes (13): Check, check(), check_signed(), contacts_fetch(), invite_reply(), mail_diagnose(), open_protected(), Opened (+5 more)

### Community 49 - "MailState"
Cohesion: 0.34
Nodes (10): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+2 more)

### Community 50 - "SignaturesTab.tsx"
Cohesion: 0.18
Nodes (17): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+9 more)

### Community 51 - "lib.rs"
Cohesion: 0.14
Nodes (12): dispatch_outbox(), mail_outbox_cancel(), mail_outbox_retry(), mail_queue(), menu_strip(), prefer_movable_window(), PREVIEW_LIMIT, private_folders() (+4 more)

### Community 52 - "smtp_transport"
Cohesion: 0.25
Nodes (9): mail_test_connection(), Endpoint, live_smtp_roundtrip(), redirect(), resent(), send_mail(), smtp_transport(), test_imap() (+1 more)

### Community 53 - "useMenuCommands"
Cohesion: 0.12
Nodes (22): compose(), exec(), useMenuCommands(), goTo(), stepBox(), stepUnread(), capitalize(), Direction (+14 more)

### Community 54 - "react"
Cohesion: 0.15
Nodes (20): react, CATEGORY_BOXES, ICONS, Params, Place, same(), useHistory(), CATEGORIES (+12 more)

### Community 55 - "smtp_limit.rs"
Cohesion: 0.12
Nodes (25): host_key(), bad_replies_are_refused(), CACHE, cache_key(), cached(), conversation_with_a_server(), DEFAULT_LIMIT, ehlo() (+17 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "types.ts"
Cohesion: 0.09
Nodes (35): RFC-8058, Props, FavoritesBar(), MenuDialog, BoxOption, PrefTab, SidebarProps, IconPack (+27 more)

### Community 58 - "attachment_parts"
Cohesion: 0.23
Nodes (11): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), attachment_parts(), can_open(), hand_over(), is_invisible(), mail_attachment() (+3 more)

### Community 60 - "useMenuBar.ts"
Cohesion: 0.10
Nodes (32): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode (+24 more)

### Community 61 - "MailAccount"
Cohesion: 0.13
Nodes (19): ActivityDialog(), describe(), Check, ConnectionDialog(), MenuDialogs(), MenuDialogsProps, NewslettersDialog(), NewslettersProps (+11 more)

### Community 62 - "Regole per le IA che lavorano su Open Mail App"
Cohesion: 0.22
Nodes (8): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura

### Community 63 - "blocklist_sync"
Cohesion: 0.18
Nodes (9): blocklist_status(), blocklist_sync(), Blocklists, Entries, Loaded, now(), saved(), Status (+1 more)

### Community 64 - "FindBar.tsx"
Cohesion: 0.36
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 65 - "0.0.34b"
Cohesion: 0.67
Nodes (3): 0.0.34b, Correzioni, Novità

### Community 66 - "parse_message"
Cohesion: 0.16
Nodes (16): addr_list(), attachment_kind(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type(), listed_parts() (+8 more)

### Community 67 - "attachments.ts"
Cohesion: 0.18
Nodes (16): handleAttachFiles(), useSizeLimit(), ATTACHMENT_LIMIT, attachmentType(), decodedSize(), formatBytes(), fromFile(), fromRemote() (+8 more)

### Community 68 - "MailboxId"
Cohesion: 0.16
Nodes (12): DocDialog(), CATEGORY_HELP, ExtendedDialog, ExtendedDialogs(), typing(), plain(), QuickOpenDialog(), RelatedDialog() (+4 more)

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

### Community 73 - "ThreadMessage.tsx"
Cohesion: 0.11
Nodes (27): AttachmentPreviews, ContentSchemeButton(), Props, CopyCodeButton(), MessageServices, MessageViewerProps, MessageWindow(), Prompt (+19 more)

### Community 74 - "pop3.rs"
Cohesion: 0.14
Nodes (11): tls_connector(), live_pop(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session (+3 more)

### Community 75 - "0.0.29b"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "ContactsSettings.tsx"
Cohesion: 0.16
Nodes (15): removeAccount(), resetAllData(), handleCreate(), isArubaFreeAddress(), ContactsSettings(), update(), clearPhotos(), fetchContacts() (+7 more)

### Community 77 - "contents"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 79 - "invite.rs"
Cohesion: 0.26
Nodes (14): parse(), date(), event(), ICS, Invite, mail_address(), parse(), property() (+6 more)

### Community 81 - "rules.ts"
Cohesion: 0.11
Nodes (32): ConditionsEditor(), MessageListProps, Props, RulePreview(), AddressList(), JunkTab(), Props, RulesTab() (+24 more)

### Community 82 - "AppIcon"
Cohesion: 0.08
Nodes (40): Architettura SOLID, AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, POP_SERVERS, REMOVE_AFTER, RemoveAfter (+32 more)

### Community 83 - "0.0.10b"
Cohesion: 0.29
Nodes (7): 0.0.10b, Aspetto, Correzioni, Lettura, Menu, Posta, Scrittura

### Community 84 - "0.0.12b"
Cohesion: 0.40
Nodes (5): 0.0.12b, Aspetto, Impostazioni, Lettura, Linux

### Community 85 - "0.0.20b"
Cohesion: 0.40
Nodes (5): 0.0.20b, Area di notifica, Barra laterale, Finestre e allegati, Menu del clic destro

### Community 86 - "App.tsx"
Cohesion: 0.06
Nodes (39): NO_ICONS, MailAccount, Props, OpenedWindow, OnboardingResult, SignaturesTabProps, DEMO_ACCOUNTS, DEMO_MESSAGES (+31 more)

### Community 87 - "compose"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 88 - "ComposeModal"
Cohesion: 0.13
Nodes (11): ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), insertTemplate(), payload(), storeDraft(), triggerSend() (+3 more)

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

### Community 95 - "looks"
Cohesion: 0.24
Nodes (14): Contact, is_mixed(), is_named(), is_shared(), label_of(), learn_senders(), looks(), owned() (+6 more)

### Community 96 - "SettingsModal.tsx"
Cohesion: 0.09
Nodes (29): OnboardingProps, ComposeTab(), FontsTab(), TabProps, ViewerTab(), McpTab(), addServer(), patchServer() (+21 more)

### Community 97 - "useExtendedCommands"
Cohesion: 0.11
Nodes (15): emit(), errorText(), useExtendedCommands(), find(), openInWindow(), priority(), redirect(), redirectMessage() (+7 more)

### Community 98 - "README.md"
Cohesion: 0.12
Nodes (16): Avvio in sviluppo, Build produzione, Composizione e impostazioni, Funzionalità principali, Installazione dal tar.gz, Limiti noti, Pacchetto Font (`.zip` o file singolo), Pacchetto Icone (`.zip`) (+8 more)

### Community 99 - "contacts.rs"
Cohesion: 0.21
Nodes (10): Book, Contact, fetch(), MAX_LINKED, MAX_RESPONSE, Photo, photo(), Inline (+2 more)

### Community 100 - "EmailMessage"
Cohesion: 0.22
Nodes (9): MessageHeader(), Props, SenderAvatar(), PhotoBackend, SenderPhotoRules, SenderPhotos, useSenderPhoto(), HeaderField (+1 more)

### Community 103 - "MessageExtras.tsx"
Cohesion: 0.33
Nodes (9): errorText(), InviteCard(), answer(), ProtectedBar(), run(), OpenedMessage, describeSignature(), inviteDate() (+1 more)

### Community 104 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0 (+5 more)

### Community 106 - "useUpdater.ts"
Cohesion: 0.15
Nodes (17): UpdatesTab(), UpdatesTabProps, UpdateActions(), UpdateCard(), Options, UpdatePhase, Updater, useUpdater() (+9 more)

### Community 107 - "SignaturesTab"
Cohesion: 0.67
Nodes (3): 0.0.31b, Barra dei menu, Correzioni

### Community 108 - "0.0.26b"
Cohesion: 0.67
Nodes (3): 0.0.26b, Correzioni, Finestra

### Community 109 - "0.0.21b"
Cohesion: 0.67
Nodes (3): 0.0.21b, Messaggi e interfaccia, Ricezione e sincronizzazione

### Community 110 - "MailState"
Cohesion: 0.18
Nodes (10): Content, mail_content(), mail_forget_password(), mail_load(), mail_outbox(), mail_preview(), mail_store_warning(), MailState (+2 more)

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "useBlocklists.ts"
Cohesion: 0.23
Nodes (9): KeyField(), SecurityTab(), when(), Blocklists, useBlocklists(), blocklistSetKey(), BlocklistStatus, blocklistStatus() (+1 more)

### Community 113 - "Doubt"
Cohesion: 0.20
Nodes (10): Doubt, Imitates, Mixed, NotFrom, OtherAddress, OtherPlace, Private, SaysOther (+2 more)

### Community 114 - "HtmlBody.tsx"
Cohesion: 0.20
Nodes (14): darken(), flip(), HtmlBody(), wire(), light(), page(), parse(), policy() (+6 more)

### Community 115 - "install"
Cohesion: 0.29
Nodes (4): Callback, install(), call(), invoke()

### Community 116 - "0.0.32b"
Cohesion: 0.33
Nodes (6): 0.0.32b, Composizione, Messaggi, Modelli e regole, Pacchetti icone, Sicurezza

### Community 117 - "main.tsx"
Cohesion: 0.24
Nodes (7): App(), ThemePreference, useTheme(), Window, active(), initVibrancy(), syncWindowTheme()

### Community 118 - "utf7.rs"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 119 - "inspect_link"
Cohesion: 0.28
Nodes (8): a_link_that_names_another_place_is_seen(), clean(), host(), inspect_link(), lies(), LinkReport, links_lose_what_follows_people(), target()

### Community 120 - "serve"
Cohesion: 0.39
Nodes (5): Bridge, headers(), reply(), serve(), stream_events()

### Community 121 - "sync.rs"
Cohesion: 0.14
Nodes (25): imap_login(), ImapSession, BATCH, COMMAND_TIMEOUT, deleting_a_folder_takes_its_children_first(), DOWNLOAD_LIMIT, fetch_uids(), flags_of() (+17 more)

### Community 122 - "backendAvailable"
Cohesion: 0.11
Nodes (21): runTest(), readAloud(), useLoginCode(), useOutbox(), useSenderLearning(), backendAvailable(), findCode(), learnSenders() (+13 more)

### Community 124 - "useSafePaste"
Cohesion: 0.27
Nodes (9): isImageFile(), MAX_BODY_IMAGE_BYTES, naturalWidth(), useBodyImage(), useSafePaste(), imageIn(), insert(), onDrop() (+1 more)

### Community 125 - "ComposeModal.tsx"
Cohesion: 0.22
Nodes (13): Props, TemplatePicker(), ComposeModalProps, QUICK_EMOJIS, MailSignature, beforeCaret(), useSubstitutions(), REPLACEMENTS (+5 more)

### Community 126 - "organize"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 127 - "startup.rs"
Cohesion: 0.26
Nodes (8): ARG, ATTEMPTS, autostart_enabled(), autostart_set(), open_window(), PAUSE, supported(), wants_hidden()

### Community 128 - "from_page"
Cohesion: 0.50
Nodes (5): from_page(), Head, only_the_dev_page_gets_in(), parse_head(), same_token()

### Community 129 - "profile.rs"
Cohesion: 0.30
Nodes (7): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write()

### Community 130 - "invoke"
Cohesion: 1.00
Nodes (3): Answer, failure(), invoke()

### Community 131 - "mod.rs"
Cohesion: 0.27
Nodes (9): hide_to_tray(), init(), OPEN_LABEL, PLAIN, quit_app(), QUIT_LABEL, show(), tray_new_mail() (+1 more)

### Community 132 - "help.ts"
Cohesion: 0.31
Nodes (7): DocDialogProps, releaseNotes(), TOPICS, Block, plain(), Section, sections()

### Community 133 - "pdf.ts"
Cohesion: 0.28
Nodes (7): pdfjs-dist@^6.5.438, pdfjs-dist, asset(), PDF_MAX_PAGES, PDF_MAX_PREVIEWS, pdfjs(), renderPdf()

### Community 134 - "useDesktop.ts"
Cohesion: 0.36
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 135 - "message_ops.rs"
Cohesion: 0.48
Nodes (3): mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 136 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, bridge, build, dev, start, tauri

### Community 138 - "SignaturesTab"
Cohesion: 0.70
Nodes (5): SignaturesTab(), addSignature(), removeSignature(), update(), updateSig()

### Community 139 - "renderMarkdownToHtml"
Cohesion: 0.60
Nodes (4): escapeHtml(), renderMarkdownToHtml(), formatInline(), formatText()

### Community 140 - "TemplatesTab"
Cohesion: 0.83
Nodes (4): TemplatesTab(), add(), save(), update()

### Community 142 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 143 - "0.0.28b"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

## Knowledge Gaps
- **25 isolated node(s):** `TAG`, `Imitates`, `Mixed`, `NotFrom`, `OtherAddress` (+20 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 670 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `recipientSuggestions.ts`, `AddAccountModal.tsx`, `@tauri-apps/api`, `AttachmentArea.tsx`, `storage.ts`, `SignaturesTab.tsx`, `types.ts`, `useMenuBar.ts`, `MailAccount`, `FindBar.tsx`, `attachments.ts`, `MailboxId`, `FontSetting.tsx`, `ThreadMessage.tsx`, `ContactsSettings.tsx`, `rules.ts`, `AppIcon`, `App.tsx`, `SettingsModal.tsx`, `EmailMessage`, `MessageExtras.tsx`, `dependencies`, `useUpdater.ts`, `useBlocklists.ts`, `HtmlBody.tsx`, `main.tsx`, `backendAvailable`, `useSafePaste`, `ComposeModal.tsx`, `help.ts`, `useDesktop.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **What connects `TAG`, `Imitates`, `Mixed` to the rest of the system?**
  _25 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.10420168067226891 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `recipientSuggestions.ts`, `AddAccountModal.tsx`, `mailBackend.ts`, `@tauri-apps/api`, `AttachmentArea.tsx`, `storage.ts`, `useMenuCommands`, `react`, `types.ts`, `useMenuBar.ts`, `MailAccount`, `MailboxId`, `FontSetting.tsx`, `ThreadMessage.tsx`, `ContactsSettings.tsx`, `rules.ts`, `AppIcon`, `App.tsx`, `ComposeModal`, `SettingsModal.tsx`, `useExtendedCommands`, `useNewsletters`, `useUpdater.ts`, `useBlocklists.ts`, `main.tsx`, `backendAvailable`, `useDesktop.ts`, `senderTrust`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `EmailMessage` connect `rules.ts` to `recipientSuggestions.ts`, `mailBackend.ts`, `react`, `types.ts`, `MailAccount`, `MailboxId`, `ThreadMessage.tsx`, `AppIcon`, `App.tsx`, `SettingsModal.tsx`, `EmailMessage`, `MessageExtras.tsx`, `backendAvailable`, `organize`, `useDesktop.ts`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._