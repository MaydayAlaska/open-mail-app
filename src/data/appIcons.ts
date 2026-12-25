import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  AppWindow,
  Archive,
  ArchiveX,
  ArrowUp,
  AtSign,
  Bold,
  Bot,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ChevronsUpDown,
  CircleHelp,
  Clock,
  Eye,
  File,
  FileArchive,
  FileCode2,
  FileImage,
  FileText,
  Flag,
  Folder,
  FolderClosed,
  FolderInput,
  Forward,
  Glasses,
  Hand,
  ShieldAlert,
  Image,
  Italic,
  LayoutList,
  Link,
  List,
  ListFilter,
  Mail,
  MailCheck,
  Minus,
  Moon,
  MoreHorizontal,
  PanelLeft,
  Paperclip,
  Plus,
  RefreshCw,
  RemoveFormatting,
  Reply,
  ReplyAll,
  Search,
  Send,
  Settings,
  Settings2,
  Signature,
  LayoutTemplate,
  Smile,
  Square,
  SquarePen,
  Sun,
  Strikethrough,
  Trash2,
  Underline,
  User,
  X,
  XOctagon,
  type LucideIcon,
  Mails,
  UserRound,
  Users,
  ShoppingBag,
  Info,
  Megaphone,
  BookUser,
} from 'lucide-react';

/**
 * Tutte le icone dell'app, tranne quelle delle caselle nella barra laterale (le gestisce
 * `SidebarIcon`, per ogni set). Un'icona nuova si aggiunge qui e un pacchetto personalizzato
 * la può sostituire con il suo `id`.
 *
 * - `lucide`: l'icona di serie; `null` se in origine non era un'icona (il chiamante ne dà una).
 * - `fallback`: l'`id` (anche di una casella) da usare se il pacchetto non ha questa icona.
 */
export interface AppIconDef {
  lucide: LucideIcon | null;
  fallback?: string;
  /** Indica un verso: si specchia nelle lingue scritte da destra a sinistra. */
  mirrored?: true;
  /** Dove compare, per le regole del pacchetto. */
  where: string;
}

export const APP_ICONS = {
  // Barra dei pulsanti del messaggio
  reply: { lucide: Reply, mirrored: true, where: 'Barra: Rispondi; modalità risposta nella composizione' },
  replyAll: { lucide: ReplyAll, mirrored: true, where: 'Barra: Rispondi a tutti' },
  forward: { lucide: Forward, mirrored: true, where: 'Barra: Inoltra' },
  archive: { lucide: Archive, where: 'Barra: Archivia (e casella Archivio)' },
  trash: { lucide: Trash2, where: 'Barra: Elimina; elenco dei pacchetti (e casella Cestino)' },
  junk: { lucide: XOctagon, where: 'Barra: Indesiderata (e casella Indesiderata)' },
  move: { lucide: FolderInput, mirrored: true, where: 'Barra: Sposta in…' },
  flag: { lucide: Flag, fallback: 'flagged', where: 'Contrassegno: barra, menu, elenco, ricerca' },

  // Elenco dei messaggi e barra laterale
  filter: { lucide: ListFilter, where: 'Elenco: filtra non letti' },
  more: { lucide: MoreHorizontal, where: 'Elenco e barra laterale: altre azioni' },
  sidebar: { lucide: PanelLeft, mirrored: true, where: 'Mostra/nascondi la barra laterale' },
  refresh: { lucide: RefreshCw, where: 'Elenco: Ricevi nuovi messaggi' },
  compose: { lucide: SquarePen, where: 'Elenco: Nuovo messaggio' },
  outbox: { lucide: Send, where: 'Barra laterale: Posta in uscita' },
  folder: { lucide: Folder, where: 'Barra laterale: cartella' },
  smartFolder: { lucide: Settings2, where: 'Barra laterale: modifica casella smart' },
  attachment: { lucide: Paperclip, where: 'Graffetta: elenco, intestazione, ricerca, composizione' },
  mailbox: { lucide: FolderClosed, where: 'Intestazione del messaggio: casella' },

  addressBook: { lucide: BookUser, where: 'Barra laterale: Rubrica' },

  // Barra delle categorie
  categoryAll: { lucide: Mails, where: 'Categorie: Tutte' },
  categoryPrimary: { lucide: UserRound, where: 'Categorie: Principale' },
  categorySocial: { lucide: Users, where: 'Categorie: Social' },
  categoryTransactions: { lucide: ShoppingBag, where: 'Categorie: Transazioni' },
  categoryUpdates: { lucide: Info, where: 'Categorie: Aggiornamenti' },
  categoryPromotions: { lucide: Megaphone, where: 'Categorie: Promozioni' },

  // Aspetto del contenuto del messaggio
  contentLight: { lucide: Sun, where: 'Messaggio: mostra il contenuto con sfondo chiaro (solo tema scuro)' },
  contentDark: { lucide: Moon, where: 'Messaggio: mostra il contenuto con sfondo scuro (solo tema scuro)' },

  // Frecce e segni comuni
  chevronDown: { lucide: ChevronDown, where: 'Menu a tendina, sezioni chiuse, allegati' },
  chevronUp: { lucide: ChevronUp, where: 'Cerca nel messaggio: precedente' },
  chevronRight: { lucide: ChevronRight, mirrored: true, where: 'Sottomenu, sezioni, allegati' },
  chevronsUpDown: { lucide: ChevronsUpDown, where: 'Menu a scelta (MacSelect)' },
  check: { lucide: Check, where: 'Voce selezionata nei menu e nelle liste' },
  plus: { lucide: Plus, where: 'Pulsante «+»' },
  minus: { lucide: Minus, where: 'Pulsante «−»' },
  close: { lucide: X, where: 'Chiudi (schede, ricerca, aiuto, regole)' },
  search: { lucide: Search, where: 'Campi di ricerca' },

  // Ricerca
  user: { lucide: User, where: 'Ricerca: mittente' },
  mail: { lucide: Mail, where: 'Ricerca: oggetto' },
  document: { lucide: FileText, where: 'Ricerca: testo; allegati di testo' },

  // Allegati
  file: { lucide: File, where: 'Allegato generico' },
  fileArchive: { lucide: FileArchive, where: 'Allegato compresso' },
  fileImage: { lucide: FileImage, where: 'Allegato immagine' },

  // Composizione
  send: { lucide: ArrowUp, where: 'Composizione: Invia' },
  sendLater: { lucide: Clock, where: 'Composizione: Invia più tardi' },
  preview: { lucide: Eye, where: 'Composizione: anteprima' },
  markdown: { lucide: FileCode2, where: 'Composizione: modalità Markdown' },
  image: { lucide: Image, where: 'Composizione e firme: inserisci immagine' },
  headerFields: { lucide: LayoutList, where: 'Composizione: campi intestazione' },
  emoji: { lucide: Smile, where: 'Composizione: emoji' },
  link: { lucide: Link, where: 'Firme: collegamento' },

  // Barra di formattazione
  bold: { lucide: Bold, where: 'Formato: grassetto' },
  italic: { lucide: Italic, where: 'Formato: corsivo' },
  underline: { lucide: Underline, where: 'Formato: sottolineato' },
  strikethrough: { lucide: Strikethrough, where: 'Formato: barrato' },
  alignLeft: { lucide: AlignLeft, where: 'Formato: allinea a sinistra' },
  alignCenter: { lucide: AlignCenter, where: 'Formato: centra' },
  alignRight: { lucide: AlignRight, where: 'Formato: allinea a destra' },
  list: { lucide: List, mirrored: true, where: 'Formato: elenco puntato' },
  clearFormat: { lucide: RemoveFormatting, where: 'Formato: cancella formattazione' },

  // Impostazioni e aiuto
  settingsGeneral: { lucide: Settings, where: 'Impostazioni: Generali' },
  settingsAccounts: { lucide: AtSign, where: 'Impostazioni: Account' },
  settingsJunk: { lucide: ArchiveX, where: 'Impostazioni: Indesiderata' },
  settingsFonts: { lucide: null, where: 'Impostazioni: Font e Colori (di serie è il testo «Aa»)' },
  settingsView: { lucide: Glasses, where: 'Impostazioni: Vista' },
  settingsCompose: { lucide: SquarePen, where: 'Impostazioni: Scrittura' },
  settingsSignatures: { lucide: Signature, where: 'Impostazioni: Firme' },
  settingsTemplates: { lucide: LayoutTemplate, where: 'Impostazioni: Modelli' },
  settingsRules: { lucide: MailCheck, where: 'Impostazioni: Regole' },
  settingsSecurity: { lucide: ShieldAlert, where: 'Impostazioni: Sicurezza' },
  settingsPrivacy: { lucide: Hand, where: 'Impostazioni: Privacy' },
  settingsMcp: { lucide: Bot, where: 'Impostazioni: IA / MCP' },
  settingsUpdates: { lucide: RefreshCw, where: 'Impostazioni: Aggiornamenti' },
  help: { lucide: CircleHelp, where: 'Aiuto: domanda' },
  helpApp: { lucide: AppWindow, where: 'Aiuto: voce dell’app' },

  // Controlli della finestra (stile standard)
  windowMinimize: { lucide: Minus, where: 'Finestra: riduci a icona (stile standard)' },
  windowMaximize: { lucide: Square, where: 'Finestra: ingrandisci (stile standard)' },
  windowClose: { lucide: X, where: 'Finestra: chiudi (stile standard)' },
} satisfies Record<string, AppIconDef>;

export type AppIconId = keyof typeof APP_ICONS;

export const APP_ICON_IDS = Object.keys(APP_ICONS) as AppIconId[];
