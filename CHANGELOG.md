## 0.0.35b

### Novità
- **Lingue**: l’interfaccia è disponibile in italiano e in inglese. Di serie segue la lingua del sistema; si cambia in *Impostazioni › Generali* e si sceglie anche al primo avvio. Date, numeri, guida e posta demo seguono la scelta.
- **Correttore ortografico** nella lingua in cui scrivi: la riconosce da sé, la indica nella finestra di composizione e permette di sceglierne un’altra. Se manca il dizionario lo segnala.
- **Da destra a sinistra**: l’interfaccia è pronta per lingue come arabo ed ebraico, e il testo di messaggi e composizione segue già il verso di quello che c’è scritto.
- Cartelle speciali, codici di accesso, mittenti sospetti e categorie si riconoscono anche in spagnolo, francese, tedesco e portoghese.

### Correzioni
- Le cartelle del server con lettere accentate nel nome ora sono riconosciute.

## 0.0.34b

### Novità
- Nuova schermata **Rubrica**, dal tasto in fondo alla barra laterale; contatti con nome, cognome, azienda, telefono e note, eliminabili anche più alla volta, con modifica ed eliminazione anche sul server.
- **Rubrica locale e rubrica dell'account**: gli account con password possono sincronizzare i contatti (Aruba riconosciuta); *Aggiungi a Contatti* chiede dove salvare. Il campo CardDAV manuale non c'è più: i contatti già scaricati restano in locale.
- Nessuna foto sui messaggi sospetti; per sincronizzare la rubrica serve una conferma di sistema.
- **Foto dei contatti** da file (JPEG, PNG, WebP, GIF) o da link, salvata in JPEG; clic sul cerchio nel messaggio per aggiungere il mittente.
- **Foto dei mittenti** da rubrica CardDAV o Gravatar, a scelta in *Impostazioni › Vista*. Di serie restano le iniziali.
- La barra delle **categorie** si adatta alle colonne strette; le schede delle Impostazioni non scorrono più.

### Correzioni
- Eliminando una casella si eliminano anche le sue sottocaselle.
- Alcuni messaggi HTML restavano tagliati in altezza.

## 0.0.33b

### Sicurezza
- In *Impostazioni › Sicurezza* puoi attivare uno o più **elenchi di siti malevoli** (Phishing.Database, Phishing Army, OpenPhish, URLhaus). Sono spenti finché non li scegli, e il confronto avviene sul tuo computer.
- Un mittente o un collegamento in elenco è segnalato con un avviso; al clic su un sito segnalato l'app chiede conferma, anche se ti fidi del mittente.
- La **modalità demo** ha messaggi di esempio per ogni avviso, compreso un elenco dimostrativo.

## 0.0.32b

### Composizione
- I campi **A**, **Cc** e **Ccn** hanno un nuovo menu di suggerimenti: cerca per nome o indirizzo, anche dal secondo destinatario in poi, con frecce, Invio, Tab ed Esc.
- I suggerimenti sono ordinati per quanto spesso e quanto di recente scrivi a una persona; chi è in rubrica ha la precedenza a parità di uso.
- Non vengono riproposti gli indirizzi già inseriti, né quelli automatici (*noreply* e simili) se non li hai in rubrica.

### Sicurezza
- Un avviso sotto l'intestazione segnala i mittenti sospetti: domini che ne imitano altri, nomi o marchi di aziende che non c'entrano con l'indirizzo e messaggi che il servizio di posta non conferma (DMARC). Il controllo impara dalla tua posta chi conosci e avviene tutto sul computer.
- Dall'avviso puoi **bloccare** il mittente o dire **Mi fido**; l'elenco dei fidati è in *Impostazioni › Indesiderata*.
- I collegamenti che portano a un sito diverso da quello scritto, o che arrivano da un mittente che sembra falso, chiedono conferma. I parametri di tracciamento vengono tolti.
- Accanto al nome del mittente ora si vede il suo **indirizzo**.

### Messaggi
- **Disiscrizione con un clic**, dopo conferma, per i mittenti che la permettono.
- Il **codice di verifica** di un messaggio si copia con un clic.
- Il pulsante **•••** sopra l’elenco ora apre **Opzioni vista**, come in Mail: categorie, messaggi con priorità, foto contatto e informazioni sulle categorie.
- Nuova finestra *Finestra › Newsletter*: disiscrivi, archivia o segna sempre come letta la posta di chi ti manda newsletter.

### Modelli e regole
- **Modelli** di testo, con oggetto facoltativo: si creano in *Impostazioni › Modelli* e si inseriscono mentre scrivi.
- Le **regole** mostrano quanti messaggi ricevuti corrispondono e si possono applicare a quelli esistenti.

### Pacchetti icone
- Il limite di un pacchetto icone passa da 5 a **20 MB**.

## 0.0.31b

### Barra dei menu
- Su Linux e Windows la barra **di sistema** ora fa parte della finestra, invece di comparire fuori dalla cornice.
- Nelle nuove installazioni la barra di sistema è quella predefinita; la scelta già salvata non cambia.
- Windows: la barra a comparsa non allunga più la finestra, scende il contenuto. Serve a risolvere i casi in cui non compariva.

### Correzioni
- Le email HTML non vengono più tagliate e il titolo del documento non compare più nel testo.

## 0.0.30b

### Messaggi
- Per gli account **Gmail**, le categorie in **Entrata** ora seguono quelle assegnate da Gmail via IMAP (`X-GM-EXT-1`): **Principale**, **Social**, **Aggiornamenti** e **Promozioni**.
- Aggiunta la categoria **Social** nella barra delle categorie e nel menu **Messaggio › Categorizza mittente**.
- L'override manuale scelto per un mittente continua ad avere la priorità sulle categorie del server; per gli altri account restano attive le euristiche locali.

## 0.0.29b

### Messaggi
- Aggiunta la **selezione multipla** delle email nella lista (sul modello di Mail.app): `Cmd/Ctrl+clic` per aggiungere o togliere singoli messaggi, `Shift+clic` per intervalli contigui, `Cmd/Ctrl+A` per selezionare tutto, `Shift+Freccia Su/Giù`, `Esc` e `Canc/Backspace`.
- Clic destro su una riga già selezionata agisce su tutta la selezione con etichette plurali e omissione delle azioni solo-singole; clic destro fuori dalla selezione agisce solo su quel messaggio.
- Con più email selezionate il pannello di lettura mostra il riepilogo (*«N messaggi selezionati»*) con azioni rapide (**Segna come letti/non letti**, **Archivia**, **Elimina**).
- Regola standard per selezioni miste: se almeno un messaggio non è letto vengono segnati tutti come letti, altrimenti tutti come non letti.

### Correzioni
- Workflow di release (`release.yml` e `scripts/publish-release.sh`): passato `RELEASE_ID` esplicito per evitare il fallimento quando GitHub rinomina la bozza in `untagged-...` in presenza di una beta precedente.

## 0.0.28b

### Account
- Aggiunto il campo **Descrizione** nella configurazione di un nuovo account.

### Correzioni
- Eliminare un messaggio già nel **Cestino** (da barra degli strumenti, menu contestuale o menu Modifica) ora lo elimina definitivamente anche dal server, chiedendo conferma come in Mail («Confermi di voler eliminare questo messaggio?» / «L’azione è irreversibile.»).

## 0.0.27b

### Account
- Aggiunta guida collassabile per le password per app (con link diretto alla pagina di sicurezza e mostra/nascondi password) per **Google**, **iCloud**, **Yahoo!** e **AOL**, sul modello di MailCraft.
- Aggiunta guida opzionale (chiusa di default) per la verifica in due passaggi su **Aruba** (Webmail e PEC).
- Per **Google**, pulsante rapido per alternare tra password per app e accesso OAuth2.
- Per **Microsoft Exchange / Outlook**, accesso OAuth2 predefinito con schermata di attesa nel browser, consenso amministratore Microsoft 365 (link diretto e copia messaggio per l'amministratore) e pulsanti **Apri di nuovo la pagina** e **Annulla**.
- In **Impostazioni › Account › Modifica**, aggiunto il link rapido alla guida per i provider che usano password per app.

## 0.0.26b

### Finestra
- In Impostazioni › Generali si sceglie se i pulsanti della finestra stanno a sinistra (come su Mac) o a destra; con i pulsanti a destra la barra di ricerca passa a sinistra.

### Correzioni
- Windows: la barra dei menu a comparsa esce anche portando il puntatore sul bordo superiore, dove c'è la fascia di ridimensionamento.
- Account Google: con la verifica in due passaggi l'errore di autenticazione spiega di usare una password per app o OAuth2.

## 0.0.25b

### Messaggi
- Il pulsante dello sfondo ha colori leggibili sul contenuto chiaro e su quello scuro e non copre più «Carica contenuti remoti».

## 0.0.24b

### Icone
- Un pacchetto di icone può sostituire tutte le icone dell'app, non solo quelle delle caselle: barra dei pulsanti, elenco, composizione, impostazioni. Quelle che mancano nel pacchetto restano quelle di Lucide.

### Messaggi
- L'intestazione del messaggio è come in Mail: mittente, destinatari su una riga, casella e data a destra, e il tasto **Dettagli/Nascondi** per vedere tutti i campi.
- La data mostra l'ora per i messaggi di oggi e «Ieri alle HH:mm» per quelli di ieri.
- **Rispondi a tutti** lascia in Cc i destinatari che erano in Cc.
- Con il tema scuro, un pulsante nell'angolo del messaggio passa il solo contenuto da sfondo scuro a chiaro e viceversa; la scelta resta per quel messaggio.

## 0.0.23b

### Messaggi
- Tema scuro: le email con sfondo impostato sul corpo o con immagini texture (come quelle di PayPal) ora si leggono.

## 0.0.22

Prima versione stabile.

### Posta
- Account IMAP/SMTP con sincronizzazione automatica o manuale, notifiche push IMAP e pulsante **Ricevi nuovi messaggi**.
- Composizione con barra di formattazione, firme, regole, caselle smart e OpenPGP.
- Menu del clic destro e barra dei menu come nel Mail originale.

### Privacy e sicurezza
- L'HTML dei messaggi è ripulito e isolato; i contenuti remoti restano bloccati finché non li carichi.
- L'HTML non conserva più gli attributi `id`.
- L'estrazione degli aggiornamenti `tar.gz` non applica più il proprietario dei file indicato dall'archivio.

### App
- Funziona anche in background, con icona nell'area di notifica, e si può avviare all'accesso.
- Aggiornamenti verificati con SHA-256 e installazione con un clic dove possibile.
- Correzioni di stabilità, tra cui la finestra vuota all'avvio automatico su GNOME.

## 0.0.22b

### Generale
- Correzioni interne e aggiornamento della versione.

## 0.0.21b

### Ricezione e sincronizzazione
- Aggiunta l’opzione **Manualmente** (e **Ogni 15 minuti**) in Impostazioni › Generali › Verifica la presenza di nuovi messaggi.
- Con **Automaticamente**, l’app controlla subito la posta quando torna attiva dopo più di 60 secondi e rallenta il controllo periodico in background a 30 minuti (mantenendo attive le notifiche push IMAP).
- Aggiunto il pulsante **Ricevi nuovi messaggi** nella barra superiore dell’elenco messaggi.

### Messaggi e interfaccia
- I menu a tendina della barra superiore si chiudono correttamente anche cliccando all’esterno (incluso il corpo delle email) o premendo `Esc`.

## 0.0.20b

### Menu del clic destro
- Messaggi: nuove voci «Invia di nuovo» (sui messaggi inviati da te) e «Reindirizza»; nella posta indesiderata c'è «Sposta in Entrata».
- Caselle: voci nell'ordine di Mail, con il nome dell'account in «Sincronizza» e «Modifica»; quelle senza effetto non compaiono.
- Intestazioni della barra laterale: il clic destro offre di aggiungere una casella, una casella smart o un preferito.

### Barra laterale
- Le cartelle rientrano solo sotto le cartelle madri presenti nell'elenco.

### Area di notifica
- L'icona resta per tutto il tempo in cui l'app è aperta; riaprendo la finestra la posta risulta vista.

### Finestre e allegati
- I popup Impostazioni e Aggiungi account seguono lo stile dei pulsanti finestra.
- Un secondo clic su un allegato selezionato ne toglie l'evidenziazione.

## 0.0.19b

### Messaggi
- Con «Filtra non letti» attivo, aprire una mail la mostra nel pannello e la lascia in elenco: viene segnata come letta solo quando passi a un’altra mail o spegni il filtro.
- Con il filtro attivo nessuna mail si apre da sola.
- Aprendo una mail dalla ricerca il filtro si spegne, così la mail resta visibile.

## 0.0.18b

### Firme
- Le firme possono avere formattazione completa, immagini e HTML (Impostazioni › Firme, schede Anteprima e HTML).
- Limiti: testo fino a 100 KB, ogni immagine fino a 200 KB (contati separatamente).
- L'HTML della firma viene ripulito (script e attributi pericolosi rimossi) e inviato nei messaggi.
- Il testo nero fisso delle firme incollate resta leggibile anche col tema scuro.
- Le firme passano dallo stesso filtro di sicurezza dei messaggi (anche nell’anteprima).
- Le immagini della firma ora partono davvero nei messaggi inviati.

### Messaggi
- Si possono inserire immagini nel testo: pulsante accanto alla graffetta, oppure incolla o trascina un file immagine (PNG, JPEG, GIF, WebP, fino a 10 MB). Funzionano nel testo formattato, non in Markdown.
- Prima dell’invio si controlla la dimensione rispetto al limite dichiarato dal server di posta in uscita, con un avviso chiaro se è troppo grande.

### Sicurezza
- Gli aggiornamenti sono firmati: l’app li installa solo se la firma corrisponde alla chiave incorporata, e rifiuta una versione più vecchia di quella installata.
- Aprendo un collegamento `http://` (non cifrato) l’app chiede conferma, mostrando l’indirizzo intero.
- Se il portachiavi di sistema non è disponibile, posta, rubrica, firme e regole restano in memoria invece di essere salvate in chiaro.

## 0.0.17b

### Account
- Gli account salvati si possono modificare: Impostazioni › Account › Modifica….
- Se cambiano password, utente, server o porte, il collegamento viene verificato prima di salvare.
- Lo stesso indirizzo non si può più aggiungere due volte.

## 0.0.16b

### Aggiornamenti
- Anche l’installazione da tar.gz si aggiorna dall’app.
- All’avvio si cancellano i file rimasti da un aggiornamento precedente.
- Dopo «Scarica» un messaggio conferma che la pagina si è aperta nel browser.

### Messaggi
- Le lettere accentate si leggono anche nelle mail che dichiarano la codifica sbagliata.

### Area di notifica
- Un clic sull’icona riapre la finestra; il clic destro mostra il menu. Su GNOME si riapre col doppio clic.
- Su Linux non serve più la libreria `libayatana-appindicator`.

## 0.0.15b

### Finestra
- Chiudendo la finestra, Mail può restare attiva nell’area di notifica e continuare ad avvisare della nuova posta. Lo chiede la prima volta; si cambia in Impostazioni › Generali.
- L’icona nell’area di notifica segnala la posta arrivata mentre la finestra è chiusa.

### Avvio
- In Impostazioni › Generali: «Avvia Mail all’accesso» e, con questa attiva, «Avvia ridotta a icona». Aprendola a mano la finestra compare sempre.

### Icone
- Set di icone Lucide e Tabler aggiornati.

## 0.0.14b

### Aspetto
- Con la finestra ingrandita o a tutto schermo gli angoli non sono più arrotondati.

### Pacchetti personalizzati
- Set di icone e font stanno in un unico elenco, con anteprima e indicazione di quello in uso.
- Scegliendo «Helvetica Neue» o «Sistema» il font cambia davvero.

### Linux
- L’app si chiama «Mail» anche se installata dal tar.gz o dal Flatpak.
- Dopo l’installazione dal tar.gz l’icona compare subito nel menu.

## 0.0.13b

### Aggiornamenti
- Una barra di avanzamento mostra lo scaricamento della nuova versione.

### Pacchetti personalizzati
- I pacchetti di icone e i font caricati restano in elenco: si sceglie quale usare o si eliminano.
- Il font scelto resta applicato anche dopo il riavvio. Un font caricato con una versione precedente va caricato di nuovo.

## 0.0.12b

### Impostazioni
- Finestra ridisegnata come in Mail: dimensioni fisse, nuove icone delle schede e voci allineate in colonne.
- La ricerca trova la scheda giusta ed evidenzia le voci che contengono il testo.
- Regole: elenco a sinistra e pulsanti Aggiungi, Duplica e Rimuovi.

### Lettura
- Con il tema scuro anche i messaggi hanno lo sfondo scuro; si disattiva in Impostazioni › Vista.

### Aspetto
- Con l’interfaccia 27.2 gli sfondi delle finestre sovrapposte e la barra dei menu seguono gli angoli arrotondati.

### Linux
- L’archivio tar.gz include uno script che installa programma, icona e voce nel menu, senza sudo.

## 0.0.11b

### Aggiornamenti
- All’avvio l’app controlla se c’è una nuova versione e la propone in basso a destra: «Installa ora» o «Installa dopo».
- AppImage, Windows e macOS la installano da soli, dopo aver controllato l’impronta del file; deb, rpm, Flatpak e tar.gz aprono la pagina per scaricarla.

### Correzioni
- Nell’AppImage i collegamenti, gli allegati e il browser per l’accesso si aprono di nuovo.

## 0.0.10b

### Correzioni
- Riaprendo un’anteprima compressa il file non viene riscaricato, e resta visibile anche senza rete.

### Menu
- Molte più voci della barra dei menu funzionano, con le loro scorciatoie, anche mentre si scrive.
- La barra di ricerca nel menu Aiuto trova una voce, apre il suo menu e la indica.
- «Novità di Mail» mostra le note della versione installata.

### Lettura
- Trova nel messaggio, Indietro e Avanti, Apri rapidamente, pannelli a schede.
- Messaggio in una finestra a sé, tutte le intestazioni e formato sorgente, messaggi correlati.
- Categorie, messaggi con priorità in cima, lettura ad alta voce.

### Posta
- Reindirizza, inoltra con l’originale allegato, rimuovi allegati, ricostruisci una casella.
- Priorità sui messaggi, allegati nelle risposte, casella suggerita.

### Scrittura
- Controllo ortografico, virgolette, trattini, elenchi e collegamenti automatici.
- Trasformazioni del testo, link, dimensione del carattere, direzione di scrittura.

### Aspetto
- Layout a colonne, barra dei preferiti, barra strumenti personalizzabile, cartelle di caselle smart.
- Nell’elenco: foto, data e ora, etichetta A/Cc, dimensione e nuovi ordinamenti.

## 0.0.9b

### Interfaccia
- La barra dei menu a comparsa si apre senza la riga di troppo e senza l'angolo squadrato.
- I pulsanti della finestra si comportano come su macOS: il puntatore resta a freccia e al passaggio compaiono i simboli.

### Demo
- Allegati PDF di esempio nella modalità demo.

### Distribuzione
- Un solo canale beta che si aggiorna; la versione compare nel titolo della release.
- Correzioni alla compilazione del pacchetto Flatpak.

## 0.0.8b

### Novità
- Scelta tra due versioni dell'interfaccia, 12.7 e 27.2 (Impostazioni › Generali).
- Anteprime degli allegati PDF sotto il messaggio.
- La prova dei server MCP esegue un collegamento completo.
- La modalità demo mostra conversazioni ordinarie tra amici e colleghi.
- Il menu dei destinatari elenca i contatti veri.

### Sicurezza
- Il ripristino elimina anche la password della rubrica.
- L'HTML incollato o trascinato passa dal filtro della posta in uscita.
- Firme, regole, VIP, mittenti bloccati e comandi MCP stanno nell'archivio cifrato.
