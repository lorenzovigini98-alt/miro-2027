# Miró

**Miró** è il manager LinkedIn 2027: Radar di idee e trend collegati al tuo posizionamento, Backlog, calendario editoriale, brief di produzione, coda di pubblicazione e risultati che insegnano all’app cosa funziona. PWA statica mobile-first, senza dipendenze esterne. Progetto separato da Bro / Il mio 2027.

## Live

https://lorenzovigini98-alt.github.io/miro-2027/

> Il repo resta `miro-2027` senza accento per tenere stabile l’URL; il nome dell’app è **Miró**.

## Funzioni v4.0

- **Programma il post**: nella scheda di ogni post, sezione Programmazione, scegli data e ora. Miró salva la richiesta, mostra le “Prossime pubblicazioni” e tiene il post tra gli Approvati finché non è davvero online: “Segna come pubblicato” resta l’unica conferma di fatto.
- **Pubblicazione automatica**: con “Invia a Twin” la coda arriva a Twin, che mette ogni post approvato nel calendario nativo di LinkedIn. Da lì pubblica LinkedIn all’ora scelta, anche con l’app chiusa. Il file `metrics.json` (sezione `schedule`) riporta quali programmazioni sono attive e `published` quali sono usciti.
- **Insights live**: la schermata Risultati legge `metrics.json` (snapshot di LinkedIn → Analisi) a ogni apertura, ogni 60 secondi e con “Aggiorna ora”. L’interfaccia mostra l’ora dell’ultimo dato e passa i KPI a “Live · 90 gg”. Non è uno stream ufficiale: la fonte è aggiornata dal sync di Twin.
- **Formato del file live**: `updatedAt`, `account` (follower, visite al profilo), `windows.7d/90d` (impression, interazioni, engagement), `schedule`, `published`.

## Funzioni v3.7 (invariate)

- **Testo dei post modificabile**: nella scheda di ogni post il testo è in un campo editabile con pulsante “Salva testo”. La modifica resta in `miro.v2`, aggiorna subito copia e pubblicazione e segna “Testo pronto”.

- **Profilo editoriale**: nome, ruolo, pubblico, tono, offerta, obiettivo e 4 pilastri. È il filtro che rende personale tutto il resto.
- **Radar**: 6 segnali da fonti pubbliche (novembre–dicembre 2026), collegati ai pilastri, con match score, filtro per pilastro e 2 angoli pronti per ogni trend.
- **Backlog**: spunti dal Radar o Idea rapida, con pilastro, formato, hook, struttura, CTA e idea visiva.
- **Calendario editoriale**: 52 settimane, vista mese, striscia annuale, slot vuoti da pianificare, spostamento post e drag & drop delle idee dal Backlog.
- **Brief di produzione**: ogni post nasce con hook, struttura, CTA e idea visiva.
- **Intro di avvio**: splash separata dalla home, con CSS critico inline, shell dell’app nascosta finché finisce, avatar, anello orbitante, wordmark, barra di avanzamento e saluto personalizzato (“Bentornato, Lorenzo”). Rispetta `prefers-reduced-motion`; file CSS/JS versionati (`v32`) per bypassare cache vecchie.
- **Menu laterale**: il menu hamburger si apre come pannello laterale da destra, non più come foglio dal basso. La navigazione mobile resta una capsula sospesa stabile con voce “Home”.
- **Illustrazione risultati**: sostituita la dashboard 3D con una grafica piatta coerente con palette e icone dell’app, sia inline nell’interfaccia sia nell’asset `assets/results-flat.svg` / `results-v32.webp`.
- **Pulsante Nuovo Post**: solo icona “+”, cerchio da 64 px allineato all’altezza del menu sospeso e bagliore blu leggero attorno.
- **Conteggio dei post fatti**: i 52 post del piano sono “pianificati” fino a quando non vengono pubblicati; la hero mostra `0/52 post fatti` finché non pubblichi davvero un post.
- **Nuovo Post più minimale**: il pulsante flottante è ora blu LinkedIn (`#0B57D0`), pieno e senza effetto vetro.
- **Piano editoriale 2027 importato**: il calendario contiene i 52 post reali del piano (uno a settimana, martedì alle 09:00), con pilastro, hook, copy modificabile, idea visiva e note ToV/compliance dal JSON `linkedin_2027_plan-v2`. Il Backlog parte vuoto; il Radar resta il punto di partenza per nuovi angoli.
- **Cinque pilastri**: Identità, Hot take, Dietro le quinte, Mestiere e Trend. Profilo, badge, filtri Radar e calendario usano la stessa tassonomia.
- **Migrazione automatica**: al primo avvio la vecchia pianificazione demo viene sostituita dal piano 2027; i dati restano in `miro.v2` e il ripristino demo ricarica gli stessi 52 post.
- **Icona app v3.3**: nuova icona fornita dall’utente, riportata fedelmente senza ridisegni. Master 1024×1024 quadrato e opaco per App Store/iOS, varianti PWA 192/512 “any”, 512 “maskable” con illustrazione nella zona sicura, apple-touch-icon 180×180 e favicon 16/32/48 più `favicon.ico`. Gli angoli sono gestiti dalla maschera di sistema: nessun arrotondamento o canale alpha pre-applicato.
- **Avatar animato**: Miró respira e oscilla leggermente in loop; con `prefers-reduced-motion` resta solo un respiro lento.
- **Grafica e immagini per post**: nel riepilogo di ogni post puoi caricare fino a 4 immagini (JPG, PNG, WebP o GIF), vederle in anteprima, scaricarle o rimuoverle. Le immagini vengono ridimensionate/compresse sul dispositivo; l’upload segna automaticamente “Grafica pronta”.
- **Pubblicazione**: anteprima, copia testo, apertura LinkedIn e segna come pubblicato.
- **Risultati che insegnano**: inserimento manuale per post di impression, engagement %, follower guadagnati e orario migliore; Miró calcola il pilastro e il formato più forti e li usa per ordinare Radar e idee.
- **KPI di periodo**: inserimento manuale anche dei valori complessivi.
- **PWA installabile**: service worker `miro-2027-v3-7`, cache offline, dati in localStorage `miro.v2` con migrazione automatica da `miro.v1`.
- **Design**: palette 2027 invariata, responsive con bottom navigation su mobile e sidebar su desktop.

## Fonti del Radar (seed 22 dicembre 2026)

- LinkedIn-master — LinkedIn trends for 2027.
- Metricool — Social Media Trends 2027.
- Spinutech — 6 LinkedIn Marketing Trends for 2027.
- Socialpost — LinkedIn Trends 2027.
- Marketing Week — B2B creators.

## Limiti attuali

- Il Radar è un seed curato il 22/12/2026: l’aggiornamento automatico da LinkedIn e da altre fonti richiede un job esterno o un backend.
- Gli insights live sono uno snapshot periodico di LinkedIn → Analisi: non esiste un’API ufficiale per le statistiche del profilo personale e Miró, essendo una PWA statica, non può leggere LinkedIn da sola. Rilegge lo snapshot ogni 60 s; la freschezza dipende dal sync di Twin.
- La programmazione salvata in Miró è una richiesta: diventa attiva su LinkedIn solo dopo “Invia a Twin”. `metrics.json` riporta lo stato reale.
- I KPI restano manuali se `metrics.json` non è disponibile; i valori demo sono etichettati come tali.
- Le immagini allegate restano in localStorage (`miro.v2`), quindi valgono su questo dispositivo e consumano la quota del browser (circa 5 MB): Miró comprime e avvisa se lo spazio è quasi pieno.

## File

- `index.html` — shell PWA
- `styles.css` / `styles.v40.css` — design token, componenti e responsive
- `app.js` / `app.v40.js` — stato locale, programmazione, live, piano 2027, rendering, calcolo apprendimento e interazioni
- `manifest.json`, `sw.js`, `assets/` — installabilità, cache e immagini
