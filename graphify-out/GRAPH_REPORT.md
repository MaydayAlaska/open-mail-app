# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 234 files · ~170,057 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2375 nodes · 6123 edges · 123 communities (110 shown, 13 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 123 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `29ed0080`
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
- crypt.rs
- MailApp
- blocklist.rs
- recipientSuggestions.ts
- AddAccountModal.tsx
- release-cleanup.yml
- mailBackend.ts
- html.rs
- @tauri-apps/api
- invite.rs
- AttachmentArea.tsx
- smtp_limit.rs
- Delta
- storage.ts
- desktop.rs
- ThreadMessage.tsx
- SignatureEditor.tsx
- pop3.rs
- MailState
- Doubt
- lib.rs
- Endpoint
- ComposeModal.tsx
- AppIcon
- smtp_limit.rs
- tauri.macos.conf.json
- types.ts
- attachment_parts
- XOauth2
- useMenuCommands.ts
- README.md
- Endpoint
- AppIcon
- FindBar.tsx
- useDesktop.ts
- replyRecipients.ts
- ExtendedDialogs.tsx
- MessageWindow.tsx
- linux.rs
- MailSettings
- code.rs
- message.json
- HtmlBody.tsx
- blocklist_sync
- 0.0.29b
- looks
- contents
- jobs
- unsubscribe.rs
- install.sh
- rules.ts
- addressKey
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
- TemplatesTab
- MailSettings
- backendAvailable
- desktop_extras.rs
- 0.0.13b
- dates.ts
- useNewsletters.ts
- store.rs
- MenuDialogs.tsx
- events
- useUpdater.ts
- SignaturesTab
- 0.0.26b
- 0.0.21b
- MailState
- spam.ts
- useBlocklists.ts
- sync_folder
- MessageExtras.tsx
- useBodyImage.ts
- 0.0.32b
- spam.ts
- demoSuspicious.ts
- EmailMessage
- GeneralTab.tsx
- threadKeys
- useLoginCode.ts

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 131 edges
2. `react` - 105 edges
3. `Store` - 85 edges
4. `EmailMessage` - 81 edges
5. `backendAvailable()` - 64 edges
6. `MailSettings` - 56 edges
7. `AppIcon()` - 55 edges
8. `call()` - 55 edges
9. `MailState` - 45 edges
10. `MailboxId` - 45 edges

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
- 4-file cycle: `src-tauri/src/invite.rs -> src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/mail.rs -> src-tauri/src/invite.rs`

## Communities (123 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (33): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0, description (+25 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "sender_check.rs"
Cohesion: 0.11
Nodes (25): a_link_that_names_another_place_is_seen(), check_sender(), CLAIMS, clean(), COMPANIES, COUNTERS, EVERYWHERE, explain() (+17 more)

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
Cohesion: 0.09
Nodes (10): RemoteMessage, inbox(), an_unreadable_message_is_not_a_missing_one(), contents_are_encrypted_on_disk(), job(), outbox_sends_once_and_only_when_due(), private_data_replaces_the_old_contacts_entry(), Store (+2 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 10 - "mail.rs"
Cohesion: 0.05
Nodes (20): angled(), ATTACHMENT_LIMIT, attachment_part(), build_message(), builds_outgoing_message_and_rejects_bad_input(), classifies_folders_by_name(), classify_mailbox(), compose() (+12 more)

### Community 11 - "CHANGELOG.md"
Cohesion: 0.09
Nodes (22): 0.0.11b, 0.0.17b, 0.0.19b, 0.0.22b, 0.0.23b, 0.0.25b, 0.0.27b, 0.0.28b (+14 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "mcp.rs"
Cohesion: 0.05
Nodes (54): ask(), check_signed(), allowed(), is_plain_http(), only_plain_http_asks_for_confirmation(), only_web_addresses_are_allowed(), open_link(), pgp_round_trip() (+46 more)

### Community 20 - "sync.rs"
Cohesion: 0.17
Nodes (33): append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds, delete(), destination() (+25 more)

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
Cohesion: 0.24
Nodes (9): mail_store_password(), a_password_only_goes_to_its_servers(), entry(), internal_keyring_entries_are_never_sent(), password_for(), read_password(), seal_password(), Sealed (+1 more)

### Community 26 - "updater.rs"
Cohesion: 0.07
Nodes (48): appimage_entries_are_removed(), command(), open(), outside(), an_older_version_is_refused(), another_appimage_is_left_alone(), appimage_is_replaced_in_place(), Asset (+40 more)

### Community 27 - "contents"
Cohesion: 0.22
Nodes (9): permissions, permissions, publish, attestations, contents, id-token, needs, permissions (+1 more)

### Community 29 - "crypt.rs"
Cohesion: 0.09
Nodes (9): KEY_ENTRY, MAGIC, Vault, ALPHABET, decode(), decode_run(), encode(), flush() (+1 more)

### Community 30 - "MailApp"
Cohesion: 0.06
Nodes (59): errorText(), handleWindowControl(), MailApp(), composeFrom(), confirmEmpty(), deleteFolder(), deleteRow(), deleteRows() (+51 more)

### Community 31 - "blocklist.rs"
Cohesion: 0.09
Nodes (19): download(), entry(), fetch(), file_of(), FLOOR, Format, Csv, Domains (+11 more)

### Community 32 - "recipientSuggestions.ts"
Cohesion: 0.23
Nodes (16): RecipientInput(), RecipientInputProps, useRecipientSuggest(), close(), onKeyDown(), pick(), addressAt(), addressesIn() (+8 more)

### Community 33 - "AddAccountModal.tsx"
Cohesion: 0.07
Nodes (40): AccountAssistant(), handleCancelOauth(), handleOpenUrl(), handleReopenOauth(), AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS (+32 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.09
Nodes (54): RFC-5322, handleCreate(), submit(), ContactsSettings(), update(), sameMessage(), useMailActions(), UseMailActionsParams (+46 more)

### Community 36 - "html.rs"
Cohesion: 0.13
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 37 - "@tauri-apps/api"
Cohesion: 0.12
Nodes (21): @tauri-apps/api, Choice, Options, useCloseBehavior(), Shortcuts, typing(), useDesktop(), useShortcuts() (+13 more)

### Community 38 - "invite.rs"
Cohesion: 0.12
Nodes (25): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), invite_reply(), open_protected() (+17 more)

### Community 39 - "AttachmentArea.tsx"
Cohesion: 0.13
Nodes (18): pdfjs-dist@^6.5.438, pdfjs-dist, AttachmentArea(), entries(), canPreview(), copyPicture(), Icon(), isImage() (+10 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.10
Nodes (29): oauth_cancel(), oauth_login(), oauth_reopen(), forget_password(), access_token(), ACTIVE, ActiveSession, allowed() (+21 more)

### Community 43 - "Delta"
Cohesion: 0.24
Nodes (19): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), rewrite() (+11 more)

### Community 44 - "storage.ts"
Cohesion: 0.21
Nodes (16): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+8 more)

### Community 45 - "desktop.rs"
Cohesion: 0.12
Nodes (18): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+10 more)

### Community 46 - "ThreadMessage.tsx"
Cohesion: 0.22
Nodes (12): AttachmentPreviews, ContentSchemeButton(), Props, CopyCodeButton(), MessageServices, MessageViewerProps, Props, SenderWarning() (+4 more)

### Community 47 - "SignatureEditor.tsx"
Cohesion: 0.15
Nodes (21): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+13 more)

### Community 48 - "pop3.rs"
Cohesion: 0.16
Nodes (9): MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session, sync(), test() (+1 more)

### Community 49 - "MailState"
Cohesion: 0.33
Nodes (11): AccountRef, add_message(), deliver(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+3 more)

### Community 50 - "Doubt"
Cohesion: 0.13
Nodes (22): archive(), Doubt, doubt(), Imitates, Mixed, NotFrom, OtherAddress, OtherPlace (+14 more)

### Community 51 - "lib.rs"
Cohesion: 0.11
Nodes (24): Content, dispatch_outbox(), emit(), keeps_sent_copy(), mail_attachment(), mail_content(), mail_load(), mail_outbox() (+16 more)

### Community 52 - "Endpoint"
Cohesion: 0.23
Nodes (12): Check, check(), mail_diagnose(), mail_test_connection(), Endpoint, imap_login(), live_smtp_roundtrip(), redirect() (+4 more)

### Community 53 - "ComposeModal.tsx"
Cohesion: 0.14
Nodes (22): handleAttachFiles(), useSizeLimit(), Attachment, ATTACHMENT_LIMIT, attachmentType(), decodedSize(), formatBytes(), fromFile() (+14 more)

### Community 54 - "AppIcon"
Cohesion: 0.10
Nodes (24): lucide-react@^1.91.0, lucide-react, AppIconProps, CustomIcons, ListDetails, MessageList(), MessageListProps, MessageViewer() (+16 more)

### Community 55 - "smtp_limit.rs"
Cohesion: 0.12
Nodes (26): host_key(), tls_connector(), bad_replies_are_refused(), CACHE, cache_key(), cached(), conversation_with_a_server(), DEFAULT_LIMIT (+18 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "types.ts"
Cohesion: 0.14
Nodes (22): RFC-8058, Props, BoxOption, SidebarProps, IconPack, LUCIDE_MAP, SidebarIconProps, TABLER_MAP (+14 more)

### Community 58 - "attachment_parts"
Cohesion: 0.20
Nodes (11): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), attachment_parts(), can_open(), hand_over(), is_invisible(), mail_preview() (+3 more)

### Community 60 - "useMenuCommands.ts"
Cohesion: 0.06
Nodes (54): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, PrefTab (+46 more)

### Community 61 - "README.md"
Cohesion: 0.08
Nodes (25): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura (+17 more)

### Community 62 - "Endpoint"
Cohesion: 0.13
Nodes (21): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), images_in_the_text_travel_as_related_parts_and_come_back() (+13 more)

### Community 63 - "AppIcon"
Cohesion: 0.12
Nodes (22): AppIcon(), ComposeFormatBar(), ComposeFormatBarProps, MacSelect(), MacSelectOption, MacSelectProps, AccountsTab(), runDiagnosis() (+14 more)

### Community 64 - "FindBar.tsx"
Cohesion: 0.36
Nodes (7): FindBar(), FindCommand, selection(), findRanges(), Highlighting, paint(), reveal()

### Community 65 - "useDesktop.ts"
Cohesion: 0.67
Nodes (3): 0.0.8b, Novità, Sicurezza

### Community 66 - "replyRecipients.ts"
Cohesion: 0.67
Nodes (3): address(), replyAllRecipients(), take()

### Community 67 - "ExtendedDialogs.tsx"
Cohesion: 0.13
Nodes (16): DocDialog(), DocDialogProps, CATEGORY_HELP, ExtendedDialog, ExtendedDialogs(), typing(), plain(), QuickOpenDialog() (+8 more)

### Community 68 - "MessageWindow.tsx"
Cohesion: 0.15
Nodes (16): App(), MessageWindow(), OpenedWindow, Prompt, PromptDialog(), useSafeLinks(), ThemePreference, useTheme() (+8 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "MailSettings"
Cohesion: 0.07
Nodes (50): BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize(), sample(), BUILTINS (+42 more)

### Community 71 - "code.rs"
Cohesion: 0.22
Nodes (14): before(), CALLED, candidates(), find(), find_code(), finds_the_code_to_sign_in(), is_word_start(), leaves_other_numbers_alone() (+6 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "HtmlBody.tsx"
Cohesion: 0.19
Nodes (15): darken(), flip(), HtmlBody(), wire(), light(), page(), parse(), policy() (+7 more)

### Community 74 - "blocklist_sync"
Cohesion: 0.15
Nodes (12): blocklist_set_key(), blocklist_status(), blocklist_sync(), Blocklists, Entries, Loaded, now(), saved() (+4 more)

### Community 75 - "0.0.29b"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "looks"
Cohesion: 0.24
Nodes (14): Contact, is_mixed(), is_named(), is_shared(), label_of(), learn_senders(), looks(), owned() (+6 more)

### Community 77 - "contents"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 79 - "unsubscribe.rs"
Cohesion: 0.24
Nodes (8): accepted(), one_click(), only_plain_https_is_accepted(), only_the_declared_header_counts(), public(), public_v4(), the_local_network_is_refused(), unsubscribe()

### Community 81 - "rules.ts"
Cohesion: 0.17
Nodes (19): react, ConditionsEditor(), Props, RulePreview(), SmartMailboxDialog(), Actions, useApplyRule(), changed() (+11 more)

### Community 82 - "addressKey"
Cohesion: 0.11
Nodes (19): addContact(), organize(), useSenderCheck(), useSenderLearning(), SenderTrust, senderTrust(), choose(), checkSender() (+11 more)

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
Cohesion: 0.14
Nodes (17): resetAllData(), NO_ICONS, DEMO_ACCOUNTS, DEMO_MESSAGES, DEMO_SIGNATURES, loadDemoFile(), DEMO_SUSPICIOUS_MESSAGES, useUiStyle() (+9 more)

### Community 87 - "compose"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 88 - "ComposeModal"
Cohesion: 0.08
Nodes (29): Props, TemplatePicker(), ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), insertTemplate(), payload() (+21 more)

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

### Community 95 - "TemplatesTab"
Cohesion: 0.83
Nodes (4): TemplatesTab(), add(), save(), update()

### Community 96 - "MailSettings"
Cohesion: 0.12
Nodes (23): OnboardingProps, TabProps, McpTab(), addServer(), patchServer(), removeServer(), runTest(), updateServers() (+15 more)

### Community 97 - "backendAvailable"
Cohesion: 0.07
Nodes (38): announce(), remind(), removeAccount(), emit(), errorText(), Params, useExtendedCommands(), find() (+30 more)

### Community 98 - "desktop_extras.rs"
Cohesion: 0.23
Nodes (4): enable_spell_checking(), open_message_window(), speak(), stop_speaking()

### Community 99 - "0.0.13b"
Cohesion: 0.67
Nodes (3): 0.0.13b, Aggiornamenti, Pacchetti personalizzati

### Community 100 - "dates.ts"
Cohesion: 0.24
Nodes (14): MessageHeader(), Props, RelatedDialog(), daysBetween(), fullDate(), headerDate(), isToday(), listDateTime() (+6 more)

### Community 101 - "useNewsletters.ts"
Cohesion: 0.24
Nodes (6): NewslettersProps, Actions, useNewsletters(), Newsletter, newsletters(), OUTSIDE

### Community 103 - "store.rs"
Cohesion: 0.15
Nodes (5): bytes(), CACHE_VERSION, CANARY, Location, SEALED_COLUMNS

### Community 104 - "MenuDialogs.tsx"
Cohesion: 0.14
Nodes (19): ActivityDialog(), describe(), Check, ConnectionDialog(), MenuDialog, MenuDialogs(), MenuDialogsProps, NewslettersDialog() (+11 more)

### Community 106 - "useUpdater.ts"
Cohesion: 0.22
Nodes (14): UpdatesTab(), UpdatesTabProps, APP_VERSION, UpdateActions(), UpdateCard(), Options, UpdatePhase, Updater (+6 more)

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
Cohesion: 0.26
Nodes (5): mail_forget_password(), MailState, mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "useBlocklists.ts"
Cohesion: 0.29
Nodes (6): Blocklists, useBlocklists(), blocklistSetKey(), BlocklistStatus, blocklistStatus(), blocklistSync()

### Community 113 - "sync_folder"
Cohesion: 0.33
Nodes (13): ImapSession, Folder, folder_op(), gmail_categories(), has_gmail_ext(), leaf_name(), list_folders(), rebuild() (+5 more)

### Community 114 - "MessageExtras.tsx"
Cohesion: 0.33
Nodes (9): errorText(), InviteCard(), answer(), ProtectedBar(), run(), OpenedMessage, describeSignature(), inviteDate() (+1 more)

### Community 115 - "useBodyImage.ts"
Cohesion: 0.26
Nodes (10): isImageFile(), MAX_BODY_IMAGE_BYTES, naturalWidth(), useBodyImage(), useSafePaste(), imageIn(), insert(), onDrop() (+2 more)

### Community 116 - "0.0.32b"
Cohesion: 0.33
Nodes (6): 0.0.32b, Composizione, Messaggi, Modelli e regole, Pacchetti icone, Sicurezza

### Community 117 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 118 - "demoSuspicious.ts"
Cohesion: 0.25
Nodes (5): DEMO_BLOCKED_SENDERS, inbox, junk, Sample, statements

### Community 119 - "EmailMessage"
Cohesion: 0.19
Nodes (13): SearchBarProps, SearchToken, inSmart(), useMailFilter(), UseMailFilterParams, SelectionClickEvent, useMessageSelection(), UseMessageSelectionParams (+5 more)

### Community 120 - "GeneralTab.tsx"
Cohesion: 0.29
Nodes (6): GeneralTab(), GeneralTabProps, useAutostart(), set(), autostartEnabled(), setAutostart()

### Community 121 - "threadKeys"
Cohesion: 0.67
Nodes (3): threadKeys(), node(), own()

## Knowledge Gaps
- **22 isolated node(s):** `TAG`, `mail-linux`, `Domains`, `Links`, `Csv` (+17 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 630 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `rules.ts` to `package.json`, `recipientSuggestions.ts`, `AddAccountModal.tsx`, `mailBackend.ts`, `@tauri-apps/api`, `AttachmentArea.tsx`, `storage.ts`, `ThreadMessage.tsx`, `SignatureEditor.tsx`, `ComposeModal.tsx`, `AppIcon`, `types.ts`, `useMenuCommands.ts`, `AppIcon`, `FindBar.tsx`, `ExtendedDialogs.tsx`, `MessageWindow.tsx`, `MailSettings`, `HtmlBody.tsx`, `addressKey`, `App.tsx`, `ComposeModal`, `MailSettings`, `backendAvailable`, `dates.ts`, `useNewsletters.ts`, `MenuDialogs.tsx`, `useUpdater.ts`, `useBlocklists.ts`, `MessageExtras.tsx`, `useBodyImage.ts`, `EmailMessage`, `GeneralTab.tsx`, `useLoginCode.ts`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **What connects `TAG`, `mail-linux`, `Domains` to the rest of the system?**
  _22 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06612685560053981 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `AddAccountModal.tsx`, `mailBackend.ts`, `@tauri-apps/api`, `AttachmentArea.tsx`, `storage.ts`, `AppIcon`, `useMenuCommands.ts`, `AppIcon`, `ExtendedDialogs.tsx`, `MessageWindow.tsx`, `MailSettings`, `HtmlBody.tsx`, `rules.ts`, `addressKey`, `App.tsx`, `ComposeModal`, `backendAvailable`, `useNewsletters.ts`, `MenuDialogs.tsx`, `useUpdater.ts`, `useBlocklists.ts`, `EmailMessage`, `threadKeys`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.11264367816091954 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `sync.rs`, `crypt.rs`, `Delta`, `desktop.rs`, `pop3.rs`, `lib.rs`, `store.rs`, `MailState`, `sync_folder`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._