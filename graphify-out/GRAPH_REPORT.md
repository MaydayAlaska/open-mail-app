# Graph Report - mail-linux  (2026-12-11)

## Corpus Check
- 51 files · ~61,691 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 2, .xml 2, .desktop 1)

## Summary
- 345 nodes · 629 edges · 18 communities (12 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `77d53669`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- App.tsx
- ComposeModal.tsx
- csp
- build-tauri
- with
- sfIcons.ts
- ComposeModal.tsx
- compilerOptions
- com.loris.OpenMailApp.yml
- Open Mail App
- default.json
- pnpm-workspace.yaml
- mail-linux

## God Nodes (most connected - your core abstractions)
1. `react` - 26 edges
2. `MailboxId` - 20 edges
3. `EmailMessage` - 18 edges
4. `MacSelect()` - 18 edges
5. `MailSettings` - 16 edges
6. `lucide-react` - 16 edges
7. `App()` - 15 edges
8. `compilerOptions` - 15 edges
9. `MailAccount` - 14 edges
10. `SettingsModal()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Architettura SOLID` --references--> `MailSettings`  [INFERRED]
  README.md → src/components/SettingsModal.tsx
- `Architettura SOLID` --references--> `ContextMenuEntry`  [INFERRED]
  README.md → src/components/ContextMenu.tsx
- `Architettura SOLID` --references--> `EmailMessage`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `MailboxItem`  [INFERRED]
  README.md → src/types.ts
- `Architettura SOLID` --references--> `MailAccount`  [INFERRED]
  README.md → src/components/AddAccountModal.tsx

## Import Cycles
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/SignaturesTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/McpTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/AppearanceAndComposeTabs.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/GeneralTab.tsx -> src/components/SettingsModal.tsx`
- 2-file cycle: `src/components/SettingsModal.tsx -> src/components/settings/UpdatesTab.tsx -> src/components/SettingsModal.tsx`

## Communities (18 total, 6 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (34): dependencies, @fontsource-variable/inter@^5.0.0, jszip@^3.10.2, lucide-react@^0.460.0, react@^18.3.1, react-dom@^18.3.1, @tabler/icons-react@^3.57.0, @tauri-apps/api@^2.2.0 (+26 more)

### Community 1 - "App.tsx"
Cohesion: 0.10
Nodes (38): react, App(), ContextMenu(), ContextMenuEntry, ContextMenuProps, FLAG_COLORS, MessageList(), MessageListProps (+30 more)

### Community 2 - "ComposeModal.tsx"
Cohesion: 0.10
Nodes (33): AccountsTab(), ComposeTab(), FontsTab(), TabProps, ViewerTab(), GeneralTab(), GeneralTabProps, McpTab() (+25 more)

### Community 3 - "csp"
Cohesion: 0.07
Nodes (27): app, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist (+19 more)

### Community 4 - "build-tauri"
Cohesion: 0.06
Nodes (37): needs, permissions, runs-on, strategy, if, needs, permissions, runs-on (+29 more)

### Community 5 - "with"
Cohesion: 0.10
Nodes (26): steps, steps, steps, GH_TOKEN, GITHUB_TOKEN, PLATFORM, RELEASE_ID, TARGET (+18 more)

### Community 7 - "ComposeModal.tsx"
Cohesion: 0.13
Nodes (24): Architettura SOLID, lucide-react, AddAccountModal(), AddAccountModalProps, MailAccount, PROVIDERS, ComposeFormatBar(), ComposeFormatBarProps (+16 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+9 more)

### Community 9 - "com.loris.OpenMailApp.yml"
Cohesion: 0.14
Nodes (13): app-id, command, finish-args, modules, build-commands, buildsystem, name, sources (+5 more)

### Community 11 - "Open Mail App"
Cohesion: 0.20
Nodes (9): Avvio in sviluppo, Build produzione, Funzionalità principali, Open Mail App, Pacchetto Font (`.zip` o file singolo), Pacchetto Icone (`.zip`), Pattern GoF & Struttura Modulare, Regole per i Pacchetti Personalizzati (`.zip`) (+1 more)

### Community 12 - "default.json"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 13 - "pnpm-workspace.yaml"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAgeExclude, onlyBuiltDependencies

## Knowledge Gaps
- **1 isolated node(s):** `mail-linux`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 157 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.tsx` to `package.json`, `ComposeModal.tsx`, `ComposeModal.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **What connects `mail-linux` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07207207207207207 - nodes in this community are weakly interconnected._
- **Why does `MailboxId` connect `App.tsx` to `ComposeModal.tsx`, `sfIcons.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1038961038961039 - nodes in this community are weakly interconnected._
- **Why does `Architettura SOLID` connect `ComposeModal.tsx` to `App.tsx`, `ComposeModal.tsx`, `Open Mail App`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `ComposeModal.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1024390243902439 - nodes in this community are weakly interconnected._