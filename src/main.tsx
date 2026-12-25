// Prima di tutto: nel browser di sviluppo prende il posto di Tauri.
import './utils/devBridge';
import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/inter';
import './styles/mail.css';
import './styles/ui27.css';
import App from './App';
import { MessageWindow, OpenedWindow } from './components/MessageWindow';
import { initVibrancy } from './utils/vibrancy';

declare global {
  interface Window {
    /** Impostato nelle finestre che mostrano un solo messaggio. */
    __OPEN_MESSAGE__?: OpenedWindow;
  }
}

initVibrancy();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {window.__OPEN_MESSAGE__ ? <MessageWindow data={window.__OPEN_MESSAGE__} /> : <App />}
  </React.StrictMode>
);
