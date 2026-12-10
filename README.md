# Open Mail App

Replica fedele per **Linux** dell'interfaccia grafica di **macOS Mail.app**, costruita con **Tauri v2 (Rust)**, **React**, **TypeScript** e **Vite**.

## Funzionalità principali
- **Layout a 3 colonne** (Sidebar, Lista messaggi, Viewer messaggio) fedele a macOS Mail.app
- **Toolbar unificata** con controlli segmentati, filtro non letti, ricerca live e toggle **Dark / Light Mode**
- **Finestra frameless** con controlli finestra macOS e supporto drag-region
- **Impostazioni** (`Generali`, `Account`, `Indesiderata`, `Font e colori`, `Vista`, `Composizione`, `Firme`, `Regole`, `Privacy`) accessibili dall'icona in basso a sinistra nella sidebar
- **Menu contestuali (click destro)** su messaggi e caselle della sidebar
- **Finestra Composizione** con barra formattazione attivabile

## Requisiti su Linux
- **Node.js** >= 18 e **npm**
- **Rust / Cargo**
- Dipendenze di sistema Tauri (`webkit2gtk-4.1`, `libgtk-3-dev`, `pkg-config`)

## Avvio in sviluppo
```bash
npm install
npm start
```

## Build produzione
```bash
npm run build
npm run tauri build
```
