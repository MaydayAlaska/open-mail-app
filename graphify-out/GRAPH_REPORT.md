# Graph Report - open-mail-app  (2026-12-19)

## Corpus Check
- 203 files · ~152,671 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2048 nodes · 5254 edges · 102 communities (91 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ece30715`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- parse_message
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
- http
- mail-linux
- sfIcons.ts
- sync.rs
- fake_imap.py
- env
- prova
- build-tauri
- .parse
- updater.rs
- checksums
- imap.sh
- oauth.rs
- MailApp
- Open Mail App
- useExtendedCommands
- ComposeModal.tsx
- release-cleanup.yml
- mailBackend.ts
- html.rs
- AccountAssistant
- invite.rs
- ComposeModal
- smtp_limit.rs
- Delta
- react
- desktop.rs
- useExtendedCommands.ts
- AccountRef
- SettingsModal.tsx
- pop3.rs
- MailAccount
- lib.rs
- XOauth2
- attachment_parts
- EmailMessage
- @tauri-apps/api
- tauri.macos.conf.json
- App.tsx
- mcp.rs
- extras.rs
- MenuBar.tsx
- storage.ts
- MailState
- pgp.rs
- vibrancy.ts
- useDesktop.ts
- ThreadMessage.tsx
- sync_folder
- useUpdater.ts
- linux.rs
- FontSetting.tsx
- providers.ts
- message.json
- rules.ts
- link.rs
- desktop_extras.rs
- useMailSync.ts
- contents
- jobs
- organize
- install.sh
- Endpoint
- 0.0.24b
- 0.0.10b
- 0.0.12b
- 0.0.20b
- 0.0.25b
- AppIcon
- useOutbox.ts
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- replyWithAttachments
- threadKeys
- 0.0.11b
- 0.0.13b
- 0.0.21b
- 0.0.8b

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 111 edges
2. `react` - 89 edges
3. `Store` - 85 edges
4. `EmailMessage` - 55 edges
5. `AppIcon()` - 55 edges
6. `backendAvailable()` - 52 edges
7. `MailSettings` - 51 edges
8. `call()` - 47 edges
9. `MailState` - 45 edges
10. `MailAccount` - 43 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx

## Import Cycles
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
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

## Communities (102 total, 11 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (39): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0 (+31 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "parse_message"
Cohesion: 0.14
Nodes (19): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), images_in_the_text_travel_as_related_parts_and_come_back() (+11 more)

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
Nodes (21): angled(), ATTACHMENT_LIMIT, attachment_part(), classifies_folders_by_name(), classify_mailbox(), compose(), content(), entry() (+13 more)

### Community 11 - "CHANGELOG.md"
Cohesion: 0.22
Nodes (8): 0.0.17b, 0.0.19b, 0.0.22b, 0.0.23b, Account, Generale, Messaggi, Messaggi

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "http"
Cohesion: 0.20
Nodes (16): answer(), endpoint(), event_answer(), http(), http_keeps_the_session_and_reads_event_streams(), initialize(), initialized(), is_local() (+8 more)

### Community 20 - "sync.rs"
Cohesion: 0.17
Nodes (33): imap_login(), append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds, delete() (+25 more)

### Community 21 - "fake_imap.py"
Cohesion: 0.15
Nodes (7): accept(), args(), Box, serve(), uids(), accept(), serve()

### Community 22 - "env"
Cohesion: 0.14
Nodes (22): steps, steps, steps, ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM (+14 more)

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

### Community 27 - "checksums"
Cohesion: 0.29
Nodes (7): if, needs, permissions, runs-on, checksums, attestations, id-token

### Community 29 - "oauth.rs"
Cohesion: 0.06
Nodes (36): KEY_ENTRY, MAGIC, Vault, oauth_cancel(), oauth_reopen(), store_password(), access_token(), ACTIVE (+28 more)

### Community 30 - "MailApp"
Cohesion: 0.08
Nodes (44): errorText(), handleWindowControl(), MailApp(), addContact(), composeFrom(), confirmEmpty(), deleteFolder(), dropDraft() (+36 more)

### Community 31 - "Open Mail App"
Cohesion: 0.07
Nodes (29): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura (+21 more)

### Community 32 - "useExtendedCommands"
Cohesion: 0.12
Nodes (15): emit(), errorText(), useExtendedCommands(), find(), openInWindow(), priority(), readAloud(), redirect() (+7 more)

### Community 33 - "ComposeModal.tsx"
Cohesion: 0.12
Nodes (26): handleAttachFiles(), ComposeModalProps, QUICK_EMOJIS, MailSignature, useSizeLimit(), beforeCaret(), useSubstitutions(), Attachment (+18 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.10
Nodes (47): RFC-5322, sameMessage(), useMailActions(), account(), attachmentPreview(), call(), cancelOauth(), cancelOutbox() (+39 more)

### Community 36 - "html.rs"
Cohesion: 0.13
Nodes (24): sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_body() (+16 more)

### Community 37 - "AccountAssistant"
Cohesion: 0.12
Nodes (20): announce(), removeAccount(), AccountAssistant(), handleCancelOauth(), handleCreate(), handleOpenUrl(), handleReopenOauth(), isArubaFreeAddress() (+12 more)

### Community 38 - "invite.rs"
Cohesion: 0.16
Nodes (18): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, date(), event(), ICS (+10 more)

### Community 39 - "ComposeModal"
Cohesion: 0.06
Nodes (45): ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), payload(), storeDraft(), triggerSend(), laterOptions() (+37 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.12
Nodes (26): host_key(), tls_connector(), bad_replies_are_refused(), CACHE, cache_key(), cached(), conversation_with_a_server(), DEFAULT_LIMIT (+18 more)

### Community 43 - "Delta"
Cohesion: 0.24
Nodes (19): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), rewrite() (+11 more)

### Community 44 - "react"
Cohesion: 0.19
Nodes (11): react, CATEGORY_HELP, ExtendedDialogs(), typing(), plain(), QuickOpenDialog(), RelatedDialog(), SourceDialog() (+3 more)

### Community 45 - "desktop.rs"
Cohesion: 0.14
Nodes (18): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+10 more)

### Community 46 - "useExtendedCommands.ts"
Cohesion: 0.15
Nodes (21): ExtendedDialog, MessageList(), Prompt, PromptDialog(), Params, Place, same(), useHistory() (+13 more)

### Community 47 - "AccountRef"
Cohesion: 0.31
Nodes (11): AccountRef, add_message(), emit(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync() (+3 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.09
Nodes (30): OpenedWindow, OnboardingProps, ComposeTab(), FontsTab(), TabProps, ViewerTab(), McpTab(), addServer() (+22 more)

### Community 49 - "pop3.rs"
Cohesion: 0.14
Nodes (8): MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox, Session, sync(), TIMEOUT

### Community 50 - "MailAccount"
Cohesion: 0.16
Nodes (17): ActivityDialog(), describe(), Check, ConnectionDialog(), DocDialog(), MenuDialogs(), MenuDialogsProps, PreviousRecipientsDialog() (+9 more)

### Community 51 - "lib.rs"
Cohesion: 0.11
Nodes (22): Content, dispatch_outbox(), mail_content(), mail_load(), mail_outbox(), mail_outbox_cancel(), mail_outbox_retry(), mail_preview() (+14 more)

### Community 53 - "attachment_parts"
Cohesion: 0.23
Nodes (11): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), attachment_parts(), can_open(), hand_over(), is_invisible(), mail_attachment() (+3 more)

### Community 54 - "EmailMessage"
Cohesion: 0.14
Nodes (26): MessageHeader(), Props, ListDetails, MessageListProps, SearchBarProps, SearchToken, UseMailActionsParams, inSmart() (+18 more)

### Community 55 - "@tauri-apps/api"
Cohesion: 0.21
Nodes (12): @tauri-apps/api, runTest(), Choice, useCloseBehavior(), closeWindow(), hideToTray(), markTrayNewMail(), onCloseRequested() (+4 more)

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "App.tsx"
Cohesion: 0.09
Nodes (37): NO_ICONS, ContextMenu(), ContextMenuEntry, ContextMenuProps, Props, FavoritesBar(), MenuDialog, BoxOption (+29 more)

### Community 58 - "mcp.rs"
Cohesion: 0.16
Nodes (11): a_server_error_is_not_a_success(), command_line(), commands_are_shown_whole(), MAX_RESPONSE, mcp_stdio_tools(), PROTOCOL, quoted_arguments_stay_together(), split_args() (+3 more)

### Community 59 - "extras.rs"
Cohesion: 0.24
Nodes (11): contacts_fetch(), invite_reply(), oauth_login(), open_protected(), Opened, pgp_open(), sanitize_html(), deliver() (+3 more)

### Community 60 - "MenuBar.tsx"
Cohesion: 0.06
Nodes (53): FLAG_COLORS, HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps (+45 more)

### Community 61 - "storage.ts"
Cohesion: 0.32
Nodes (12): hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile(), emptyProfile(), inTauri() (+4 more)

### Community 62 - "MailState"
Cohesion: 0.23
Nodes (5): mail_forget_password(), MailState, mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 63 - "pgp.rs"
Cohesion: 0.14
Nodes (21): pgp_round_trip(), address(), an_unverified_key_is_used_only_when_it_is_the_only_one(), armored(), choose_key(), decrypt(), encrypted_block(), find() (+13 more)

### Community 64 - "vibrancy.ts"
Cohesion: 0.48
Nodes (5): ThemePreference, useTheme(), active(), initVibrancy(), syncWindowTheme()

### Community 65 - "useDesktop.ts"
Cohesion: 0.36
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 66 - "ThreadMessage.tsx"
Cohesion: 0.05
Nodes (54): AttachmentArea(), entries(), events(), AttachmentPreviews, canPreview(), copyPicture(), Icon(), isImage() (+46 more)

### Community 67 - "sync_folder"
Cohesion: 0.36
Nodes (11): ImapSession, Folder, folder_op(), leaf_name(), list_folders(), rebuild(), refresh_destination(), refresh_folders() (+3 more)

### Community 68 - "useUpdater.ts"
Cohesion: 0.17
Nodes (14): UpdateActions(), UpdateCard(), Options, UpdatePhase, useUpdater(), canInstallUpdates(), installUpdate(), restartToUpdate() (+6 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "FontSetting.tsx"
Cohesion: 0.05
Nodes (62): resetAllData(), AppIconProps, BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize() (+54 more)

### Community 71 - "providers.ts"
Cohesion: 0.21
Nodes (9): AppPasswordGuide(), AppPasswordGuideProps, OAuthWaitingView(), OAuthWaitingViewProps, AdminConsentGuide, AppPasswordGuide, OAuthGuide, ProviderConfig (+1 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "rules.ts"
Cohesion: 0.15
Nodes (17): ConditionsEditor(), AddressList(), JunkTab(), Props, RulesTab(), add(), save(), update() (+9 more)

### Community 74 - "link.rs"
Cohesion: 0.24
Nodes (6): ask(), allowed(), is_plain_http(), only_plain_http_asks_for_confirmation(), only_web_addresses_are_allowed(), open_link()

### Community 75 - "desktop_extras.rs"
Cohesion: 0.23
Nodes (4): enable_spell_checking(), open_message_window(), speak(), stop_speaking()

### Community 76 - "useMailSync.ts"
Cohesion: 0.35
Nodes (10): applyDelta(), connectionKey(), errorText(), INTERVALS_MS, localFields(), useMailSync(), listenMail(), loadMail() (+2 more)

### Community 77 - "contents"
Cohesion: 0.22
Nodes (9): permissions, needs, uses, with, cleanup, contents, release_id, tag (+1 more)

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): jobs, plan, publish, matrix, outputs, runs-on, needs, permissions (+1 more)

### Community 79 - "organize"
Cohesion: 0.53
Nodes (4): organize(), count(), junkClassifier(), words()

### Community 81 - "Endpoint"
Cohesion: 0.20
Nodes (15): Check, check(), mail_diagnose(), mail_test_connection(), build_message(), builds_outgoing_message_and_rejects_bad_input(), Endpoint, live_smtp_roundtrip() (+7 more)

### Community 82 - "0.0.24b"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 83 - "0.0.10b"
Cohesion: 0.29
Nodes (7): 0.0.10b, Aspetto, Correzioni, Lettura, Menu, Posta, Scrittura

### Community 84 - "0.0.12b"
Cohesion: 0.40
Nodes (5): 0.0.12b, Aspetto, Impostazioni, Lettura, Linux

### Community 85 - "0.0.20b"
Cohesion: 0.40
Nodes (5): 0.0.20b, Area di notifica, Barra laterale, Finestre e allegati, Menu del clic destro

### Community 86 - "0.0.25b"
Cohesion: 0.67
Nodes (3): 0.0.25b, Account, Messaggi

### Community 87 - "AppIcon"
Cohesion: 0.08
Nodes (39): Architettura SOLID, AccountAssistantProps, AddAccountModal(), AddAccountModalProps, ARUBA_FREE_SERVERS, MailAccount, POP_SERVERS, REMOVE_AFTER (+31 more)

### Community 88 - "useOutbox.ts"
Cohesion: 0.60
Nodes (4): useOutbox(), listenOutbox(), loadOutbox(), OutboxItem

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

### Community 95 - "replyWithAttachments"
Cohesion: 1.00
Nodes (3): replyWithAttachments(), load(), withFiles()

### Community 97 - "threadKeys"
Cohesion: 0.67
Nodes (3): threadKeys(), node(), own()

### Community 98 - "0.0.11b"
Cohesion: 0.67
Nodes (3): 0.0.11b, Aggiornamenti, Correzioni

### Community 99 - "0.0.13b"
Cohesion: 0.67
Nodes (3): 0.0.13b, Aggiornamenti, Pacchetti personalizzati

### Community 100 - "0.0.21b"
Cohesion: 0.67
Nodes (3): 0.0.21b, Messaggi e interfaccia, Ricezione e sincronizzazione

### Community 101 - "0.0.8b"
Cohesion: 0.67
Nodes (3): 0.0.8b, Novità, Sicurezza

## Knowledge Gaps
- **9 isolated node(s):** `TAG`, `mail-linux`, `Windows`, `RFC-5322`, `Create` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 544 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `Open Mail App`, `ComposeModal.tsx`, `AccountAssistant`, `ComposeModal`, `useExtendedCommands.ts`, `SettingsModal.tsx`, `MailAccount`, `EmailMessage`, `@tauri-apps/api`, `App.tsx`, `MenuBar.tsx`, `vibrancy.ts`, `useDesktop.ts`, `ThreadMessage.tsx`, `useUpdater.ts`, `FontSetting.tsx`, `providers.ts`, `rules.ts`, `useMailSync.ts`, `AppIcon`, `useOutbox.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `TAG`, `mail-linux`, `Windows` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.054078014184397165 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `sync.rs`, `oauth.rs`, `Delta`, `desktop.rs`, `pop3.rs`, `lib.rs`, `MailState`, `sync_folder`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `parse_message` be split into smaller, more focused modules?**
  _Cohesion score 0.13852813852813853 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `package.json`, `useExtendedCommands`, `mailBackend.ts`, `AccountAssistant`, `ComposeModal`, `react`, `useExtendedCommands.ts`, `SettingsModal.tsx`, `MailAccount`, `EmailMessage`, `@tauri-apps/api`, `App.tsx`, `MenuBar.tsx`, `storage.ts`, `vibrancy.ts`, `useDesktop.ts`, `ThreadMessage.tsx`, `useUpdater.ts`, `FontSetting.tsx`, `rules.ts`, `useMailSync.ts`, `organize`, `AppIcon`, `useOutbox.ts`, `threadKeys`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._