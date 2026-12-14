import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/inter';
import './styles/mail.css';
import './styles/ui27.css';
import App from './App';
import { initVibrancy } from './utils/vibrancy';

initVibrancy();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
