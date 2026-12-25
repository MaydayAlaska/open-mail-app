# Graph Report - open-mail-app  (2026-12-25)

## Corpus Check
- 230 files · ~166,231 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .desktop 3, .xml 3, (none) 2)

## Summary
- 2288 nodes · 5877 edges · 123 communities (110 shown, 13 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 117 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f261e075`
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
- oauth.rs
- MailApp
- MenuDialogs.tsx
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
- SignaturesTab.tsx
- SettingsModal.tsx
- parse_message
- MacSelect.tsx
- lib.rs
- extras.rs
- addressKey
- AppIcon
- MailState
- tauri.macos.conf.json
- types.ts
- attachment_parts
- XOauth2
- useMenuCommands.ts
- update_install
- Endpoint
- Delta
- link.rs
- useDesktop.ts
- attachments.ts
- ExtendedDialogs.tsx
- MessageWindow.tsx
- linux.rs
- MailSettings
- code.rs
- message.json
- compose
- McpTab.tsx
- 0.0.29b
- Vault
- contents
- jobs
- crypt.rs
- install.sh
- rules.ts
- ComposeModal
- 0.0.10b
- 0.0.12b
- 0.0.20b
- dependencies
- compose
- ComposeModal.tsx
- 0.0.14b
- 0.0.15b
- 0.0.16b
- 0.0.18b
- 0.0.22
- 0.0.9b
- desktop_extras.rs
- SettingsModal.tsx
- backendAvailable
- vite.config.ts
- 0.0.13b
- dates.ts
- useMailSync.ts
- scripts
- useNewsletters.ts
- events
- useUpdater.ts
- SignaturesTab
- external.rs
- 0.0.21b
- GeneralTab.tsx
- spam.ts
- XOauth2
- vibrancy.ts
- utf7.rs
- useSafePaste.ts
- 0.0.32b
- App.tsx
- SignaturesTab
- renderMarkdownToHtml
- TemplatesTab
- threadKeys
- pdfjs-dist

## God Nodes (most connected - your core abstractions)
1. `MailApp()` - 129 edges
2. `react` - 103 edges
3. `Store` - 85 edges
4. `EmailMessage` - 80 edges
5. `backendAvailable()` - 62 edges
6. `MailSettings` - 56 edges
7. `AppIcon()` - 55 edges
8. `call()` - 52 edges
9. `MailboxId` - 45 edges
10. `MailState` - 45 edges

## Surprising Connections (you probably didn't know these)
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx
- `Architettura SOLID` --references--> `MacSelect()`  [INFERRED]
  README.md → src/components/MacSelect.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts

## Import Cycles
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
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/mail.rs -> src-tauri/src/sender_check.rs -> src-tauri/src/lib.rs`

## Communities (123 total, 13 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.18
Nodes (14): description, devDependencies, @tauri-apps/cli@^2.2.0, @types/react@^18.3.12, @types/react-dom@^18.3.5, typescript@^5.6.3, @vitejs/plugin-react@^4.3.4, name (+6 more)

### Community 1 - "release.yml"
Cohesion: 0.18
Nodes (9): env, TAG, name, on, push, permissions, tags, publish-release.sh script (+1 more)

### Community 2 - "sender_check.rs"
Cohesion: 0.07
Nodes (59): a_link_that_names_another_place_is_seen(), archive(), check_sender(), CLAIMS, clean(), COMPANIES, Contact, COUNTERS (+51 more)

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
Cohesion: 0.07
Nodes (32): FILE, keeps_the_format_of_earlier_versions(), KEY, profile_load(), profile_save(), read(), write(), ARG (+24 more)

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
Nodes (17): ATTACHMENT_LIMIT, attachment_part(), classifies_folders_by_name(), classify_mailbox(), INLINE_LIMIT, KEYRING_SERVICE, live_smtp_roundtrip(), text_header! (+9 more)

### Community 11 - "CHANGELOG.md"
Cohesion: 0.10
Nodes (20): 0.0.11b, 0.0.17b, 0.0.19b, 0.0.22b, 0.0.23b, 0.0.25b, 0.0.26b, 0.0.27b (+12 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "mcp.rs"
Cohesion: 0.07
Nodes (47): pgp_round_trip(), a_server_error_is_not_a_success(), answer(), command_line(), commands_are_shown_whole(), endpoint(), event_answer(), http() (+39 more)

### Community 20 - "sync.rs"
Cohesion: 0.17
Nodes (35): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+27 more)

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
Cohesion: 0.23
Nodes (9): check_signed(), a_password_only_goes_to_its_servers(), internal_keyring_entries_are_never_sent(), is_multipart_encrypted(), password_for(), read_password(), Sealed, signed_boundary() (+1 more)

### Community 26 - "updater.rs"
Cohesion: 0.11
Nodes (28): an_older_version_is_refused(), another_appimage_is_left_alone(), Asset, digest_must_match(), download(), download_saves_only_the_expected_file(), DOWNLOADS, fetch_signature() (+20 more)

### Community 27 - "contents"
Cohesion: 0.22
Nodes (9): permissions, permissions, publish, attestations, contents, id-token, needs, permissions (+1 more)

### Community 29 - "oauth.rs"
Cohesion: 0.11
Nodes (27): oauth_cancel(), oauth_login(), oauth_reopen(), access_token(), ACTIVE, ActiveSession, allowed(), CACHE (+19 more)

### Community 30 - "MailApp"
Cohesion: 0.06
Nodes (57): App(), errorText(), handleWindowControl(), MailApp(), composeFrom(), confirmEmpty(), deleteFolder(), deleteRow() (+49 more)

### Community 31 - "MenuDialogs.tsx"
Cohesion: 0.06
Nodes (43): Graphify, Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, Struttura, Avvio in sviluppo (+35 more)

### Community 32 - "recipientSuggestions.ts"
Cohesion: 0.19
Nodes (19): RecipientInput(), RecipientInputProps, useRecipientSuggest(), close(), onKeyDown(), pick(), parseAddress(), addressAt() (+11 more)

### Community 33 - "AddAccountModal.tsx"
Cohesion: 0.07
Nodes (45): announce(), removeAccount(), resetAllData(), AccountAssistant(), handleCancelOauth(), handleCreate(), handleOpenUrl(), handleReopenOauth() (+37 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.07
Nodes (28): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+20 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.10
Nodes (49): RFC-5322, sameMessage(), useMailActions(), UseMailActionsParams, account(), attachmentPreview(), call(), cancelOauth() (+41 more)

### Community 36 - "html.rs"
Cohesion: 0.12
Nodes (26): sanitize_html(), sanitize_signature(), base(), body_builder(), decode_data_image(), drafts_reopen_with_their_images_but_without_remote_ones(), drops_the_document_title(), editing_variant_cannot_load_or_cover_anything() (+18 more)

### Community 37 - "@tauri-apps/api"
Cohesion: 0.11
Nodes (23): @tauri-apps/api, Choice, Options, useCloseBehavior(), Shortcuts, typing(), useDesktop(), useShortcuts() (+15 more)

### Community 38 - "invite.rs"
Cohesion: 0.15
Nodes (19): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+11 more)

### Community 39 - "AttachmentArea.tsx"
Cohesion: 0.20
Nodes (12): AttachmentArea(), entries(), canPreview(), copyPicture(), Icon(), isImage(), Preview(), Props (+4 more)

### Community 40 - "smtp_limit.rs"
Cohesion: 0.07
Nodes (36): host_key(), tls_connector(), live_pop(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox (+28 more)

### Community 43 - "Delta"
Cohesion: 0.20
Nodes (18): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+10 more)

### Community 44 - "storage.ts"
Cohesion: 0.21
Nodes (16): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+8 more)

### Community 45 - "desktop.rs"
Cohesion: 0.13
Nodes (17): is_from_line(), Launch, launched(), mail_export(), mail_import(), mail_source(), MAX_FILE, mbox_round_trip() (+9 more)

### Community 46 - "ThreadMessage.tsx"
Cohesion: 0.09
Nodes (37): AttachmentPreviews, CopyCodeButton(), darken(), flip(), HtmlBody(), wire(), light(), page() (+29 more)

### Community 47 - "SignaturesTab.tsx"
Cohesion: 0.16
Nodes (18): exec(), Mode, SignatureEditor(), addImage(), addLink(), commit(), run(), SignatureEditorProps (+10 more)

### Community 48 - "SettingsModal.tsx"
Cohesion: 0.13
Nodes (18): ComposeFormatBar(), ComposeFormatBarProps, TemplatePicker(), MacSelect(), AccountsTab(), runDiagnosis(), ComposeTab(), FontsTab() (+10 more)

### Community 49 - "parse_message"
Cohesion: 0.37
Nodes (9): AccountRef, add_message(), mail_delete(), mail_folder(), mail_save_draft(), mail_set_flags(), mail_sync(), mail_transfer() (+1 more)

### Community 50 - "MacSelect.tsx"
Cohesion: 0.29
Nodes (5): MacSelectOption, MacSelectProps, OnboardingProps, OnboardingResult, Step

### Community 51 - "lib.rs"
Cohesion: 0.12
Nodes (20): Content, dispatch_outbox(), emit(), mail_attachment(), mail_content(), mail_load(), mail_outbox_cancel(), mail_outbox_retry() (+12 more)

### Community 52 - "extras.rs"
Cohesion: 0.18
Nodes (17): Check, check(), invite_reply(), mail_diagnose(), open_protected(), Opened, pgp_open(), deliver() (+9 more)

### Community 53 - "addressKey"
Cohesion: 0.14
Nodes (14): addContact(), useSenderCheck(), SenderTrust, senderTrust(), choose(), SenderTrustValue, checkSender(), previousRecipients() (+6 more)

### Community 54 - "AppIcon"
Cohesion: 0.07
Nodes (36): SOLID, Architettura SOLID, lucide-react, AppIcon(), AppIconProps, CustomIcons, ContentSchemeButton(), Props (+28 more)

### Community 55 - "MailState"
Cohesion: 0.23
Nodes (5): mail_forget_password(), MailState, mail_rebuild(), mail_redirect(), mail_strip_attachments()

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "types.ts"
Cohesion: 0.09
Nodes (32): RFC-8058, SidebarProps, IconPack, LUCIDE_MAP, SidebarIconProps, TABLER_MAP, Props, MAILBOXES (+24 more)

### Community 58 - "attachment_parts"
Cohesion: 0.24
Nodes (10): demo_attachment(), FILES, attachment_names_stay_inside_the_folder(), attachment_parts(), can_open(), hand_over(), is_invisible(), safe_name() (+2 more)

### Community 60 - "useMenuCommands.ts"
Cohesion: 0.06
Nodes (51): HelpSearchPanel(), row(), HelpSearchPanelProps, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, PrefTab (+43 more)

### Community 61 - "update_install"
Cohesion: 0.16
Nodes (16): appimage_is_replaced_in_place(), binary_is_replaced_from_the_archive(), clean_leftovers(), leftovers_are_removed_and_the_app_stays(), remove_leftovers(), replace_appimage(), replace_bundle(), replace_from_tar() (+8 more)

### Community 62 - "Endpoint"
Cohesion: 0.15
Nodes (18): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+10 more)

### Community 63 - "Delta"
Cohesion: 0.34
Nodes (13): Delta, Folder, folder_op(), has_gmail_ext(), leaf_name(), list_folders(), rebuild(), refresh_destination() (+5 more)

### Community 64 - "link.rs"
Cohesion: 0.24
Nodes (6): ask(), allowed(), is_plain_http(), only_plain_http_asks_for_confirmation(), only_web_addresses_are_allowed(), open_link()

### Community 65 - "useDesktop.ts"
Cohesion: 0.67
Nodes (3): 0.0.8b, Novità, Sicurezza

### Community 66 - "attachments.ts"
Cohesion: 0.24
Nodes (13): Attachment, attachmentType(), formatBytes(), fromFile(), fromRemote(), readBase64(), emlAttachment(), mailSource() (+5 more)

### Community 67 - "ExtendedDialogs.tsx"
Cohesion: 0.16
Nodes (15): react, DocDialog(), CATEGORY_HELP, ExtendedDialog, ExtendedDialogs(), typing(), Props, BoxOption (+7 more)

### Community 68 - "MessageWindow.tsx"
Cohesion: 0.22
Nodes (10): MessageWindow(), link(), OpenedWindow, Prompt, PromptDialog(), useSafeLinks(), useUnsubscribe(), Window (+2 more)

### Community 69 - "linux.rs"
Cohesion: 0.09
Nodes (12): ICON, MailTray, mark_read(), mark_unread(), open(), pixmap(), show_icon(), create() (+4 more)

### Community 70 - "MailSettings"
Cohesion: 0.07
Nodes (52): BUILTINS, FontPackageSample(), FontSetting(), upload(), FontSettingProps, fontSize(), sample(), BUILTINS (+44 more)

### Community 71 - "code.rs"
Cohesion: 0.22
Nodes (14): before(), CALLED, candidates(), find(), find_code(), finds_the_code_to_sign_in(), is_word_start(), leaves_other_numbers_alone() (+6 more)

### Community 72 - "message.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 73 - "compose"
Cohesion: 0.20
Nodes (10): angled(), build_message(), build_stored_copy(), builds_outgoing_message_and_rejects_bad_input(), compose(), content(), images_in_the_text_travel_as_related_parts_and_come_back(), OutgoingAttachment (+2 more)

### Community 74 - "McpTab.tsx"
Cohesion: 0.22
Nodes (11): McpTab(), addServer(), patchServer(), removeServer(), runTest(), updateServers(), McpTabProps, McpServerConfig (+3 more)

### Community 75 - "0.0.29b"
Cohesion: 0.67
Nodes (3): 0.0.29b, Correzioni, Messaggi

### Community 76 - "Vault"
Cohesion: 0.19
Nodes (6): Vault, entry(), find_password(), forget_password(), seal_password(), store_password()

### Community 77 - "contents"
Cohesion: 0.29
Nodes (7): needs, uses, with, cleanup, release_id, tag, permissions

### Community 78 - "jobs"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, jobs, checksums, plan, matrix, outputs (+1 more)

### Community 81 - "rules.ts"
Cohesion: 0.13
Nodes (27): ConditionsEditor(), MessageListProps, SearchBarProps, SearchToken, Props, RulePreview(), SettingsModalProps, SmartMailboxDialog() (+19 more)

### Community 82 - "ComposeModal"
Cohesion: 0.15
Nodes (10): ComposeModal(), bodyHtml(), bodyText(), handleToolbarMouseDown(), insertTemplate(), payload(), storeDraft(), triggerSend() (+2 more)

### Community 83 - "0.0.10b"
Cohesion: 0.29
Nodes (7): 0.0.10b, Aspetto, Correzioni, Lettura, Menu, Posta, Scrittura

### Community 84 - "0.0.12b"
Cohesion: 0.40
Nodes (5): 0.0.12b, Aspetto, Impostazioni, Lettura, Linux

### Community 85 - "0.0.20b"
Cohesion: 0.40
Nodes (5): 0.0.20b, Area di notifica, Barra laterale, Finestre e allegati, Menu del clic destro

### Community 86 - "dependencies"
Cohesion: 0.17
Nodes (12): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^1.91.0, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.58.0, @tauri-apps/api@^2.2.0 (+4 more)

### Community 87 - "compose"
Cohesion: 0.18
Nodes (11): ALL, GH_TOKEN, GITHUB_TOKEN, ONLY, PLATFORM, RELEASE_ID, TARGET, UPDATE_SIGNING_KEY (+3 more)

### Community 88 - "ComposeModal.tsx"
Cohesion: 0.15
Nodes (18): handleAttachFiles(), ComposeModalProps, QUICK_EMOJIS, MailSignature, useSizeLimit(), beforeCaret(), useSubstitutions(), ATTACHMENT_LIMIT (+10 more)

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

### Community 95 - "desktop_extras.rs"
Cohesion: 0.25
Nodes (4): enable_spell_checking(), open_message_window(), speak(), stop_speaking()

### Community 96 - "SettingsModal.tsx"
Cohesion: 0.16
Nodes (13): Props, TabProps, Props, Props, APP_VERSION, KEYWORDS, MailSettings, TABS (+5 more)

### Community 97 - "backendAvailable"
Cohesion: 0.10
Nodes (27): remind(), emit(), errorText(), useExtendedCommands(), find(), openInWindow(), priority(), readAloud() (+19 more)

### Community 98 - "vite.config.ts"
Cohesion: 0.25
Nodes (3): vite@^6.0.1, vite, pdfAssets()

### Community 99 - "0.0.13b"
Cohesion: 0.67
Nodes (3): 0.0.13b, Aggiornamenti, Pacchetti personalizzati

### Community 100 - "dates.ts"
Cohesion: 0.27
Nodes (13): MessageHeader(), Props, daysBetween(), fullDate(), headerDate(), isToday(), listDateTime(), listLabel() (+5 more)

### Community 101 - "useMailSync.ts"
Cohesion: 0.36
Nodes (9): applyDelta(), connectionKey(), errorText(), INTERVALS_MS, localFields(), Options, useMailSync(), listenMail() (+1 more)

### Community 103 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, start, tauri

### Community 104 - "useNewsletters.ts"
Cohesion: 0.27
Nodes (5): Actions, useNewsletters(), Newsletter, newsletters(), OUTSIDE

### Community 106 - "useUpdater.ts"
Cohesion: 0.24
Nodes (13): UpdatesTab(), UpdatesTabProps, UpdateActions(), UpdateCard(), Options, UpdatePhase, Updater, compareVersions() (+5 more)

### Community 107 - "SignaturesTab"
Cohesion: 0.67
Nodes (3): 0.0.31b, Barra dei menu, Correzioni

### Community 108 - "external.rs"
Cohesion: 0.36
Nodes (4): appimage_entries_are_removed(), command(), open(), outside()

### Community 109 - "0.0.21b"
Cohesion: 0.67
Nodes (3): 0.0.21b, Messaggi e interfaccia, Ricezione e sincronizzazione

### Community 110 - "GeneralTab.tsx"
Cohesion: 0.33
Nodes (4): GeneralTab(), GeneralTabProps, useAutostart(), set()

### Community 111 - "spam.ts"
Cohesion: 0.67
Nodes (3): 0.0.24b, Icone, Messaggi

### Community 112 - "XOauth2"
Cohesion: 0.67
Nodes (3): 0.0.28b, Account, Correzioni

### Community 113 - "vibrancy.ts"
Cohesion: 0.48
Nodes (5): ThemePreference, useTheme(), active(), initVibrancy(), syncWindowTheme()

### Community 114 - "utf7.rs"
Cohesion: 0.48
Nodes (6): ALPHABET, decode(), decode_run(), encode(), flush(), roundtrips_folder_names()

### Community 115 - "useSafePaste.ts"
Cohesion: 0.24
Nodes (11): isImageFile(), MAX_BODY_IMAGE_BYTES, naturalWidth(), useBodyImage(), useSafePaste(), imageIn(), insert(), onDrop() (+3 more)

### Community 116 - "0.0.32b"
Cohesion: 0.33
Nodes (6): 0.0.32b, Composizione, Messaggi, Modelli e regole, Pacchetti icone, Sicurezza

### Community 117 - "App.tsx"
Cohesion: 0.11
Nodes (22): NO_ICONS, SmartFolders(), TabBar(), DEMO_ACCOUNTS, DEMO_MESSAGES, DEMO_SIGNATURES, loadDemoFile(), useUiStyle() (+14 more)

### Community 118 - "SignaturesTab"
Cohesion: 0.70
Nodes (5): SignaturesTab(), addSignature(), removeSignature(), update(), updateSig()

### Community 119 - "renderMarkdownToHtml"
Cohesion: 0.60
Nodes (4): escapeHtml(), renderMarkdownToHtml(), formatInline(), formatText()

### Community 120 - "TemplatesTab"
Cohesion: 0.83
Nodes (4): TemplatesTab(), add(), save(), update()

### Community 121 - "threadKeys"
Cohesion: 0.67
Nodes (3): threadKeys(), node(), own()

### Community 122 - "pdfjs-dist"
Cohesion: 0.67
Nodes (3): pdfjs-dist@^6.5.438, pdfjs-dist, pdfjs()

## Knowledge Gaps
- **19 isolated node(s):** `Imitates`, `Mixed`, `SaysOther`, `NotFrom`, `Shows` (+14 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 601 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `ExtendedDialogs.tsx` to `package.json`, `MenuDialogs.tsx`, `recipientSuggestions.ts`, `AddAccountModal.tsx`, `mailBackend.ts`, `@tauri-apps/api`, `AttachmentArea.tsx`, `storage.ts`, `ThreadMessage.tsx`, `SignaturesTab.tsx`, `SettingsModal.tsx`, `MacSelect.tsx`, `addressKey`, `AppIcon`, `types.ts`, `useMenuCommands.ts`, `MessageWindow.tsx`, `MailSettings`, `McpTab.tsx`, `rules.ts`, `dependencies`, `ComposeModal.tsx`, `SettingsModal.tsx`, `backendAvailable`, `dates.ts`, `useMailSync.ts`, `useNewsletters.ts`, `useUpdater.ts`, `GeneralTab.tsx`, `vibrancy.ts`, `useSafePaste.ts`, `App.tsx`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **What connects `Imitates`, `Mixed`, `SaysOther` to the rest of the system?**
  _19 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `sender_check.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.06696428571428571 - nodes in this community are weakly interconnected._
- **Why does `MailApp()` connect `MailApp` to `MenuDialogs.tsx`, `recipientSuggestions.ts`, `AddAccountModal.tsx`, `mailBackend.ts`, `@tauri-apps/api`, `storage.ts`, `ThreadMessage.tsx`, `SettingsModal.tsx`, `addressKey`, `AppIcon`, `types.ts`, `useMenuCommands.ts`, `ExtendedDialogs.tsx`, `MessageWindow.tsx`, `MailSettings`, `rules.ts`, `ComposeModal`, `backendAvailable`, `useMailSync.ts`, `useNewsletters.ts`, `useUpdater.ts`, `vibrancy.ts`, `App.tsx`, `threadKeys`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `Open Mail App` connect `MenuDialogs.tsx` to `AppIcon`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._