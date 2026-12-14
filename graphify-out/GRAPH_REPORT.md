# Graph Report - mail-linux  (2026-12-14)

## Corpus Check
- 111 files · ~106,724 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .xml 3, (none) 2, .desktop 2)

## Summary
- 1181 nodes · 3044 edges · 56 communities (45 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2d2116fc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- release.yml
- oauth.rs
- csp
- build-tauri
- with
- storage.ts
- Store
- compilerOptions
- com.loris.OpenMailApp.yml
- mail.rs
- Open Mail App
- default.json
- pnpm-workspace.yaml
- mcp.rs
- mail-linux
- sfIcons.ts
- sync.rs
- fake_imap.py
- steps
- tag
- include
- .parse
- env
- checksums
- imap.sh
- lib.rs
- App.tsx
- parse_message
- pgp.rs
- local.rs
- release-cleanup.yml
- mailBackend.ts
- html.rs
- AddAccountModal.tsx
- types.ts
- SettingsModal.tsx
- pop3.rs
- main.tsx
- store.rs
- invite.rs
- Vault
- useMailSync.ts
- RemoteMessage
- useMenuBar.ts
- crypt.rs
- XOauth2
- useDesktop.ts
- tauri.macos.conf.json
- spam.ts
- useOutbox.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 82 edges
2. `MailApp()` - 64 edges
3. `react` - 45 edges
4. `MailState` - 38 edges
5. `Delta` - 37 edges
6. `call()` - 34 edges
7. `EmailMessage` - 32 edges
8. `AccountRef` - 30 edges
9. `MailSettings` - 29 edges
10. `MacSelect()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  AGENTS.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx
- `Architettura SOLID` --references--> `MacSelect()`  [INFERRED]
  README.md → src/components/MacSelect.tsx
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx

## Import Cycles
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src-tauri/src/store.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs`
- 2-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`
- 3-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/lib.rs`
- 4-file cycle: `src-tauri/src/lib.rs -> src-tauri/src/sync.rs -> src-tauri/src/store.rs -> src-tauri/src/outbox.rs -> src-tauri/src/lib.rs`

## Communities (56 total, 11 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (35): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^0.460.0, pdfjs-dist@^6.5.438, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.57.0 (+27 more)

### Community 1 - "release.yml"
Cohesion: 0.40
Nodes (4): env, TAG, name, permissions

### Community 2 - "oauth.rs"
Cohesion: 0.19
Nodes (19): oauth_login(), access_token(), allowed(), CACHE, callback(), challenge(), forget(), Grant (+11 more)

### Community 3 - "csp"
Cohesion: 0.06
Nodes (34): app, macOSPrivateApi, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl (+26 more)

### Community 4 - "build-tauri"
Cohesion: 0.22
Nodes (9): needs, permissions, runs-on, permissions, permissions, build-tauri, attestations, contents (+1 more)

### Community 5 - "with"
Cohesion: 0.18
Nodes (11): with, args, cache, node-version, persist-credentials, ref, releaseId, subject-path (+3 more)

### Community 6 - "storage.ts"
Cohesion: 0.21
Nodes (16): DEFAULT_SETTINGS, usePersistedProfile(), hasPrivate(), mergePrivate(), PRIVATE_KEYS, privatePart(), publicPart(), clearProfile() (+8 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.13
Nodes (14): app-id, appstream-compose, command, finish-args, modules, build-commands, buildsystem, name (+6 more)

### Community 10 - "mail.rs"
Cohesion: 0.06
Nodes (20): angled(), ATTACHMENT_LIMIT, build_message(), builds_outgoing_message_and_rejects_bad_input(), classifies_folders_by_name(), classify_mailbox(), compose(), content() (+12 more)

### Community 11 - "Open Mail App"
Cohesion: 0.10
Nodes (19): Pacchetti personalizzati, Pattern GoF, Prima di dire che è finito, Rami e release, Regole per le IA che lavorano su Open Mail App, SOLID, Struttura, Avvio in sviluppo (+11 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

### Community 15 - "mcp.rs"
Cohesion: 0.11
Nodes (28): a_server_error_is_not_a_success(), answer(), command_line(), commands_are_shown_whole(), confirm(), endpoint(), event_answer(), http() (+20 more)

### Community 20 - "sync.rs"
Cohesion: 0.12
Nodes (51): imap_login(), ImapSession, append(), append_many(), BATCH, capabilities(), COMMAND_TIMEOUT, Creds (+43 more)

### Community 21 - "fake_imap.py"
Cohesion: 0.15
Nodes (7): accept(), args(), Box, serve(), uids(), accept(), serve()

### Community 22 - "steps"
Cohesion: 0.36
Nodes (9): steps, steps, steps, id, if, name, run, shell (+1 more)

### Community 23 - "tag"
Cohesion: 0.22
Nodes (9): tag, on, push, workflow_dispatch, tags, default, description, required (+1 more)

### Community 24 - "include"
Cohesion: 0.25
Nodes (8): strategy, bundle_args, os, platform, target, include, fail-fast, matrix

### Community 25 - ".parse"
Cohesion: 0.27
Nodes (7): a_password_only_goes_to_its_servers(), internal_keyring_entries_are_never_sent(), password_for(), read_password(), Sealed, signed_boundary(), signed_extra_parts()

### Community 26 - "env"
Cohesion: 0.29
Nodes (7): GH_TOKEN, GITHUB_TOKEN, PLATFORM, RELEASE_ID, TARGET, VITE_ENABLE_SF_SYMBOLS, env

### Community 27 - "checksums"
Cohesion: 0.22
Nodes (9): if, needs, runs-on, outputs, runs-on, jobs, checksums, create-release (+1 more)

### Community 29 - "lib.rs"
Cohesion: 0.05
Nodes (74): is_from_line(), Launch, launched(), mail_export(), mail_import(), MAX_FILE, mbox_round_trip(), only_mail_links_and_eml_files_are_opened() (+66 more)

### Community 30 - "App.tsx"
Cohesion: 0.09
Nodes (36): App(), errorText(), handleWindowControl(), MailApp(), AddAccountModal(), ContextMenu(), Onboarding(), Prompt (+28 more)

### Community 31 - "parse_message"
Cohesion: 0.16
Nodes (15): addr_list(), attachment_kind(), calendar_text(), content_type(), extract_attachments(), find_signature(), human_size(), inline_type() (+7 more)

### Community 32 - "pgp.rs"
Cohesion: 0.12
Nodes (22): check_signed(), pgp_round_trip(), address(), an_unverified_key_is_used_only_when_it_is_the_only_one(), armored(), choose_key(), decrypt(), encrypted_block() (+14 more)

### Community 33 - "local.rs"
Cohesion: 0.20
Nodes (17): append(), delete(), folder(), folder_op(), get(), next_id(), prepare(), raw() (+9 more)

### Community 34 - "release-cleanup.yml"
Cohesion: 0.10
Nodes (20): permissions, runs-on, steps, concurrency, group, GH_TOKEN, RELEASE_ID, TAG (+12 more)

### Community 35 - "mailBackend.ts"
Cohesion: 0.15
Nodes (33): sameMessage(), useMailActions(), UseMailActionsParams, account(), attachmentPdf(), call(), deleteMail(), diagnose() (+25 more)

### Community 36 - "html.rs"
Cohesion: 0.22
Nodes (9): sanitize_html(), base(), editing_variant_cannot_load_or_cover_anything(), embeds_inline_images(), for_editing(), for_reading(), HOSTILE, inline_images() (+1 more)

### Community 37 - "AddAccountModal.tsx"
Cohesion: 0.16
Nodes (16): AccountAssistant(), AccountAssistantProps, AddAccountModalProps, ARUBA_FREE_SERVERS, isArubaFreeAddress(), POP_SERVERS, PROVIDERS, REMOVE_AFTER (+8 more)

### Community 38 - "types.ts"
Cohesion: 0.07
Nodes (62): Architettura SOLID, lucide-react, react, ContextMenuEntry, ContextMenuProps, FLAG_COLORS, HtmlBody(), page() (+54 more)

### Community 39 - "SettingsModal.tsx"
Cohesion: 0.05
Nodes (78): MailAccount, ComposeFormatBar(), ComposeFormatBarProps, ComposeModal(), ComposeModalProps, laterOptions(), QUICK_EMOJIS, ConditionsEditor() (+70 more)

### Community 40 - "pop3.rs"
Cohesion: 0.13
Nodes (11): tls_connector(), inbox(), live_pop(), MAX_MESSAGE, Removal, AfterDays, Never, WhenRemovedFromInbox (+3 more)

### Community 43 - "main.tsx"
Cohesion: 0.31
Nodes (5): ThemePreference, useTheme(), active(), initVibrancy(), syncWindowTheme()

### Community 44 - "store.rs"
Cohesion: 0.13
Nodes (8): an_unreadable_message_is_not_a_missing_one(), bytes(), CACHE_VERSION, CANARY, job(), Location, outbox_sends_once_and_only_when_due(), SEALED_COLUMNS

### Community 45 - "invite.rs"
Cohesion: 0.10
Nodes (25): Contact, fetch(), MAX_RESPONSE, parse(), QUERY, contacts_fetch(), date(), event() (+17 more)

### Community 46 - "Vault"
Cohesion: 0.16
Nodes (8): Vault, mail_store_password(), entry(), find_password(), forget_password(), host_key(), seal_password(), store_password()

### Community 47 - "useMailSync.ts"
Cohesion: 0.39
Nodes (8): applyDelta(), errorText(), INTERVALS_MS, localFields(), Options, useMailSync(), listenMail(), loadMail()

### Community 48 - "RemoteMessage"
Cohesion: 0.22
Nodes (3): RemoteMessage, contents_are_encrypted_on_disk(), private_data_replaces_the_old_contacts_entry()

### Community 49 - "useMenuBar.ts"
Cohesion: 0.19
Nodes (18): @tauri-apps/api, MenuBar(), MenuBarProps, MenuPanel(), PanelProps, MenuNode, MENUS, inTauri() (+10 more)

### Community 55 - "useDesktop.ts"
Cohesion: 0.31
Nodes (7): Shortcuts, typing(), useDesktop(), useShortcuts(), LaunchTarget, setBadge(), takeLaunchTargets()

### Community 56 - "tauri.macos.conf.json"
Cohesion: 0.50
Nodes (3): app, windows, $schema

### Community 57 - "spam.ts"
Cohesion: 1.00
Nodes (3): count(), junkClassifier(), words()

### Community 61 - "useOutbox.ts"
Cohesion: 0.53
Nodes (5): useOutbox(), fullDate(), listenOutbox(), loadOutbox(), OutboxItem

## Knowledge Gaps
- **6 isolated node(s):** `mail-linux`, `Never`, `WhenRemovedFromInbox`, `Create`, `Delete` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 308 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `types.ts` to `package.json`, `mailBackend.ts`, `AddAccountModal.tsx`, `storage.ts`, `SettingsModal.tsx`, `main.tsx`, `useMailSync.ts`, `useMenuBar.ts`, `useDesktop.ts`, `useOutbox.ts`, `App.tsx`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **What connects `mail-linux`, `Never`, `WhenRemovedFromInbox` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06538461538461539 - nodes in this community are weakly interconnected._
- **Why does `Store` connect `Store` to `local.rs`, `pop3.rs`, `store.rs`, `Vault`, `RemoteMessage`, `sync.rs`, `lib.rs`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `csp` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `MailboxId` connect `types.ts` to `mailBackend.ts`, `sfIcons.ts`, `App.tsx`, `SettingsModal.tsx`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `Store` be split into smaller, more focused modules?**
  _Cohesion score 0.13012477718360071 - nodes in this community are weakly interconnected._