import type { MailSettings } from '../components/SettingsModal';

/** Impostazioni iniziali neutre: nessun account, nessuna firma, nessun dato personale. */
export const DEFAULT_SETTINGS: MailSettings = {
  checkFrequency: 'auto',
  followUpSuggestions: true,
  mailDrop: true,
  boldUnread: true,
  smartAddresses: true,
  previewLines: 2,
  newestOnTop: true,
  messageFont: 'SF Pro / Inter',
  monoFont: 'SF Mono / Menlo',
  useMonoForPlain: false,
  colorQuotedText: true,
  composeFormat: 'rtf',
  undoSendDelay: '10s',
  linkPreviews: true,
  theme: 'system',
  windowControlsStyle: 'apple',
  iconPack: 'lucide',
  customIcons: {},
  includeBetaUpdates: true,
  signatures: [],
  defaultSignatureMode: 'none',
  signatureUseDefaultFont: false,
  signatureBeforeQuote: true,
  mcpServers: [
    {
      id: 'mcp-local',
      name: 'Assistente IA Locale',
      transport: 'http',
      endpoint: 'http://localhost:3100/mcp',
      command: 'npx',
      args: '',
      enabled: false,
    },
  ],
};
