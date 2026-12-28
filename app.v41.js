(function(){
  'use strict';

  var STORE_KEY='miro.v2';
  var ICON={
    home:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.8 12 3l9 7.8"/><path d="M5.3 9.5V21h13.4V9.5"/><path d="M9.2 21v-5.7h5.6V21"/></svg>',
    ideas:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M8.6 15.2A6.5 6.5 0 1 1 15.4 15.2C14.7 15.8 14.4 16.5 14.4 17.2h-4.8c0-.7-.3-1.4-1-2Z"/></svg>',
    approved:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8 14.4 4l2.5-.2.7 2.4 1.9 1.7-.8 2.4.8 2.4-1.9 1.7-.7 2.4-2.5-.2L12 21.2 9.6 20l-2.5.2-.7-2.4-1.9-1.7.8-2.4-.8-2.4 1.9-1.7.7-2.4 2.5.2L12 2.8Z"/><path d="m8.7 12.4 2.1 2.1 4.5-4.7"/></svg>',
    results:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/></svg>',
    plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    menu:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14"/></svg>',
    user:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c.7-3.6 3.4-5.5 7.2-5.5s6.5 1.9 7.2 5.5"/></svg>',
    mic:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3M9 21h6"/></svg>',
    clock:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 1.8"/></svg>',
    check:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7"/></svg>',
    square:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="4.5" width="15" height="15" rx="3"/></svg>',
    close:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    trash:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="m6.5 7 .8 13h9.4l.8-13"/><path d="M10 11v5M14 11v5"/></svg>',
    arrow:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    arrowUp:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
    sparkles:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1-4.1-1.4 4.1-1.4L12 3Z"/><path d="m18.5 14 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/></svg>',
    copy:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="11" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v9A2.5 2.5 0 0 0 6.5 18H8"/></svg>',
    external:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4"/></svg>',
    send:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 3-7.2 18-4-8.8L1 8.2 21 3Z"/><path d="M10 12.2 21 3"/></svg>',
    download:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/></svg>',
    reset:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11a8 8 0 1 1 2.2 5.5"/><path d="M4 4v7h7"/></svg>',
    lightbulb:'<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M8.6 15.2A6.5 6.5 0 1 1 15.4 15.2C14.7 15.8 14.4 16.5 14.4 17.2h-4.8c0-.7-.3-1.4-1-2Z"/></svg>',
    trend:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 17 5-5 4 3 7-8"/><path d="M15 7h4v4"/></svg>'
  };

  ICON.calendar='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M8 14h2M14 14h2M8 17.3h2"/></svg>';
  ICON.target='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.3"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/></svg>';
  ICON.edit='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z"/><path d="m13.5 8.5 3 3"/></svg>';
  ICON.save='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h11l3 3v13H5V4Z"/><path d="M8 4v5h8V4M8 20v-6h8v6"/></svg>';
  ICON.brief='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/></svg>';
  ICON.chevronL='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>';
  ICON.chevronR='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';

  ICON.image='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4.5 17 4.6-4.4 3.3 3 2.2-2 4.9 4.2"/></svg>';

  var NAV=[
    {id:'piano',label:'Home',icon:'home'},
    {id:'idee',label:'Idee',icon:'ideas'},
    {id:'approvati',label:'Approvati',icon:'approved'},
    {id:'risultati',label:'Risultati',icon:'results'}
  ];

  function uid(prefix){return prefix+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
  var MONTHS=['Gennaio 2027','Febbraio 2027','Marzo 2027','Aprile 2027','Maggio 2027','Giugno 2027','Luglio 2027','Agosto 2027','Settembre 2027','Ottobre 2027','Novembre 2027','Dicembre 2027'];
  var DAYS=['Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato','Domenica'];
  var FORMATS=['Testo','Carosello','Video breve','Foto','Articolo'];
  var PLAN_VERSION='linkedin-2027-ped-v2';
  var PLAN_2027={"meta":{"project":"LinkedIn 2027 Editorial Plan","author":"Lorenzo Vigini","location":"Trieste, IT","timezone":"Europe/Rome","cadence":"1 post/week (Tuesdays 09:00)","tov_rules":{"person":"first_person","style":"Gen Z, minimal, bold, borderline, colloquial, non-AI","forbidden_terms":["sinergia","valore aggiunto","oggi più che mai","è fondamentale","riflessione profonda","disruptor","mindset"],"compliance":"No Softime internal/NDA leaks; ScuolaZoo field/rhythm allowed"}},"posts":[{"id":"LI-2027-W01","week":1,"publish_date":"2027-01-05","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Identità","topic_area":"Foto / Video / Direzione Creativa","post_title":"Riaccensione","scene_hook":"Ho cancellato 14 app inutili dal telefono mentre aspettavo il bus.","metaphor_connection":"Rimettere ordine nella comunicazione: non serve esserci ovunque, basta smettere di fare rumore.","copy_editable":"Riapro LinkedIn perché tenerlo fermo faceva più imbarazzo che altro.\n\nHo cancellato 14 app inutili dal telefono aspettando il bus e mi è venuto lo stesso dubbio sul feed: troppo rumore, zero identità.\n\nFaccio foto, video, direzione creativa, PR e robe che non entrano in una casella sola. Quest'anno un post a settimana, solo esperienze vere. Se avete un casino da mettere a fuoco, scrivete.","image_description":"Scatto raw in 35mm con flash diretto: Lorenzo in bianco e nero mentre guarda il telefono in mano, sfondo urbano sfocato, grana evidente, taglio minimal.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W02","week":2,"publish_date":"2027-01-12","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Hot take","topic_area":"Comunicazione & Uffici","post_title":"Macchinetta","scene_hook":"Ero alla macchinetta del caffè e ho sentito due persone risolvere un problema in 40 secondi.","metaphor_connection":"Quel corridoio vale più di 10 riunioni in call con le slide.","copy_editable":"Oggi ero alla macchinetta.\n\nDue persone si sono fermate 40 secondi, hanno detto due cose storte e hanno risolto un problema che in call stavamo trascinando da tre giorni.\n\nBoh, a volte mi sembra che metà delle riunioni servano solo a far finta che stia succedendo qualcosa. Con i brand è uguale: 25 slide per coprire un'idea moscia non le salva nessuno.","image_description":"Primo piano mosso e leggermente sfuocato di una tazzina di caffè appoggiata su una macchinetta in acciaio, luce fredda da ufficio, estetica documentaristica.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W03","week":3,"publish_date":"2027-01-19","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Dietro le quinte","topic_area":"Produzione / ScuolaZoo","post_title":"Caos sul set","scene_hook":"Ho ordinato lo stesso piatto in due posti diversi: uno mi è arrivato in 4 minuti e lo ricordo ancora.","metaphor_connection":"Nel caos (tipo i giri più veloci sul campo) vince chi taglia lo sbatti e porta a casa la botta.","copy_editable":"Stesso piatto, due posti diversi. Uno arrivato in 4 minuti e ancora in testa, l'altro perfetto ma zero anima.\n\nQuando lavori sul campo — dove nessuno ha tempo per fare il prezioso — vince chi taglia lo sbatti e porta a casa la botta giusta. Il resto è solo arredamento.","image_description":"Immagine AI ad hoc in stile 35mm di Lorenzo con zaino tecnico e fotocamera a tracolla in un locale affollato, luce calda, taglio candid.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W04","week":4,"publish_date":"2027-01-26","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Mestiere","topic_area":"Fotografia & Video","post_title":"Gear check","scene_hook":"Mi si è impallata la camera proprio nel momento perfetto.","metaphor_connection":"Quando la tecnica ti molla capisci se hai occhio o solo attrezzatura costosa.","copy_editable":"Mi si è impallata la camera proprio nel secondo in cui serviva.\n\nZero panico, solo quel mezzo secondo di 'ma dai, davvero?'. Poi ti accorgi che se hai l'occhio non ti serve il setup da NASA.\n\nIl cope di chi pensa che basti comprare il gear giusto per avere gusto, un po' meno.","image_description":"Foto tua con espressione rassegnata e ironica mentre guardi il display spento di una fotocamera, luce naturale, composizione asimmetrica.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W05","week":5,"publish_date":"2027-02-02","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Trend","topic_area":"Social & Feed","post_title":"Silenzio","scene_hook":"Sono rimasto fermo a guardare una vetrina spenta che attirava più di quella con i LED.","metaphor_connection":"A volte su LinkedIn vince il silenzio, non il carosello urlato.","copy_editable":"Fermo davanti a una vetrina spenta che attirava più di quella piena di LED.\n\nSul feed è uguale: tutti urlano per 3 secondi, poi scrolli via perché è cringe. Una riga secca e un'immagine ferma a volte fanno più male di un carosello da 12 slide.","image_description":"Inquadratura frontale di una vetrina spenta su strada bagnata di sera, riflessi tenui, contrasto alto, zero scritte.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W06","week":6,"publish_date":"2027-02-09","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Hot take","topic_area":"Brand Identity","post_title":"Anti-San Valentino","scene_hook":"Ho letto tre biglietti di San Valentino quasi identici al supermercato.","metaphor_connection":"Comunicazione standardizzata: piace a tutti, non resta a nessuno.","copy_editable":"Tre biglietti di San Valentino al supermercato, identici virgola per virgola.\n\nIl vero horror non è il 14 febbraio, è la comunicazione 'safe' che fa zero danni e zero memoria. Se non rischi un minimo, palesemente non resti.","image_description":"Dittico minimalista di due biglietti/cartoncini neutri con scritte ironiche minuscole, luce dall'alto, sfondo grigio chiaro.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W07","week":7,"publish_date":"2027-02-16","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Dietro le quinte","topic_area":"Montaggio & Design","post_title":"Taglio netto","scene_hook":"Ho tagliato il mio solito caffè del pomeriggio e ho avuto un'emicrania assurda.","metaphor_connection":"Quando togli un elemento da una brand identity perché 'è troppo', poi senti che manca il carattere.","copy_editable":"Ho saltato il caffè del pomeriggio e mi è partita una botta in testa pazzesca.\n\nNel design succede la stessa cosa: tagli un dettaglio perché 'sembra eccessivo' e ti ritrovi con un'identità senza polso. Tolto il vizio, resta il vuoto.","image_description":"Dettaglio ravvicinato di una timeline di montaggio o bozza grafica con un taglio rosso netto, stile editoriale asciutto.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W08","week":8,"publish_date":"2027-02-23","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Mestiere","topic_area":"PR & Relazioni","post_title":"PR vere","scene_hook":"Ero in coda alle poste e il tipo davanti a me ha convinto l'impiegato senza alzare la voce.","metaphor_connection":"Le PR vere non sono i comunicati stampa: sono come fai sentire chi hai davanti.","copy_editable":"In coda alle poste, il tipo davanti a me ha risolto una pratica impossibile senza alzare la voce.\n\nBoh, le PR vere non sono i comunicati stampa da copia-incolla. È il tono con cui entri nella stanza quando tutti sono già sulla difensiva.","image_description":"Ritratto rubato di profilo in una sala d'attesa, luce neutra, atmosfera reale, taglio cinematografico.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W09","week":9,"publish_date":"2027-03-02","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Identità","topic_area":"Posizionamento","post_title":"Job title","scene_hook":"Ho provato a spiegare cosa faccio a mia nonna senza usare parole inglesi.","metaphor_connection":"Se non riesci a dirlo in 10 parole semplici, forse ti stai nascondendo dietro il job title.","copy_editable":"Ho provato a spiegare cosa faccio senza usare inglese o paroloni.\n\nSe devi fare tre giri di parole per dire chi sei, onesto: ti stai solo nascondendo dietro il titolo. Semplice non vuol dire banale.","image_description":"Foto tua in primo piano, sguardo in camera, sfondo neutro, estetica editoriale pulita.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W10","week":10,"publish_date":"2027-03-09","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Trend","topic_area":"Direzione Creativa","post_title":"Estetica rotta","scene_hook":"Ho trovato una mia vecchia felpa distrutta in fondo all'armadio e l'ho messa subito.","metaphor_connection":"L'estetica imperfetta batte sempre il feed troppo pulito e finto.","copy_editable":"Trovata una felpa distrutta in fondo all'armadio, messa subito.\n\nI feed patinati da catalogo mi fanno venire sonno dopo due swipe. Zero sbatti per la perfezione finta: l'imperfezione vera regge molto di più.","image_description":"Dettaglio di cotone pesante consumato e cuciture visibili, flash diretto, grana 35mm.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W11","week":11,"publish_date":"2027-03-16","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Dietro le quinte","topic_area":"Brief & Concept","post_title":"Fuori rotta","scene_hook":"Ho sbagliato fermata del tram e ho scoperto un vicolo che fotograferei ogni giorno.","metaphor_connection":"I progetti migliori nascono quando il brief va leggermente fuori rotta.","copy_editable":"Sbagliata fermata, trovato un vicolo che non avevo mai visto.\n\nI brief troppo rigidi ammazzano la testa prima di iniziare. Quando ti concedi un mezzo errore, di solito esce la roba più viva.","image_description":"Scorcio urbano stretto con luce radente, prospettiva leggermente storta, mood esplorativo.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W12","week":12,"publish_date":"2027-03-23","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Hot take","topic_area":"Eventi & Live","post_title":"Da fuori","scene_hook":"Sono arrivato a un evento in ritardo e l'ho visto da fuori prima di entrare.","metaphor_connection":"Da fuori capisci subito se la gente si sta divertendo o sta solo facendo finta per le storie.","copy_editable":"Arrivato in ritardo a un evento, visto tutto da fuori prima di entrare.\n\nDa fuori si sgama subito chi si sta divertendo davvero e chi sta solo facendo la posa per le storie. La scena non mente mai, zero filtri.","image_description":"Inquadratura dall'esterno di una porta aperta su un evento illuminato, sagome in controluce.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W13","week":13,"publish_date":"2027-03-30","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Mestiere","topic_area":"Processo Creativo","post_title":"Cestino pieno","scene_hook":"Ho svuotato il cestino del desktop e ho liberato 80 giga di bozze morte.","metaphor_connection":"Il coraggio di buttare via un'idea a cui avevi lavorato ore è metà del mestiere.","copy_editable":"Svuotato il cestino del desktop: 80 giga di bozze che non vedrà mai nessuno.\n\nTenersi tutto 'perché magari serve' è solo cope. Buttare via l'idea carina ma moscia è metà del lavoro.","image_description":"Schermo o immagine concettuale di cartelle archiviate e file rinominati 'FINALE_v9', stile minimal.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W14","week":14,"publish_date":"2027-04-06","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Hot take","topic_area":"Consulenza / Valore","post_title":"Solo i post","scene_hook":"A Pasqua mi hanno chiesto 'ma tu quindi fai i post su Instagram?'.","metaphor_connection":"La distanza tra chi esegue e chi pensa un progetto sta tutta in quella domanda.","copy_editable":"'Quindi tu fai i post?' — sì fra, tipo Michelangelo che faceva solo il soffitto.\n\nNon è snobismo, è che tra fare un singolo contenuto e costruire un sistema che regge c'è un abisso.","image_description":"Immagine AI ad hoc di Lorenzo a tavola in clima informale con espressione divertita, luce naturale.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W15","week":15,"publish_date":"2027-04-13","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Dietro le quinte","topic_area":"Cultura & Presenza","post_title":"In tasca","scene_hook":"Ho guardato 10 minuti di un concerto con il telefono in tasca.","metaphor_connection":"Non tutto deve diventare un contenuto. A volte il vero lusso è esserci.","copy_editable":"Dieci minuti di live col telefono in tasca.\n\nNon tutto deve diventare una clip da 15 secondi. A volte il flex più grande è esserci senza doverlo dimostrare.","image_description":"Foto sfocata di luci di palco viste da lontano, atmosfera notturna, zero pose.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W16","week":16,"publish_date":"2027-04-20","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Mestiere","topic_area":"Copy & Editing","post_title":"Audio cringe","scene_hook":"Ho riascoltato un audio mio di due minuti e mi sono dato fastidio da solo.","metaphor_connection":"Nel montaggio e nel copy vale la stessa regola: se ti stanchi tu, chi guarda è già andato via.","copy_editable":"Riascoltato un mio vocale di due minuti e mi sono dato fastidio da solo — cringe puro.\n\nSe ti annoi tu a rileggere o rimontare, figurati chi sta scrollando. Tagliare non è perdere, è rispetto.","image_description":"Dettaglio di cuffie appoggiate su una tastiera o smartphone con forma d'onda audio, tono scuro.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W17","week":17,"publish_date":"2027-04-27","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Identità","topic_area":"Ritmo & Qualità","post_title":"Strada lunga","scene_hook":"Ho scelto una strada lunga per evitare il traffico e sono arrivato più tardi ma lucido.","metaphor_connection":"La scorciatoia creativa ti fa consegnare prima, ma ti fa dimenticare in un giorno.","copy_editable":"Presa la strada lunga per evitare il blocco: arrivato tardi, ma con la testa pulita.\n\nLe scorciatoie ti fanno chiudere prima il task, ma zero memoria: raramente ti fanno chiudere un progetto che resta.","image_description":"Strada costiera o urbana vista dal finestrino, luce del mattino, taglio calmo.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W18","week":18,"publish_date":"2027-05-04","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Trend","topic_area":"Algoritmi & Trend","post_title":"Prima della sveglia","scene_hook":"Mi sono svegliato prima della sveglia e non ho guardato il telefono per un'ora.","metaphor_connection":"I trend che rincorri appena apri gli occhi ti fanno scrivere come tutti gli altri.","copy_editable":"Sveglio prima della sveglia, telefono fermo per un'ora.\n\nSe il primo pensiero della giornata è un trend da rincorrere, boh, stai già scrivendo con la testa di qualcun altro.","image_description":"Stanza in penombra con primo raggio di luce, smartphone a faccia in giù.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W19","week":19,"publish_date":"2027-05-11","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Hot take","topic_area":"Direzione Creativa","post_title":"Contesto","scene_hook":"Ho mangiato una pizza mediocre ma con la luce giusta e la compagnia giusta.","metaphor_connection":"Il contesto cambia la percezione più della qualità tecnica del singolo file.","copy_editable":"Pizza così così, ma luce perfetta e tavolo giusto: me la ricordo meglio di cene stellate.\n\nNel lavoro visivo il contesto pesa più del singolo file. Puoi avere lo scatto perfetto, ma fuori posto fa zero effetto.","image_description":"Tavolo informale con cartone di pizza e bicchieri, flash diretto, vibe conviviale.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W20","week":20,"publish_date":"2027-05-18","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Trend","topic_area":"AI & Identità","post_title":"Faccia AI","scene_hook":"Ho provato un filtro AI su una mia foto: sembravo mio cugino ricco ma senza anima.","metaphor_connection":"La differenza tra usare l'AI come strumento e usarla per nascondersi.","copy_editable":"Ho provato a farmi rifare la faccia dall'AI: sembravo mio cugino ma con l'anima in sconto.\n\nL'AI è una bomba per velocizzare, ma se la usi per cancellare la tua faccia è solo cringe.","image_description":"Confronto visivo minimale: ritratto reale vs ritratto AI leggermente troppo liscio, cornice pulita.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W21","week":21,"publish_date":"2027-05-25","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Mestiere","topic_area":"Tone of Voice","post_title":"Musica giusta","scene_hook":"Sono entrato in un bar vuoto solo perché c'era la musica giusta.","metaphor_connection":"Il tono di voce di un brand fa esattamente quello: ti fa entrare prima ancora di leggere il menu.","copy_editable":"Entrato in un bar vuoto solo perché mettevano i pezzi giusti.\n\nIl ToV di un brand funziona uguale: ti fa fermare prima ancora che tu capisca cosa vende. Zero sbatti per il resto.","image_description":"Interno di un locale minimal con vinile o cassa in evidenza, luce calda.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W22","week":22,"publish_date":"2027-06-01","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Dietro le quinte","topic_area":"Art Direction","post_title":"Affezionarsi","scene_hook":"Ho rifatto la valigia tre volte togliendo sempre la stessa maglietta.","metaphor_connection":"Quando ti affezioni a una scelta creativa, sei l'ultima persona che riesce a giudicarla bene.","copy_editable":"Rifatta la valigia tre volte senza riuscire a mollare la stessa maglia.\n\nQuando ti innamori di un'idea sei l'ultimo a capire se funziona davvero. Chiedere un taglio esterno ti salva dal cope.","image_description":"Oggetti e capi piegati a terra prima di partire, inquadratura dall'alto.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W23","week":23,"publish_date":"2027-06-08","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Hot take","topic_area":"Metodo","post_title":"Ordine finto","scene_hook":"Ho passato mezz'ora a sistemare la scrivania invece di iniziare il lavoro.","metaphor_connection":"Il perfezionismo da designer a volte è solo procrastinazione travestita da gusto.","copy_editable":"Mezz'ora a allineare cavi e quaderni invece di aprire il file.\n\nOnesto: a volte il 'gusto' è solo una scusa elegante per non fare la parte scomoda del lavoro.","image_description":"Scrivania troppo ordinata con penne allineate al millimetro, luce piatta.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W24","week":24,"publish_date":"2027-06-15","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Trend","topic_area":"Copywriting","post_title":"Cartello a penna","scene_hook":"Ho visto un cartello scritto a penna su una saracinesca che fermava tutti i passanti.","metaphor_connection":"Copy e onestà battono 100 graphic design pagati a peso d'oro.","copy_editable":"Cartello scritto a mano su una saracinesca: si fermavano tutti.\n\nQuando il messaggio è onesto e diretto, non serve l'effetto speciale. Zero fuffa, solo sostanza.","image_description":"Foto raw di un foglio/cartello appeso su una saracinesca metallica, contrasto naturale.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W25","week":25,"publish_date":"2027-06-22","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Identità","topic_area":"Stagionalità","post_title":"Caletta","scene_hook":"Primo giorno di caldo vero: tutti corrono verso la stessa spiaggia.","metaphor_connection":"In comunicazione d'estate è lo stesso: o trovi la caletta o sgomiti nel rumore.","copy_editable":"Primo caldo serio, tutti nella stessa baia.\n\nA giugno/luglio sul feed è identico: o ti sposti su un angolo tuo o fai a spallate con chi posta la stessa roba.","image_description":"Costa rocciosa o acqua scura vista dall'alto, luce estiva cruda.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W26","week":26,"publish_date":"2027-06-29","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Dietro le quinte","topic_area":"Organizzazione","post_title":"Scontrino perso","scene_hook":"Ho perso lo scontrino di una cosa che dovevo cambiare.","metaphor_connection":"I dettagli noiosi (archivio, metodo, file nominati bene) ti salvano quando scoppia il caos.","copy_editable":"Perso lo scontrino proprio il giorno in cui serviva.\n\nLa parte noiosa del lavoro — cartelle, backup, note — non fa flex, ma ti salva quando salta tutto.","image_description":"Mano che cerca in tasche o ricevute spiegazzate su un bancone.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W27","week":27,"publish_date":"2027-07-06","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Dietro le quinte","topic_area":"Set & Trasferte","post_title":"Quattro ore","scene_hook":"In trasferta ho dormito quattro ore e mi sono venute le idee migliori.","metaphor_connection":"La stanchezza toglie il filtro del 'troppo educato' e lascia uscire l'istinto.","copy_editable":"Quattro ore di sonno in trasferta e metà delle idee migliori dell'anno.\n\nQuando sei stanco perdi il filtro 'da bravo professionista' e tiri fuori la botta vera.","image_description":"Ritratto stanco ma lucido in auto o in treno, luce dell'alba.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W28","week":28,"publish_date":"2027-07-13","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Mestiere","topic_area":"Portfolio & Memoria","post_title":"Album stampato","scene_hook":"Ho guardato un vecchio album stampato invece di scrollare il rullino.","metaphor_connection":"Un progetto ha un altro peso quando lo tieni fermo invece di farlo scorrere.","copy_editable":"Sfogliato un album stampato invece di scorrere il rullino.\n\nLe cose che restano davvero sono quelle che reggono anche fuori dallo schermo. Il resto è zero peso.","image_description":"Mani che sfogliano stampe fotografiche su un tavolo, luce morbida.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W29","week":29,"publish_date":"2027-07-20","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Hot take","topic_area":"Clienti & Fiducia","post_title":"Fai tu","scene_hook":"Ho ordinato al bar dicendo 'fai tu' e mi è arrivato qualcosa che non avrei mai scelto.","metaphor_connection":"Il valore di fidarsi di un creativo senza micro-gestirlo.","copy_editable":"Al bancone: 'fai tu'. Arrivata una roba che non avrei mai ordinato, ma ci stava.\n\nSe chiami qualcuno per la sua testa e poi gli detti ogni millimetro, stai solo pagando un esecutore caro.","image_description":"Bicchiere o piatto inatteso sul bancone di un bar, scatto veloce.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W30","week":30,"publish_date":"2027-07-27","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Identità","topic_area":"Burnout & Focus","post_title":"Modalità aereo","scene_hook":"Ho saltato la palestra e mi sono fatto una passeggiata in città col telefono in modalità aereo.","metaphor_connection":"Ricaricare la testa serve più che fare l'ennesimo corso di aggiornamento.","copy_editable":"Saltato l'allenamento, camminata in modalità aereo.\n\nNon serve sempre un altro corso o un altro tool. A volte serve solo zero sbatti e spegnere il feed per due ore.","image_description":"Camminata solitaria lungo un marciapiede, ombra lunga, taglio minimal.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W31","week":31,"publish_date":"2027-08-03","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Trend","topic_area":"Sguardo","post_title":"Lampione storto","scene_hook":"Ho visto un turista fotografare un lampione storto per dieci minuti.","metaphor_connection":"L'occhio non è cosa guardi, è da dove ti metti per guardarlo.","copy_editable":"Dieci minuti a guardare uno che fotografava un lampione storto.\n\nIl soggetto conta meno dell'angolo. Quasi tutto è interessante se cambi posizione, onesto.","image_description":"Lampione inclinato contro un cielo pulito, composizione essenziale.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W32","week":32,"publish_date":"2027-08-10","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Hot take","topic_area":"Cultura Lavorativa","post_title":"Agosto umano","scene_hook":"A metà agosto i miei messaggi di lavoro avevano tutti un tono più umano.","metaphor_connection":"Peccato che ci serva il caldo per smettere di scrivere come dei robot.","copy_editable":"Ad agosto scrivono tutti come esseri umani. A settembre tornano i robot. Boh, inspiegabile.\n\nForse il problema non è il lavoro, è la recita che facciamo appena riapre l'agenda.","image_description":"Screenshot fittizio/minimal o nota su telefono con testo 'ok ci vediamo dopo, tranqui'.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W33","week":33,"publish_date":"2027-08-17","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Dietro le quinte","topic_area":"Imprevisti","post_title":"Pallina caduta","scene_hook":"Ho mangiato il gelato mentre camminavo e mi è caduta una pallina.","metaphor_connection":"Gli imprevisti di set o te li fai rovinare o ci costruisci lo scatto migliore.","copy_editable":"Gelato a terra dopo tre passi.\n\nSul set è identico: o ti incazzi per l'imprevisto o ci costruisci sopra la roba più vera della giornata.","image_description":"Asfalto chiaro con ombra netta, scatto dall'alto, ironico.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W34","week":34,"publish_date":"2027-08-24","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Mestiere","topic_area":"Pianificazione","post_title":"Quaderno bianco","scene_hook":"Ho aperto il quaderno di settembre ancora bianco e mi ha messo più carica del caffè.","metaphor_connection":"Ripartire bene significa scegliere 2 cose da spingere, non 10 da tamponare.","copy_editable":"Quaderno bianco a fine agosto: più carica di un doppio espresso.\n\nRipartire non vuol dire fare tutto, vuol dire scegliere due cose da spingere e zero sbatti per il resto.","image_description":"Quaderno aperto con due righe scritte a mano, penna nera, luce pulita.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W35","week":35,"publish_date":"2027-08-31","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Identità","topic_area":"Network","post_title":"Stessa frequenza","scene_hook":"Ho incrociato un vecchio amico che fa un lavoro opposto al mio e ci siamo capiti al volo.","metaphor_connection":"La vera rete non è accumulare collegamenti, è incontrare chi ragiona con la stessa frequenza.","copy_editable":"Due mondi opposti, stessa frequenza in cinque minuti.\n\nSu LinkedIn contano zero i numeri dei collegamenti; contano le persone che capiscono il punto senza spiegoni.","image_description":"Due persone di spalle o in conversazione informale all'aperto, taglio documentario.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W36","week":36,"publish_date":"2027-09-07","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Dietro le quinte","topic_area":"Problem Solving","post_title":"Mezzo metro","scene_hook":"Sono tornato in studio e ho spostato la sedia di mezzo metro: sembrava un altro posto.","metaphor_connection":"A volte per sbloccare un progetto non serve rifarlo da capo, basta cambiare angolazione.","copy_editable":"Spostata la sedia di mezzo metro e sembrava un altro studio.\n\nQuando un progetto è bloccato non sempre serve rifarlo da zero: a volte basta cambiare punto di vista.","image_description":"Interno studio essenziale, sedia spostata rispetto al centro, luce laterale.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W37","week":37,"publish_date":"2027-09-14","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Hot take","topic_area":"Comunicazione Diretta","post_title":"Due righe","scene_hook":"Ho riletto una mail che stavo per inviare incazzato e l'ho accorciata a due righe.","metaphor_connection":"Più sei diretto, meno rischi di sembrare passivo-aggressivo o insicuro.","copy_editable":"Bozza incazzata ridotta a due righe.\n\nEssere diretti non è essere stronzi: è risparmiare tempo e zero drama a te e a chi legge.","image_description":"Dettaglio schermo/testo sfocato o foglio con due righe essenziali.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W38","week":38,"publish_date":"2027-09-21","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Trend","topic_area":"Gestione Crisi","post_title":"Sotto il portico","scene_hook":"Primo temporale serio: tutti a correre, io fermo sotto il portico a sentire il suono.","metaphor_connection":"Nel caos dei lanci e delle scadenze vince chi mantiene il polso fermo.","copy_editable":"Temporale improvviso, tutti di corsa, io fermo sotto il portico.\n\nQuando parte il panico per una scadenza o un lancio, chi tiene il polso fermo fa la differenza.","image_description":"Pioggia battente oltre un arco/portico, contrasto netto.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W39","week":39,"publish_date":"2027-09-28","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Mestiere","topic_area":"Funzione vs Forma","post_title":"Scarpe scomode","scene_hook":"Ho comprato un paio di scarpe scomode ma bellissime e le ho tenute un'ora.","metaphor_connection":"L'estetica senza funzione dura quanto una campagna senza strategia.","copy_editable":"Bellissime in vetrina, insostenibili dopo un'ora.\n\nL'estetica senza funzione è solo cope da designer: dura il tempo di uno screenshot.","image_description":"Dettaglio scarpe su marciapiede, inquadratura bassa.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W40","week":40,"publish_date":"2027-10-05","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Dietro le quinte","topic_area":"Feedback","post_title":"Fuori bolla","scene_hook":"Ho chiesto un parere a una persona che non sa nulla del mio lavoro.","metaphor_connection":"La miglior revisione creativa te la fa chi non usa le tue stesse parole.","copy_editable":"Fatto vedere un lavoro a chi non c'entra nulla con il settore.\n\nSe non capisce il senso in tre secondi, zero scuse: il problema non è il pubblico, è il framing.","image_description":"Conversazione informale con immagine AI ad hoc di Lorenzo in stile editoriale.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W41","week":41,"publish_date":"2027-10-12","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Trend","topic_area":"Video Breve","post_title":"Volume zero","scene_hook":"Ho guardato un film con il volume al minimo per non svegliare nessuno.","metaphor_connection":"Se il tuo video funziona anche senza audio, hai vinto.","copy_editable":"Film a volume zero, capito quasi tutto.\n\nNei contenuti brevi il ritmo visivo viene prima: se serve la musica per reggere la scena, il montaggio è debole.","image_description":"Frame cinematografico con sottotitoli minimali, tono scuro.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W42","week":42,"publish_date":"2027-10-19","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Identità","topic_area":"Vincoli","post_title":"Luce del monitor","scene_hook":"Mi si è rotta la lampada della scrivania e ho lavorato solo con la luce del monitor.","metaphor_connection":"Avere dei limiti tecnici ti costringe a diventare più furbo.","copy_editable":"Lampada KO, solo luce del monitor.\n\nI vincoli stretti non ti fermano: ti costringono a togliere il superfluo. Zero sbatti.","image_description":"Viso illuminato solo dalla luce fredda di uno schermo al buio, taglio raw.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W43","week":43,"publish_date":"2027-10-26","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Hot take","topic_area":"Minimalismo","post_title":"Cinque maglie nere","scene_hook":"Ho fatto il cambio stagione e ho capito che avevo 5 maglie nere uguali.","metaphor_connection":"Quando un brand dice di essere 'minimal' spesso sta solo evitando di scegliere.","copy_editable":"Cinque maglie nere identiche nell'armadio.\n\nOnesto: a volte 'minimal' è solo la parola comoda per dire che non hai avuto il coraggio di scegliere.","image_description":"Armadio aperto con capi neri allineati, estetica secca.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W44","week":44,"publish_date":"2027-11-02","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Dietro le quinte","topic_area":"Storytelling","post_title":"In taxi","scene_hook":"Pioveva e ho preso un taxi: l'autista mi ha raccontato la sua vita in 8 minuti.","metaphor_connection":"Lo storytelling vero non si costruisce a tavolino, succede quando ascolti.","copy_editable":"Otto minuti di taxi sotto la pioggia, storia vera che batte qualsiasi copy.\n\nLe storie migliori non si inventano in riunione: si intercettano, zero filtri.","image_description":"Finestrino appannato con luci del traffico, taglio intimo.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W45","week":45,"publish_date":"2027-11-09","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Mestiere","topic_area":"Confini","post_title":"Caffè veloce","scene_hook":"Ho rifiutato un caffè 'veloce' perché sapevo che sarebbe durato due ore.","metaphor_connection":"Proteggere il tempo è l'unico modo per tenere alta la qualità di quello che esce.","copy_editable":"Detto no a un 'caffè veloce' da due ore.\n\nDifendere il tempo non è arroganza: è l'unico modo per non consegnare roba mediocre.","image_description":"Tazzina vuota o nota 'no call' su sfondo minimal.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W46","week":46,"publish_date":"2027-11-16","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Trend","topic_area":"Identità Visiva","post_title":"Lettera spenta","scene_hook":"Ho visto un'insegna al neon con una lettera spenta e funzionava meglio così.","metaphor_connection":"L'imperfezione voluta è spesso la cosa che ti fa ricordare un marchio.","copy_editable":"Insegna al neon con una lettera spenta: impossibile dimenticarla.\n\nA volte il difetto diventa il flex vero, il marchio di fabbrica.","image_description":"Insegna luminosa parzialmente spenta di notte, grana analogica.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W47","week":47,"publish_date":"2027-11-23","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Hot take","topic_area":"Rumore & Posizionamento","post_title":"Black Friday muto","scene_hook":"Mi sono arrivate 40 email del Black Friday in un giorno: non ne ho aperta mezza.","metaphor_connection":"Quando tutti urlano lo stesso sconto, la vera mossa disruptive è restare calmi.","copy_editable":"40 mail di sconti imperdibili, zero aperte.\n\nQuando tutti urlano la stessa promo, il silenzio è l'unico flex vero.","image_description":"Schermo o inbox con notifiche sfocate, tono secco.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W48","week":48,"publish_date":"2027-11-30","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Dietro le quinte","topic_area":"Archivio","post_title":"Sul muro","scene_hook":"Ho stampato una foto fatta l'anno scorso e l'ho messa sul muro.","metaphor_connection":"Dare forma fisica a un'idea ti fa vedere subito se regge nel tempo.","copy_editable":"Stampata una foto dell'anno scorso e attaccata al muro.\n\nSe regge ancora fuori dal feed, allora non era solo botta di culo.","image_description":"Stampa fotografica fissata con nastro adesivo su muro bianco/grezzo.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W49","week":49,"publish_date":"2027-12-07","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Trend","topic_area":"Fine Anno","post_title":"Wrapped finti","scene_hook":"Ho visto i primi bilanci dell'anno sui social: tutti hanno 'spaccato'.","metaphor_connection":"La parte più utile dell'anno è quasi sempre quella che nessuno pubblica.","copy_editable":"Tutti hanno 'spaccato' nei bilanci di dicembre.\n\nOnesto: le cose che ti fanno crescere davvero sono quasi sempre quelle che non entrano nella slide celebrativa.","image_description":"Grafica minimale con testo 'non tutto è andato liscio' su sfondo scuro.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W50","week":50,"publish_date":"2027-12-14","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Mestiere","topic_area":"Chiusura","post_title":"Ultimo set","scene_hook":"Ho spento la luce dello studio un'ora prima del solito.","metaphor_connection":"Capire quando fermarsi è un atto creativo tanto quanto produrre.","copy_editable":"Spento lo studio un'ora prima del solito.\n\nSapere quando staccare è parte del mestiere, zero sensi di colpa.","image_description":"Interruttore o stanza che si svuota, luce residua.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W51","week":51,"publish_date":"2027-12-21","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Identità","topic_area":"Bilancio 2027","post_title":"Tre parole","scene_hook":"Ho aperto la cartella '2027' e ho lasciato dentro solo tre parole.","metaphor_connection":"Meno buoni propositi, più direzione chiara.","copy_editable":"Cartella 2027: dentro solo tre parole.\n\nNiente lista infinita di propositi cringe. Solo la direzione giusta per ripartire.","image_description":"Schermo o cartella digitale minimalista con tre parole in evidenza.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"},{"id":"LI-2027-W52","week":52,"publish_date":"2027-12-28","day_of_week":"Tuesday","publish_time":"09:00","timezone":"Europe/Rome","channel":"LinkedIn","author":"Lorenzo Vigini","pillar":"Identità","topic_area":"Chiusura Anno & 2028","post_title":"Fine giro","scene_hook":"Ho guardato il rullino del 2027 e metà delle foto più belle erano storte o mosse.","metaphor_connection":"A fine anno conta cosa ha avuto energia vera, non cosa era perfetto.","copy_editable":"Ho aperto il rullino del 2027 prima di chiudere tutto.\n\nOnesto: metà delle foto più forti erano storte, mosse o fatte di corsa. Esattamente come i progetti che poi ti restano in testa.\n\nNel 2028 zero sbatti per la perfezione finta. Ci si becca a gennaio.","image_description":"Contact sheet minimalista con scatti mossi e analogici in bianco e nero, grana 35mm, chiusura anno.","tov_check_status":"OK","tov_notes":"Prima persona + registro diretto/Gen Z + zero buzzword","compliance_notes":"No Softime leak/NDA; ScuolaZoo ok su ritmo/campo","status":"Draft"}]};
  var PLAN_DATES={};PLAN_2027.posts.forEach(function(p){PLAN_DATES[p.week]=p.publish_date});
  var PLAN_PILLAR_IDS={'Identità':'p1','Hot take':'p2','Dietro le quinte':'p3','Mestiere':'p4','Trend':'p5'};
  function planPillarId(name){return PLAN_PILLAR_IDS[name]||'p1'}

  function defaultProfile(){
    return {
      name:'Lorenzo Vigni',
      role:'Head of Communication · Art Director',
      audience:'Founder, PMI e team marketing che cercano un partner creativo per comunicare meglio.',
      tone:'Diretto, concreto, visivo. Poche parole, esempi veri, zero guru.',
      goal:'1 post a settimana e 10 conversazioni di qualità al mese.',
      offer:'Comunicazione, art direction e contenuti per brand e progetti.',
      formats:FORMATS.slice(),
      pillars:[
        {id:'p1',name:'Identità',desc:'Chi sono, cosa faccio e come voglio essere riconosciuto.',color:'blue'},
        {id:'p2',name:'Hot take',desc:'Opinioni dirette su comunicazione, uffici e brand.',color:'coral'},
        {id:'p3',name:'Dietro le quinte',desc:'Produzione, set, trasferte e ritmi reali sul campo.',color:'mint'},
        {id:'p4',name:'Mestiere',desc:'Foto, video, art direction, copy e direzione creativa.',color:'blue'},
        {id:'p5',name:'Trend',desc:'Segnali, algoritmi, AI e cultura che cambiano il lavoro.',color:'coral'}
      ]
    };
  }

  function defaultRadar(){
    return [
      {
        id:'radar-1',pillar:'p5',format:'Testo',score:95,dateLabel:'28 nov 2026',window:'Questa settimana',status:'new',
        title:'L’algoritmo LinkedIn legge i temi, non solo l’engagement',
        source:'LinkedIn-master · LinkedIn trends for 2027',sourceUrl:'https://linkedin-master.co.il/en/linkedin-trends-2027/',
        proof:'LinkedIn sta spostando il ranking verso modelli linguistici che capiscono l’argomento di un post e a chi può interessare.',
        why:'Ti riguarda da vicino: hai una voce visiva e tanti anni di comunicazione, ma il feed 2027 premia chi sceglie 2-3 territori riconoscibili. È il momento di trasformare il tuo mix in una firma.',
        angles:[
          {label:'Perché pubblicare di tutto ti nasconde',hook:'Per anni ti hanno detto di parlare di tutto. Nel 2027 è il modo più veloce per non essere visto.',outline:'Cosa è cambiato nel ranking; perché i temi battono i follower; i 2-3 argomenti che ripeterai per 90 giorni.',cta:'Su quali temi vuoi essere riconosciuto quest’anno? Scrivimelo nei commenti.',visual:'Testo + schema a 3 colonne disegnato a mano, stile taccuino creativo.'},
          {label:'Il mio posizionamento in 3 parole',hook:'Se il tuo feed spiegasse chi sei con tre parole, quali sarebbero? Le mie le ho scelte ieri.',outline:'Da comunicazione a design a AI: perché restringere mi sta facendo arrivare più idee giuste; come scelgo un tema e cosa lascio fuori.',cta:'Prova anche tu: qual è il tuo territorio? Ci ragioniamo insieme.',visual:'Carosello-manifesto con 3 parole grandi e una nota a margine.'}
        ]
      },
      {
        id:'radar-2',pillar:'p4',format:'Carosello',score:91,dateLabel:'22 dic 2026',window:'Prossimi 10 giorni',status:'new',
        title:'Caroselli e multi-immagine battono il video per engagement',
        source:'Metricool · Social Media Trends 2027',sourceUrl:'https://metricool.com/social-media-trends/',
        proof:'Nel 2026 caroselli e post multi-immagine sono stati gli unici formati nella top 3 per impression, interazioni e click; il video cresce, ma per post rende meno.',
        why:'Qui hai un vantaggio vero: sai comporre immagini e raccontare con ritmo. Un carosello fatto con occhio da art director può diventare il tuo formato firma senza dover diventare un videomaker.',
        angles:[
          {label:'Carosello, testo, video: il test',hook:'Ho preso la stessa idea e l’ho trasformata in testo, carosello e video. Ha vinto il formato che non ti aspetti.',outline:'Stessa idea, tre formati; cosa cambia nella prima pagina; dove le persone si fermano e salvano; cosa rifarei.',cta:'Quale formato consumi di più su LinkedIn? Vota nei commenti.',visual:'Carosello split-screen con i tre formati e la pagina “vincitore”.'},
          {label:'Il carosello è una regia, non una slide',hook:'Il tuo carosello non è una presentazione. È una scena in due secondi.',outline:'Copertina = promessa; seconda pagina = tensione; ritmo delle pagine; quando usare solo una idea per slide.',cta:'Salvalo per la prossima grafica e mostrami la tua prima pagina.',visual:'Prima/dopo di una copertina: versione slide noiosa vs versione cinematografica.'}
        ]
      },
      {
        id:'radar-3',pillar:'p2',format:'Testo',score:89,dateLabel:'17 dic 2026',window:'Questa settimana',status:'new',
        title:'L’AI generica perde valore: vince l’esperienza umana',
        source:'Spinutech · 6 LinkedIn Marketing Trends for 2027',sourceUrl:'https://www.spinutech.com/digital-marketing/social/platforms/linkedin/6-linkedin-marketing-trends-for-2027/',
        proof:'Con l’aumento dei contenuti prodotti con AI, LinkedIn riduce la distribuzione di testi generici e premia prospettive originali ed esperienza reale.',
        why:'Lavori proprio sull’incrocio tra AI e creatività. Puoi mostrare come usarla davvero, con il tuo gusto e i tuoi errori: è esattamente il contenuto che i lettori stanno imparando a riconoscere e apprezzare.',
        angles:[
          {label:'Uso l’AI ogni giorno, ma non le lascio scrivere al posto mio',hook:'Uso l’AI ogni giorno. Ma il post che stai leggendo non l’ha scritto lei.',outline:'Cosa faccio fare all’AI; dove entra il mio giudizio; 3 cose che non delego mai; il risultato che si vede nei miei progetti.',cta:'Qual è la cosa che non deleghi mai all’AI?',visual:'Foto del mio desk/personale + screenshot del processo in overlay, tono caldo.'},
          {label:'Quello che si vede subito in un contenuto AI',hook:'C’è una frase che smonto ogni volta che apre un testo. Si vede l’AI a metri di distanza.',outline:'Tono piatto e frasi intercambiabili; esempi senza cicatrici; perché la specificità è la nuova differenza; una riscrittura dal vivo.',cta:'Incolla una frase che ti sa di AI: la smontiamo insieme.',visual:'Testo prima/dopo con annotazioni rosse da art director.'}
        ]
      },
      {
        id:'radar-4',pillar:'p4',format:'Video breve',score:84,dateLabel:'10 dic 2026',window:'Da sperimentare',status:'new',
        title:'Video breve: la distribuzione cresce, la qualità media è ancora bassa',
        source:'LinkedIn-master · Socialpost · LinkedIn Trends 2027',sourceUrl:'https://socialpost.ai/blog/linkedin-trends-2027',
        proof:'LinkedIn spinge i video brevi e i creator format, ma per post i caroselli tengono la loro; un video con un solo messaggio e sottotitoli resta chiaro e facile da seguire.',
        why:'Non serve diventare influencer: basta usare il tuo occhio visivo per alzare l’asticella di un formato ancora pieno di webcam senza luce. Un dietro le quinte di 45 secondi può portarti nuove persone.',
        angles:[
          {label:'45 secondi dietro le quinte di una direzione artistica',hook:'Ti mostro cosa succede nei 45 secondi prima di un visual che funziona.',outline:'Il brief sul tavolo; la scelta della luce/colore; lo scarto che spiega il perché; il risultato finale senza voce fuori campo.',cta:'Vuoi vedere un’altra scena del processo?',visual:'Video verticale 45’’, sottotitoli bruciati, piano fisso sul set con mani in azione.'},
          {label:'Il video come un poster che si muove',hook:'Non è un tutorial. È un poster che si muove per 30 secondi.',outline:'Una sola idea; una cornice visiva forte; movimento di macchina minimo; testo grande; chiusura netta senza CTA urlata.',cta:'Salva il video come riferimento per il tuo prossimo esperimento.',visual:'Clip verticale 30’’, palette #0B57D0 e corallo, titolo cinetico.'}
        ]
      },
      {
        id:'radar-5',pillar:'p5',format:'Carosello',score:82,dateLabel:'16 dic 2026',window:'Entro la settimana',status:'new',
        title:'LinkedIn è diventato una fonte per le risposte AI: contano articoli e contenuti salvabili',
        source:'LinkedIn-master · Spinutech · 2027 trends',sourceUrl:'https://www.spinutech.com/digital-marketing/social/platforms/linkedin/6-linkedin-marketing-trends-for-2027/',
        proof:'I contenuti LinkedIn sono tra le fonti più citate dai motori di risposta; il consiglio per i brand è pubblicare contenuti originali, utilità pratica e articoli approfonditi.',
        why:'La tua credibilità da Head of Communication può diventare un asset cercabile: checklist, schemi e criteri decisionali sono esattamente i contenuti che le persone salvano e che gli assistenti citano.',
        angles:[
          {label:'Checklist: come rendere un contenuto “citabile” da un’AI',hook:'Se un’AI dovesse spiegare il tuo metodo, saprebbe da dove partire?',outline:'Un tema per contenuto; una domanda esplicita nell’apertura; numeri e criteri chiari; un riassunto salvabile in chiusura.',cta:'Salva la checklist e mandala a chi ancora scrive post che iniziano con “Oggi parliamo di…”.',visual:'Carosello checklist numerata, sfondo bianco, tipografia forte, una spunta per pagina.'},
          {label:'Ti spiego perché il mio ultimo post non era per te',hook:'Questo contenuto non è per tutti. E finalmente so per chi è.',outline:'Il pubblico preciso; il problema che risolve; cosa lascio fuori apposta; come scegliere il proprio terreno invece di inseguire tutti.',cta:'Se ti riconosci in questo pubblico, scrivimi “io”.',visual:'Testo + grafica editoriale con un riquadro “Non per tutti”.'}
        ]
      },
      {
        id:'radar-6',pillar:'p4',format:'Testo',score:80,dateLabel:'05 nov 2026',window:'Questa settimana',status:'new',
        title:'Le aziende cercano creator B2B per competenze, non per numero di follower',
        source:'Marketing Week · B2B creators · 2026',sourceUrl:'https://www.marketingweek.com/b2b-influencers-boring-to-boring/',
        proof:'Il 59% dei buyer B2B consuma contenuti di creator direttamente su LinkedIn; i creator attivi sono cresciuti del 60% dal 2024 e il creator marketing è tra le leve con il ROI più forte.',
        why:'È il ponte tra la tua voce personale e il lavoro freelance. Un post che mostra come pensi e lavori può essere letto da un brand che cerca proprio una direzione creativa capace di parlare all’azienda.',
        angles:[
          {label:'Le aziende non comprano contenuti, comprano un punto di vista',hook:'Non vendo post. Vendo il modo in cui guardo un problema prima di trasformarlo in comunicazione.',outline:'Cosa guardo in un brand prima di lavorare; un caso reale senza nomi; perché il gusto è una competenza strategica; come scelgo i collaboratori.',cta:'Azienda o collega che cerca una voce creativa: parliamone in DM.',visual:'Foto editoriale del tuo proceso creativo + titolo grande in overlay.'},
          {label:'Freelance: 3 domande che faccio prima di dire sì',hook:'Tre domande prima di accettare un progetto. Se il cliente non sa rispondere, il problema non è il budget.',outline:'Com’è fatta l’azienda oltre al logo; chi decide e chi approva; che cosa succede dopo la pubblicazione; quando dico no.',cta:'Progetti in cui la direzione creativa conta davvero: la mia inbox è aperta.',visual:'Testo + carosello di 3 card domande, stile agendina con note a penna.'}
        ]
      }
    ];
  }

  function planMonthFromDate(dateStr){
    var mm=Number(String(dateStr||'').slice(5,7));
    return mm>=1&&mm<=12?MONTHS[mm-1]:MONTHS[0];
  }

  function defaultPlanPosts(){
    var dayMap={Monday:'Lunedì',Tuesday:'Martedì',Wednesday:'Mercoledì',Thursday:'Giovedì',Friday:'Venerdì',Saturday:'Sabato',Sunday:'Domenica'};
    return PLAN_2027.posts.map(function(src){
      var w=String(src.week);
      return {
        id:'li-2027-w'+(w.length<2?'0'+w:w),n:src.week,week:src.week,month:planMonthFromDate(src.publish_date),publishDate:src.publish_date,
        title:src.post_title,category:src.pillar,pillar:planPillarId(src.pillar),topicArea:src.topic_area,format:'Testo',day:dayMap[src.day_of_week]||'Martedì',time:src.publish_time||'09:00',status:'approved',platform:src.channel||'LinkedIn',timezone:src.timezone||'Europe/Rome',author:src.author||'Lorenzo Vigini',
        excerpt:src.scene_hook||'',body:src.copy_editable||'',outline:src.metaphor_connection||'',cta:'',visual:src.image_description||'',planStatus:src.status||'Draft',tovCheckStatus:src.tov_check_status||'',tovNotes:src.tov_notes||'',complianceNotes:src.compliance_notes||'',
        checklist:{text:!!src.copy_editable,graphic:false,scheduled:false},publishedAt:null,metrics:null,images:[],schedule:null
      };
    });
  }

  function defaultState(){
    var now=Date.now();
    var boot=Date.parse('2026-12-22T09:30:00Z');
    return {
      version:2,
      planVersion:PLAN_VERSION,
      plan:{id:PLAN_VERSION,title:PLAN_2027.meta.project,author:PLAN_2027.meta.author,cadence:PLAN_2027.meta.cadence,tovRules:PLAN_2027.meta.tov_rules},
      profile:defaultProfile(),
      radar:defaultRadar(),
      radarUpdatedAt:boot,
      posts:defaultPlanPosts(),
      ideas:[],
      kpis:{impressions:24500,engagement:8.4,followers:120,source:'demo'},
      analytics:{
        trend:[
          {label:'Lug',value:8200},{label:'Ago',value:10600},{label:'Set',value:12900},
          {label:'Ott',value:15800},{label:'Nov',value:19800},{label:'Dic',value:24500}
        ],
        formats:[
          {name:'Carosello',value:11.2},{name:'Video breve',value:9.8},{name:'Testo',value:8.4},{name:'Foto',value:6.9}
        ]
      }
    };
  }

  var state=loadState();
  var currentView='piano';
  var homeTab='piano';
  var ideasTab='radar';
  var radarFilter='all';
  var calMonth=0;
  var deferredInstall=null;
  var recognition=null;
  var listening=false;
  var toastTimer=null;
  var live={data:null,status:'idle',fetchedAt:0,error:null};
  var liveTimer=null;

  function normalizeState(obj){
    if(!obj||typeof obj!=='object'||!Array.isArray(obj.posts)||!Array.isArray(obj.ideas))return defaultState();
    var base=defaultState();
    if(obj.planVersion!==PLAN_VERSION){
      obj.posts=base.posts;obj.ideas=[];obj.radar=base.radar;obj.radarUpdatedAt=base.radarUpdatedAt;obj.planVersion=PLAN_VERSION;obj.plan=base.plan;
      obj.profile=Object.assign({},base.profile,(obj.profile&&typeof obj.profile==='object')?obj.profile:{});
      obj.profile.pillars=base.profile.pillars;
    }
    if(!obj.profile||typeof obj.profile!=='object'||!Array.isArray(obj.profile.pillars)||!obj.profile.pillars.length)obj.profile=base.profile;
    else{
      ['name','role','audience','tone','goal','offer'].forEach(function(k){if(typeof obj.profile[k]!=='string')obj.profile[k]=base.profile[k]});
      if(!Array.isArray(obj.profile.formats)||!obj.profile.formats.length)obj.profile.formats=base.profile.formats;
    }
    if(!Array.isArray(obj.radar)||!obj.radar.length)obj.radar=base.radar;
    if(!obj.radarUpdatedAt)obj.radarUpdatedAt=base.radarUpdatedAt;
    if(!obj.kpis)obj.kpis=base.kpis;
    if(!obj.kpis.source)obj.kpis.source='demo';
    if(!obj.analytics||!Array.isArray(obj.analytics.formats)||!obj.analytics.formats.length||!Array.isArray(obj.analytics.trend)||!obj.analytics.trend.length)obj.analytics=base.analytics;
    var fallbackPillar={'Strategia':'p1','Tech & AI':'p3','Personal branding':'p1','Storytelling':'p1','Dati & insight':'p1','Contenuti':'p1','Altro':'p1'};
    obj.posts.forEach(function(post){
      if(!post.pillar)post.pillar=fallbackPillar[post.category]||'p1';
      if(!post.format)post.format='Testo';
      if(typeof post.outline!=='string')post.outline=post.excerpt||'';
      if(typeof post.cta!=='string')post.cta='';
      if(typeof post.visual!=='string')post.visual='';
      if(typeof post.bodyEdited!=='boolean'){
        var sourcePost=null;
        if(PLAN_2027&&Array.isArray(PLAN_2027.posts)){
          for(var pi=0;pi<PLAN_2027.posts.length;pi++){
            if(Number(PLAN_2027.posts[pi].week)===Number(post.week)){sourcePost=PLAN_2027.posts[pi];break}
          }
        }
        post.bodyEdited=!!(sourcePost&&String(post.body||'').trim()!==String(sourcePost.copy_editable||'').trim());
        if(post.bodyEdited&&post.originalBrief===undefined)post.originalBrief={excerpt:sourcePost.scene_hook||post.excerpt||'',outline:sourcePost.metaphor_connection||post.outline||'',cta:'',visual:sourcePost.image_description||post.visual||''};
      }
      if(post.originalBrief===undefined)post.originalBrief=null;
      if(typeof post.contentUpdatedAt!=='number')post.contentUpdatedAt=0;
      if(!post.checklist||typeof post.checklist!=='object')post.checklist={text:false,graphic:false,scheduled:false};
      if(post.metrics===undefined)post.metrics=null;
      if(!Array.isArray(post.images))post.images=[];
      if(post.schedule===undefined)post.schedule=null;
      else if(post.schedule&&typeof post.schedule==='object'){
        if(typeof post.schedule.local!=='string'||!post.schedule.local)post.schedule=null;
        else{
          if(typeof post.schedule.at!=='number'||!isFinite(post.schedule.at))post.schedule.at=parseLocalDateTime(post.schedule.local)||0;
          if(!post.schedule.timezone)post.schedule.timezone='Europe/Rome';
          if(typeof post.schedule.linkedin!=='boolean')post.schedule.linkedin=false;
          if(typeof post.schedule.needsUpdate!=='boolean')post.schedule.needsUpdate=false;
          if(!post.schedule.at){try{post.schedule=null}catch(err){}}
        }
      }else if(post.schedule!==null)post.schedule=null;
    });
    obj.ideas.forEach(function(idea){
      if(!idea.pillar)idea.pillar='p1';
      if(!idea.format)idea.format='Testo';
      if(typeof idea.outline!=='string')idea.outline='';
      if(typeof idea.cta!=='string')idea.cta='';
      if(typeof idea.visual!=='string')idea.visual='';
      if(!idea.createdAt)idea.createdAt=Date.now();
    });
    obj.version=2;obj.planVersion=PLAN_VERSION;if(!obj.plan||typeof obj.plan!=='object')obj.plan=base.plan;
    return obj;
  }

  function loadState(){
    try{
      var raw=localStorage.getItem(STORE_KEY)||localStorage.getItem('miro.v1');
      if(!raw)return defaultState();
      var parsed=JSON.parse(raw),previous=parsed&&parsed.planVersion,normalized=normalizeState(parsed);
      if(previous!==PLAN_VERSION){try{localStorage.setItem(STORE_KEY,JSON.stringify(normalized))}catch(err){}}
      return normalized;
    }catch(err){return defaultState()}
  }
  function saveState(){try{localStorage.setItem(STORE_KEY,JSON.stringify(state));return true}catch(err){return false}}
  function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]})}
  function icon(name){return ICON[name]||''}
  function plannedPosts(){return state.posts.filter(function(p){return p.status==='approved'||p.status==='published'})}
  function approvedQueue(){return state.posts.filter(function(p){return p.status==='approved'}).sort(function(a,b){return a.week-b.week||a.n-b.n})}
  function publishedPosts(){return state.posts.filter(function(p){return p.status==='published'}).sort(function(a,b){return b.week-a.week})}
  function weekPost(){
    var q=approvedQueue();
    if(q.length)return q[0];
    var pub=publishedPosts();
    return pub.length?pub[pub.length-1]:null;
  }
  function monthForWeek(week){
    var mm=Number(String(PLAN_DATES[week]||'').slice(5,7));
    if(mm>=1&&mm<=12)return MONTHS[mm-1];
    return MONTHS[Math.min(11,Math.max(0,Math.floor((week-1)/4.35)))]
  }
  function fmtK(v,plus){
    var n=Number(v)||0;
    var out=n>=1000?(n/1000).toFixed(1).replace(/\.0$/,'')+'k':String(n);
    return (plus?'+':'')+out;
  }
  function fmtInt(v){var n=Number(v)||0;return (n>=10000?(n/1000).toFixed(1)+'k':n.toLocaleString('it-IT'))}
  function dateLabel(ts){
    var diff=Math.max(0,Date.now()-ts);
    if(diff<1000*60*60)return 'Adesso';
    if(diff<1000*60*60*24)return Math.max(1,Math.round(diff/1000/60/60))+' h fa';
    if(diff<1000*60*60*24*7)return Math.round(diff/1000/60/60/24)+' g fa';
    return new Date(ts).toLocaleDateString('it-IT',{day:'numeric',month:'short'});
  }

  /* ---------- v4.0: utilità data/ora, stato programmazione, live ---------- */
  function pad2(n){return (n<10?'0':'')+n}
  function parseLocalDateTime(v){
    var m=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(String(v||'').trim());
    if(!m)return NaN;
    var y=+m[1],mo=+m[2],d=+m[3],h=+m[4],mi=+m[5];
    if(mo<1||mo>12||d<1||d>31||h>23||mi>59)return NaN;
    var dt=new Date(y,mo-1,d,h,mi,0,0);
    if(dt.getFullYear()!==y||dt.getMonth()!==mo-1||dt.getDate()!==d||dt.getHours()!==h||dt.getMinutes()!==mi)return NaN;
    return dt.getTime();
  }
  function toLocalInput(ts){var dt=new Date(ts);return dt.getFullYear()+'-'+pad2(dt.getMonth()+1)+'-'+pad2(dt.getDate())+'T'+pad2(dt.getHours())+':'+pad2(dt.getMinutes())}
  function fmtDateTime(ts,short){
    var dt=new Date(ts);if(isNaN(dt.getTime()))return '';
    try{
      var opt=short?{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}:{weekday:'short',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'};
      return dt.toLocaleString('it-IT',opt).replace(',',' ·');
    }catch(err){return dt.toLocaleString()}
  }
  function fmtClock(ts){var dt=new Date(ts);try{return dt.toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'})}catch(err){return pad2(dt.getHours())+':'+pad2(dt.getMinutes())}}
  function untilLabel(ts){
    var diff=ts-Date.now();
    if(diff<=0)return 'orario passato';
    var mins=Math.round(diff/60000);if(mins<60)return 'tra '+mins+' min';
    var hrs=Math.round(diff/3600000);if(hrs<24)return 'tra '+hrs+' h';
    var days=Math.round(diff/86400000);if(days<=60)return 'tra '+days+' g';
    return 'tra '+Math.round(days/30)+' mesi';
  }
  function scheduleState(post){
    var s=post&&post.schedule;if(!s||!s.at)return {key:'none',label:''};
    if(post.status==='published')return {key:'published',label:'Pubblicato',at:s.at};
    if(s.linkedin)return {key:'linkedin',label:'Programmato su LinkedIn',at:s.at};
    if(s.needsUpdate)return {key:'stale',label:'Da aggiornare su LinkedIn',at:s.at};
    if(s.at<=Date.now())return {key:'due',label:'Da confermare',at:s.at};
    return {key:'requested',label:'Da inviare a Twin',at:s.at};
  }
  function statusBadgeHTML(post){
    if(post.status==='published')return '<span class="badge badge-mint">Pubblicato</span>';
    var st=scheduleState(post);
    if(st.key==='linkedin')return '<span class="badge badge-mint">Programmato</span>';
    if(st.key==='stale')return '<span class="badge badge-coral">Da aggiornare</span>';
    if(st.key==='requested')return '<span class="badge badge-accent">Da inviare</span>';
    if(st.key==='due')return '<span class="badge badge-coral">Da confermare</span>';
    return '<span class="badge badge-accent">Approvato</span>';
  }
  function dueLineHTML(post){
    if(post.status==='published')return 'Pubblicato con successo';
    if(post.schedule){
      var st=scheduleState(post);
      if(st.key==='linkedin')return 'Programmato: <strong>'+esc(fmtDateTime(post.schedule.at))+'</strong>';
      if(st.key==='stale')return 'Da aggiornare su LinkedIn: <strong>testo o immagine cambiati</strong>';
      if(st.key==='due')return 'Orario passato: <strong>'+esc(fmtDateTime(post.schedule.at))+'</strong> · da confermare';
      return 'Da inviare a Twin: <strong>'+esc(fmtDateTime(post.schedule.at))+'</strong>';
    }
    return 'In uscita: <strong>'+esc(post.day)+' ore '+esc(post.time)+'</strong>';
  }
  function liveKpis(){
    var d=live.data;if(!d||typeof d!=='object')return null;
    var w=d.windows||{},w90=w['90d']||null;
    if(!w90)return null;
    var acc=d.account||{};
    var imp=Number(w90.impressions)||0;
    var eng=w90.engagementRate!==undefined?Number(w90.engagementRate)||0:(imp?((Number(w90.interactions)||0)/imp*100):0);
    return {impressions:imp,engagement:eng,followers:Number(acc.followers)||0,real:true,source:'live',windowLabel:w90.label||'Ultimi 90 giorni'};
  }
  function applyLive(d){
    if(!d||typeof d!=='object')return false;
    var changed=false;
    (Array.isArray(d.published)?d.published:[]).forEach(function(entry){
      if(!entry||!entry.postId)return;
      var post=state.posts.filter(function(p){return p.id===entry.postId})[0];if(!post)return;
      var at=Date.parse(entry.at||entry.publishedAt||'');if(isNaN(at))at=post.publishedAt||Date.now();
      if(post.status!=='published'){post.status='published';post.publishedAt=at;changed=true}
      post.checklist=post.checklist||{};if(!post.checklist.scheduled){post.checklist.scheduled=true;changed=true}
      if(entry.metrics&&typeof entry.metrics==='object'){
        var m=entry.metrics,cur=post.metrics||{};
        var next={impressions:Number(m.impressions)||cur.impressions||0,engagement:m.engagement!==undefined?(Number(m.engagement)||0):(cur.engagement||0),followers:m.followers!==undefined?(Number(m.followers)||0):(cur.followers||0),bestTime:m.bestTime||cur.bestTime||post.time,updatedAt:Date.now(),source:'linkedin'};
        if(JSON.stringify(cur)!==JSON.stringify(next)){post.metrics=next;changed=true}
      }
    });
    (Array.isArray(d.schedule)?d.schedule:[]).forEach(function(entry){
      if(!entry||!entry.postId)return;
      var post=state.posts.filter(function(p){return p.id===entry.postId})[0];if(!post)return;
      var at=Date.parse(entry.at||'');if(isNaN(at))return;
      var cur=post.schedule||{};
      var local=entry.local||toLocalInput(at);
      var setAt=entry.setAt?Date.parse(entry.setAt):NaN;
      var contentAt=Number(post.contentUpdatedAt)||0;
      var stale=!!(contentAt&&(!isNaN(setAt)?contentAt>setAt+500:!!cur.needsUpdate));
      var next={local:local,at:at,timezone:entry.timezone||'Europe/Rome',createdAt:cur.createdAt||Date.now(),linkedin:!stale,needsUpdate:stale,linkedinSetAt:isNaN(setAt)?Date.now():setAt};
      if(cur.local!==next.local||cur.linkedin!==next.linkedin||!!cur.needsUpdate!==stale)changed=true;
      post.schedule=next;
      post.checklist=post.checklist||{};if(!post.checklist.scheduled){post.checklist.scheduled=true;changed=true}
    });
    return changed;
  }
  function liveUpdatedText(){
    var d=live.data;if(!d)return '';
    var upd=Date.parse(d.updatedAt||'');if(isNaN(upd))upd=live.fetchedAt||Date.now();
    return 'Snapshot LinkedIn: '+fmtDateTime(upd,true)+(live.fetchedAt?' · letto da Miró alle '+fmtClock(live.fetchedAt):'');
  }
  function refreshLive(opts){
    opts=opts||{};
    if(typeof fetch!=='function'){live.status='error';live.error='fetch non disponibile';return}
    if(live.status==='loading')return;
    live.status='loading';live.error=null;
    if(opts.ui)render();
    fetch('metrics.json?t='+Date.now(),{cache:'no-store',headers:{'Accept':'application/json'}})
      .then(function(res){if(!res||!res.ok)throw new Error('HTTP '+(res?res.status:'?'));return res.json()})
      .then(function(data){
        live.data=data||{};live.status='ok';live.fetchedAt=Date.now();
        var changed=false;try{changed=applyLive(live.data)}catch(err){}
        if(changed)saveState();
        render();
        if(opts.notify)toast('Insights aggiornati: '+liveUpdatedText());
      })
      .catch(function(err){
        live.status='error';live.error=String((err&&err.message)||err||'Errore');render();
        if(opts.notify)toast('Aggiornamento non riuscito: riprovo tra poco.');
      });
  }
  function startLiveAutoRefresh(){
    if(liveTimer)clearInterval(liveTimer);
    liveTimer=setInterval(function(){try{if(document.visibilityState!=='hidden')refreshLive()}catch(err){}},60000);
    try{document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')refreshLive()})}catch(err){}
  }

  function pillarById(id){return (state.profile&&state.profile.pillars||[]).filter(function(p){return p.id===id})[0]||{id:id||'p1',name:'Altro',color:'blue'}}
  function pillarName(id){return pillarById(id).name}
  function pillarBadge(id){var c=pillarById(id).color;return c==='coral'?'badge-coral':c==='mint'?'badge-mint':'badge-accent'}
  function monthIndexForWeek(week){var i=MONTHS.indexOf(monthForWeek(week));return i>=0?i:Math.min(11,Math.max(0,Math.floor((week-1)/4.35)))}
  function firstFreeWeek(){
    var used={};plannedPosts().forEach(function(p){used[p.week]=true});
    for(var i=1;i<=52;i++){if(!used[i])return i}
    return 52;
  }
  function postForWeek(w){return state.posts.filter(function(p){return p.week===w&&(p.status==='approved'||p.status==='published')})[0]||null}
  function realMetricsPosts(){return publishedPosts().filter(function(p){return p.metrics&&Number(p.metrics.impressions)>0})}
  function effectiveKpis(){
    var lk=liveKpis();
    if(lk)return lk;
    var list=realMetricsPosts();
    if(list.length){
      var imp=0,engWeighted=0,fol=0,simple=0;
      list.forEach(function(p){var m=p.metrics;var i=Number(m.impressions)||0;imp+=i;fol+=Number(m.followers)||0;var e=Number(m.engagement)||0;engWeighted+=e*i;simple+=e});
      return {impressions:imp,engagement:imp?engWeighted/imp:simple/list.length,followers:fol,real:true,source:'post'};
    }
    var k=state.kpis||{};
    return {impressions:Number(k.impressions)||0,engagement:Number(k.engagement)||0,followers:Number(k.followers)||0,real:k.source==='manual',source:k.source||'demo'};
  }
  function aggregateBy(posts,key){
    var map={};
    posts.forEach(function(p){
      var k=p[key]||'Altro';var i=Number(p.metrics.impressions)||0;var e=Number(p.metrics.engagement)||0;
      if(!map[k])map[k]={key:k,count:0,impressions:0,engWeighted:0,engagement:0};
      map[k].count++;map[k].impressions+=i;map[k].engWeighted+=e*i;
    });
    var arr=Object.keys(map).map(function(k){var x=map[k];x.engagement=x.impressions?x.engWeighted/x.impressions:0;return x});
    arr.sort(function(a,b){return b.engagement-a.engagement});
    return arr;
  }
  function learning(){
    var list=realMetricsPosts();
    var l={has:list.length>0,count:list.length,pillars:list.length?aggregateBy(list,'pillar'):[],formats:list.length?aggregateBy(list,'format'):[],topPillar:null,topFormat:null,avgEngagement:0};
    if(l.has){l.topPillar=l.pillars[0]||null;l.topFormat=l.formats[0]||null;l.avgEngagement=effectiveKpis().engagement}
    return l;
  }
  function radarScore(tr){
    var base=Number(tr.score)||76,l=learning();
    if(l.has){
      if(l.topPillar&&tr.pillar===l.topPillar.key)base+=5;
      if(l.topFormat&&tr.format===l.topFormat.key)base+=3;
    }
    return Math.min(100,Math.round(base));
  }
  function filledChecklistCount(post){var c=post.checklist||{};return ['text','graphic','scheduled'].filter(function(k){return !!c[k]}).length}
  function nextActions(){
    var actions=[],q=approvedQueue();
    if(q.length&&q[0].schedule){
      var sp=q[0],sst=scheduleState(sp);
      if(sst.key==='linkedin')actions.push({icon:'calendar',title:'Post #'+sp.n+' programmato',text:'Esce '+fmtDateTime(sp.schedule.at)+'. Se cambi testo o grafica, Miró ti chiede di inviarli di nuovo a Twin.',action:'open-post',id:sp.id});
      else if(sst.key==='due')actions.push({icon:'clock',title:'Post #'+sp.n+' da confermare',text:'L’orario previsto è passato: se è online, segnalo come pubblicato.',action:'open-post',id:sp.id});
      else actions.push({icon:'send',title:'Attiva il post #'+sp.n,text:'Programmazione pronta per '+fmtDateTime(sp.schedule.at)+': invia la coda a Twin.',action:'open-post',id:sp.id});
    }else if(q.length){
      var p=q[0],missing=[];
      if(!(p.checklist&&p.checklist.text))missing.push('testo');
      if(!(p.checklist&&p.checklist.graphic))missing.push('grafica');
      if(!(p.checklist&&p.checklist.scheduled))missing.push('programmazione');
      if(missing.length)actions.push({icon:'edit',title:'Completa il post #'+p.n,text:'Manca: '+missing.join(', ')+'.',action:'open-post',id:p.id});
      else actions.push({icon:'send',title:'Pubblica il post #'+p.n,text:'È tutto pronto: testo, grafica e programma.',action:'open-post',id:p.id});
    }else{
      actions.push({icon:'calendar',title:'Pianifica la settimana '+firstFreeWeek(),text:'Nessun post in coda: scegli un’idea e dalle una data.',action:'plan-slot',week:firstFreeWeek()});
    }
    var unsaved=(state.radar||[]).filter(function(t){return t.status!=='used'}).length;
    if(unsaved)actions.push({icon:'target',title:'Scegli un segnale dal Radar',text:unsaved+' spunti con il tuo angolo già pronto.',action:'go-radar'});
    var noMetrics=publishedPosts().filter(function(p){return !(p.metrics&&Number(p.metrics.impressions)>0)});
    if(noMetrics.length)actions.push({icon:'results',title:'Misura il post #'+noMetrics[0].n,text:'Aggiungi impression, engagement e follower.',action:'edit-metrics',id:noMetrics[0].id});
    if(actions.length<3&&state.ideas.length)actions.push({icon:'sparkles',title:state.ideas.length+' idee in backlog',text:'Scegli quella da portare in calendario.',action:'go-backlog'});
    return actions.slice(0,3);
  }

  function progressRing(week,count){
    var C=2*Math.PI*42;
    var mainLen=C*0.38, coralLen=C*0.085;
    return '<div class="ring" role="img" aria-label="Settimana '+week+', '+count+' '+(count===1?'post pubblicato':'post pubblicati')+'">'+
      '<svg viewBox="0 0 100 100" aria-hidden="true">'+
      '<circle class="ring-track" cx="50" cy="50" r="42"/>'+
      '<circle class="ring-main" cx="50" cy="50" r="42" stroke-dasharray="'+mainLen.toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-86 50 50)"/>'+
      '<circle class="ring-coral" cx="50" cy="50" r="42" stroke-dasharray="'+coralLen.toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-116 50 50)"/>'+
      '</svg><div class="ring-label"><span class="week">W '+week+'</span><span class="sep"></span><span class="num">'+count+'</span></div></div>';
  }

  function heroHTML(){
    var planned=plannedPosts();
    var published=publishedPosts();
    var count=planned.length;
    var done=published.length;
    var week=Math.max(1,1,published.reduce(function(m,p){return Math.max(m,p.week||1)},1));
    var pct=done?Math.max((done/52)*100,8):0;
    var next=approvedQueue()[0]||null;
    var nextLabel=next?(next.schedule?esc(fmtDateTime(next.schedule.at,true)):esc(next.day)+' • '+esc(next.category)):'Aggiungi la prossima idea';
    return '<section class="hero" aria-labelledby="heroTitle">'+
      '<div class="hero-top">'+progressRing(week,count)+
        '<div class="hero-actions"><button class="icon-btn" data-action="open-menu" aria-label="Apri il menu">'+icon('menu')+'</button><button class="icon-btn" data-action="open-profile" aria-label="Apri il profilo">'+icon('user')+'</button></div>'+
      '</div>'+
      '<div class="hero-copy">'+
        '<div class="eyebrow-row"><span class="badge badge-coral">2027</span><span class="badge badge-accent">MIRÓ</span></div>'+
        '<h1 id="heroTitle">Si parte.</h1>'+
        '<p class="hero-sub">'+count+' / 52 post pianificati quest\'anno</p>'+
        '<p class="hero-goal">Traguardo 2027: 1 post a settimana</p>'+
        '<div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="52" aria-valuenow="'+done+'" aria-label="Post pubblicati"><div class="progress-fill" style="width:'+pct.toFixed(2)+'%"></div></div>'+
        '<p class="hero-count">'+done+'/52 post fatti</p>'+
        '<span class="info-pill">Prossimo post: <strong>'+nextLabel+'</strong></span>'+
      '</div>'+
      '<img class="hero-avatar" src="assets/avatar.webp" alt="Avatar: creator seduto a gambe incrociate con taccuino e penna" fetchpriority="high">'+
      '<button class="quick-idea" data-action="quick-idea" aria-label="Aggiungi una idea rapida">'+icon('mic')+'<span>Idea rapida</span></button>'+
    '</section>';
  }

  function tabsHTML(){
    var tabs=[['piano','Piano 2027'],['idee','Idee'],['approvati','Approvati']];
    return '<div class="home-tabs" role="tablist" aria-label="Sezioni della dashboard">'+tabs.map(function(t){
      var active=homeTab===t[0];
      return '<button class="home-tab'+(active?' active':'')+'" role="tab" aria-selected="'+(active?'true':'false')+'" data-home-tab="'+t[0]+'">'+t[1]+'</button>';
    }).join('')+'</div>';
  }

  function checklistHTML(post){
    var items=[['text','Testo pronto'],['graphic','Grafica pronta'],['scheduled','Programma su LinkedIn']];
    return '<div class="checklist" role="group" aria-label="Checklist del post">'+items.map(function(it,i){
      var done=!!(post.checklist&&post.checklist[it[0]]);
      return (i?'<span class="check-dot" aria-hidden="true">•</span>':'')+
        '<button class="check-item'+(done?' done':'')+'" data-action="toggle-check" data-post="'+esc(post.id)+'" data-check="'+it[0]+'" aria-pressed="'+(done?'true':'false')+'" aria-label="'+it[1]+': '+(done?'fatto':'da fare')+'"><span class="check-box">'+(done?icon('check'):icon('square'))+'</span><span>'+it[1]+'</span></button>';
    }).join('')+'</div>';
  }

  function previewLine(post){
    var text=String((post&&(post.body||post.excerpt))||'').replace(/\s+/g,' ').trim();
    return text.length>180?text.slice(0,177).replace(/\s+\S*$/,'').trim()+'…':text;
  }

  function metaHTML(post){
    var status=post.status==='published'?'Pubblicato':'Approvato';
    return '<div class="post-meta"><span class="badge badge-mint">'+status+'</span><span class="platform"><span class="platform-mark">in</span>LinkedIn</span></div>';
  }

  function emptyHTML(iconName,title,text,action,label){
    return '<section class="card empty"><div class="empty-icon">'+icon(iconName)+'</div><h3>'+esc(title)+'</h3><p>'+esc(text)+'</p>'+(action?'<button class="btn btn-primary" data-action="'+action+'">'+esc(label)+'</button>':'')+'</section>';
  }

  function postWeekHTML(post){
    if(!post)return emptyHTML('sparkles','Nessun post in programma','Trasforma una delle tue idee in un post approvato per vederlo qui.','quick-idea','Aggiungi una idea');
    var published=post.status==='published';
    var due=dueLineHTML(post);
    var cta=published?'Apri post':'Vedi e Pubblica';
    return '<section class="card post-week" aria-labelledby="weekPostTitle">'+
      '<div class="post-week-head"><span class="eyebrow-label">Il post della settimana</span><span class="post-week-date">Week '+post.week+' / '+esc(post.month)+'</span></div>'+
      '<div class="post-box">'+
        '<h2 class="post-title" id="weekPostTitle">Post #'+post.n+' • '+esc(post.title)+'</h2>'+
        metaHTML(post)+
        '<p class="post-excerpt">'+esc(previewLine(post))+'</p>'+
        checklistHTML(post)+
        '<div class="post-footer"><span class="due">'+icon('clock')+'<span>'+due+'</span></span><button class="btn btn-primary" data-action="open-post" data-post="'+esc(post.id)+'">'+cta+' '+icon('arrow')+'</button></div>'+
      '</div>'+
    '</section>';
  }

  function resultsArtHTML(){
    return '<svg class="overview-art results-art" viewBox="0 0 120 120" role="img" aria-label="Illustrazione grafica di dati e risultati in crescita">'+
      '<rect x="1" y="1" width="118" height="118" rx="23" fill="#E3F1FC" stroke="#D6E6F7"/>'+
      '<circle cx="96" cy="25" r="14" fill="#FDECEC"/>'+
      '<circle cx="96" cy="25" r="5" fill="#D96B6B"/>'+
      '<rect x="17" y="19" width="44" height="7" rx="3.5" fill="#0B57D0" opacity=".22"/>'+
      '<rect x="17" y="32" width="27" height="5" rx="2.5" fill="#0B57D0" opacity=".13"/>'+
      '<rect x="18" y="69" width="15" height="29" rx="6" fill="#FFFFFF" stroke="#C9DDF3"/>'+
      '<rect x="40" y="59" width="15" height="39" rx="6" fill="#FFFFFF" stroke="#C9DDF3"/>'+
      '<rect x="62" y="64" width="15" height="34" rx="6" fill="#FFFFFF" stroke="#C9DDF3"/>'+
      '<rect x="23" y="75" width="5" height="17" rx="2.5" fill="#9CC4EE"/>'+
      '<rect x="45" y="65" width="5" height="27" rx="2.5" fill="#4D9AE8"/>'+
      '<rect x="67" y="70" width="5" height="22" rx="2.5" fill="#0B57D0"/>'+
      '<path d="M22 56 43 43 62 50 94 30" fill="none" stroke="#0B57D0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'+
      '<circle cx="22" cy="56" r="4" fill="#FFFFFF" stroke="#0B57D0" stroke-width="3"/>'+
      '<circle cx="43" cy="43" r="4" fill="#FFFFFF" stroke="#0B57D0" stroke-width="3"/>'+
      '<circle cx="62" cy="50" r="4" fill="#FFFFFF" stroke="#0B57D0" stroke-width="3"/>'+
      '<circle cx="94" cy="30" r="5" fill="#FFFFFF" stroke="#0B57D0" stroke-width="3"/>'+
      '<rect x="78" y="76" width="27" height="22" rx="10" fill="#E6F6EC"/>'+
      '<path d="m86 87 4 4 7-8" fill="none" stroke="#2E7D5B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+
    '</svg>';
  }

  function kpiCardsHTML(){
    var k=effectiveKpis();
    var liveK=k.source==='live';
    var tag=liveK?'Live · 90 gg':(k.real?'Dati reali':'Demo');
    return '<div class="kpi-grid">'+
      '<div class="kpi"><div class="kpi-label">Impression</div><div class="kpi-value">'+fmtK(k.impressions,true)+'</div><div class="kpi-delta'+(k.real?'':' demo')+'">'+icon('trend')+' '+tag+'</div></div>'+
      '<div class="kpi"><div class="kpi-label">Engagement</div><div class="kpi-value">'+Number(k.engagement||0).toFixed(1)+'%</div><div class="kpi-delta'+(k.real?'':' demo')+'">'+icon('trend')+' '+tag+'</div></div>'+
      '<div class="kpi"><div class="kpi-label">Follower</div><div class="kpi-value">'+fmtK(k.followers,k.source!=='live')+'</div><div class="kpi-delta'+(k.real?'':' demo')+'">'+icon('trend')+' '+tag+'</div></div>'+
    '</div>';
  }

  function overviewHTML(){
    return '<section class="card overview" aria-labelledby="overviewTitle">'+
      resultsArtHTML()+
      '<div class="overview-copy"><h2 class="overview-title" id="overviewTitle">Dati e risultati <span>· Panoramica 2027</span></h2>'+kpiCardsHTML()+'</div>'+
    '</section>';
  }

  function ideaCardHTML(idea){
    var score=idea.score?'<span class="badge badge-mint">Match '+esc(idea.score)+'</span>':'';
    return '<article class="card list-card idea-card" draggable="true" data-drag-idea="'+esc(idea.id)+'">'+
      '<div class="idea-item"><div class="idea-main">'+
        '<div class="idea-topline"><span class="badge '+pillarBadge(idea.pillar)+'">'+esc(pillarName(idea.pillar))+'</span><span class="badge badge-neutral">'+esc(idea.format||'Testo')+'</span>'+score+'<span class="idea-date">'+esc(dateLabel(idea.createdAt||Date.now()))+'</span></div>'+
        '<h3>'+esc(idea.title)+'</h3>'+(idea.note?'<p class="idea-note">'+esc(idea.note)+'</p>':'')+
        (idea.source?'<p class="idea-source">Da: '+esc(idea.source)+'</p>':'')+
        '<div class="idea-actions">'+
          '<button class="btn btn-soft" data-action="promote-idea" data-id="'+esc(idea.id)+'">'+icon('arrowUp')+' Trasforma in post</button>'+
          '<button class="btn btn-icon btn-ghost" data-action="delete-idea" data-id="'+esc(idea.id)+'" aria-label="Elimina idea: '+esc(idea.title)+'">'+icon('trash')+'</button>'+
        '</div>'+
      '</div></div>'+
    '</article>';
  }

  function ideasListHTML(){
    if(!state.ideas.length)return emptyHTML('lightbulb','Il backlog è vuoto','Apri il Radar, scegli un segnale e salva il tuo angolo: lo ritrovi qui pronto per il calendario.','quick-idea','Idea rapida');
    return '<p class="drag-hint">'+icon('calendar')+' Trascina una card in uno slot del calendario, oppure tocca “Trasforma in post”.</p><div class="stack">'+state.ideas.map(ideaCardHTML).join('')+'</div>';
  }

  function queueHTML(){
    var q=approvedQueue();
    if(!q.length)return emptyHTML('approved','Nessun post in coda','Quando approvi un’idea la trovi qui, pronta per gli ultimi controlli e la pubblicazione.','quick-idea','Aggiungi una idea');
    return '<div class="stack">'+q.map(function(post){return postQueueCardHTML(post)}).join('')+'</div>';
  }

  function postQueueCardHTML(post){
    return '<article class="card post-week">'+
      '<div class="post-week-head"><div class="post-meta" style="margin-top:0">'+metaHTML(post).replace('<div class="post-meta">','').replace(/<\/div>$/,'')+'</div><span class="post-week-date">Settimana '+post.week+' · '+esc(post.format||'Testo')+'</span></div>'+
      '<h2 class="post-title" style="margin-top:11px">Post #'+post.n+' • '+esc(post.title)+'</h2>'+
      '<p class="post-excerpt">'+esc(previewLine(post))+'</p>'+
      checklistHTML(post)+
      '<div class="post-footer"><span class="due">'+icon('clock')+'<span>'+dueLineHTML(post)+'</span></span><div class="footer-actions"><button class="btn btn-outline" data-action="open-reschedule" data-post="'+esc(post.id)+'">'+icon('calendar')+' Sposta</button><button class="btn btn-primary" data-action="open-post" data-post="'+esc(post.id)+'">Vedi e Pubblica '+icon('arrow')+'</button></div></div>'+
    '</article>';
  }

  function backlogRailHTML(){
    if(!state.ideas.length)return '<div class="backlog-rail empty-rail"><span>'+icon('lightbulb')+'</span><p>Nessuna idea in attesa: il prossimo segnale lo trovi nel <strong>Radar</strong>.</p></div>';
    var items=state.ideas.slice(0,6).map(function(it){
      return '<article class="mini-idea" draggable="true" data-drag-idea="'+esc(it.id)+'"><span class="badge '+pillarBadge(it.pillar)+'">'+esc(pillarName(it.pillar))+'</span><strong>'+esc(it.title)+'</strong><span class="mini-format">'+esc(it.format||'Testo')+'</span><button type="button" class="mini-plan-btn" data-action="promote-idea" data-id="'+esc(it.id)+'">'+icon('calendar')+' Pianifica</button></article>';
    }).join('');
    return '<div class="backlog-rail"><div class="backlog-rail-head"><div><span class="kicker">Dal Backlog</span><h3>Idee da pianificare</h3></div><button type="button" class="btn btn-ghost btn-small" data-action="go-backlog">Vedi tutte '+icon('arrow')+'</button></div><div class="mini-ideas">'+items+'</div><p class="drag-hint">'+icon('edit')+' Trascina una card su una settimana libera qui sopra, oppure tocca “Pianifica”.</p></div>';
  }

  function managerBriefHTML(){
    var acts=nextActions();
    return '<section class="card manager-card" aria-labelledby="managerTitle">'+
      '<div class="manager-head"><div><span class="kicker">Miró · la tua prossima mossa</span><h2 id="managerTitle">Cosa faccio adesso?</h2></div><span class="manager-pulse">'+icon('sparkles')+'</span></div>'+
      '<div class="manager-list">'+acts.map(function(a){
        var attrs='data-action="'+esc(a.action)+'"'+(a.id?' data-post="'+esc(a.id)+'"':'')+(a.week?' data-week="'+esc(a.week)+'"':'');
        return '<button type="button" class="manager-action" '+attrs+'><span class="manager-ico">'+icon(a.icon)+'</span><span class="manager-copy"><strong>'+esc(a.title)+'</strong><small>'+esc(a.text)+'</small></span>'+icon('chevronR')+'</button>';
      }).join('')+'</div>'+
    '</section>';
  }

  function calendarBoardHTML(){
    var idx=Math.max(0,Math.min(11,calMonth));
    var monthName=MONTHS[idx].split(' ')[0];
    var weeks=[];for(var w=1;w<=52;w++){if(monthIndexForWeek(w)===idx)weeks.push(w)}
    var covered=weeks.filter(function(w){return !!postForWeek(w)}).length;
    var strip='';for(var j=1;j<=52;j++){var pj=postForWeek(j);var cls=pj?(pj.status==='published'?'published':'filled'):'';if(monthIndexForWeek(j)===idx)cls+=' in-month';strip+='<button type="button" class="ys-cell '+cls+'" data-action="set-cal-month" data-week="'+j+'" aria-label="Settimana '+j+(pj?': '+esc(pj.title):': libera')+'" title="W'+j+(pj?' · '+esc(pj.title):' · libera')+'"></button>'}
    var pills=MONTHS.map(function(m,i){return '<button type="button" class="month-pill'+(i===idx?' active':'')+'" data-action="set-cal-month" data-month="'+i+'">'+esc(m.split(' ')[0].slice(0,3))+'</button>'}).join('');
    var rows=weeks.map(function(w){
      var post=postForWeek(w);
      var slot=post?
        '<div class="slot-filled"><button type="button" class="slot-main" data-action="open-post" data-post="'+esc(post.id)+'"><span class="slot-top">'+statusBadgeHTML(post)+'<span class="slot-when">'+esc(post.day)+' · '+esc(post.time)+'</span></span><strong class="slot-title">Post #'+post.n+' • '+esc(post.title)+'</strong><span class="slot-sub">'+esc(pillarName(post.pillar))+' · '+esc(post.format||'Testo')+' · '+filledChecklistCount(post)+'/3 pronto</span></button><button type="button" class="btn btn-icon btn-ghost slot-move" data-action="open-reschedule" data-post="'+esc(post.id)+'" aria-label="Sposta post #'+post.n+'">'+icon('calendar')+'</button></div>':
        '<button type="button" class="slot-empty" data-action="plan-slot" data-week="'+w+'"><span class="slot-plus">'+icon('plus')+'</span><span><strong>Pianifica</strong><small>Slot libero · tocca per creare il post</small></span></button>';
      return '<div class="cal-week"><div class="cal-week-num"><strong>W'+w+'</strong><span>'+esc(monthName.slice(0,3))+'</span></div><div class="cal-slot" data-drop-week="'+w+'">'+slot+'</div></div>';
    }).join('');
    return '<section class="card calendar-card" aria-labelledby="calTitle">'+
      '<div class="cal-head"><div><span class="kicker">Calendario editoriale</span><h2 id="calTitle">'+esc(MONTHS[idx])+'</h2><p>'+covered+'/'+weeks.length+' settimane coperte · 52 slot nell’anno</p></div><div class="cal-nav"><button type="button" class="icon-btn" data-action="cal-prev" aria-label="Mese precedente"'+(!idx?' disabled':'')+'>'+icon('chevronL')+'</button><button type="button" class="icon-btn" data-action="cal-next" aria-label="Mese successivo"'+ (idx===11?' disabled':'')+'>'+icon('chevronR')+'</button></div></div>'+
      '<div class="year-strip" aria-label="Stato delle 52 settimane">'+strip+'</div>'+
      '<div class="month-pills" role="tablist" aria-label="Mesi del 2027">'+pills+'</div>'+
      '<div class="cal-weeks">'+rows+'</div>'+
      backlogRailHTML()+
      '<p class="cal-hint">'+icon('edit')+' Trascina un’idea dal Backlog in uno slot libero, oppure tocca <strong>+ Pianifica</strong>.</p>'+
    '</section>';
  }

  function homePanelHTML(){
    if(homeTab==='idee'){
      return '<div class="home-mini-head"><h2>Idee in attesa</h2><span>'+state.ideas.length+' spunti</span></div>'+ideasListHTML();
    }
    if(homeTab==='approvati'){
      return '<div class="home-mini-head"><h2>Approvati</h2><span>'+approvedQueue().length+' in coda</span></div>'+scheduledSummaryHTML()+queueHTML();
    }
    return managerBriefHTML()+postWeekHTML(weekPost())+calendarBoardHTML()+overviewHTML();
  }

  function homeHTML(){return heroHTML()+tabsHTML()+'<div class="home-panel">'+homePanelHTML()+'</div>'}

  function pageHeadHTML(kicker,title,text){
    return '<header class="page-head"><div><span class="kicker">'+esc(kicker)+'</span><h1>'+esc(title)+'</h1><p>'+esc(text)+'</p></div><div class="page-actions"><button class="icon-btn" data-action="open-menu" aria-label="Apri il menu">'+icon('menu')+'</button><button class="icon-btn" data-action="open-profile" aria-label="Apri il profilo editoriale">'+icon('user')+'</button></div></header>';
  }

  function radarIntroHTML(){
    var dt=new Date(Number(state.radarUpdatedAt)||Date.now());
    var dateStr=dt.toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'});
    return '<section class="radar-intro"><div><span class="badge badge-accent">'+icon('target')+' Radar personale</span><h2>Segnali scelti per il tuo posizionamento</h2><p>Fonti pubbliche aggiornate al '+esc(dateStr)+'. Ogni segnale è collegato a un tuo pilastro e ha già 2 angoli pronti.</p></div><button type="button" class="btn btn-outline" data-action="add-radar">'+icon('plus')+' Aggiungi segnale</button></section>';
  }

  function radarCardHTML(tr){
    var used=tr.status==='used';
    return '<article class="card trend-card'+(used?' used':'')+'">'+
      '<div class="trend-top"><div class="trend-badges"><span class="badge '+pillarBadge(tr.pillar)+'">'+esc(pillarName(tr.pillar))+'</span><span class="badge badge-neutral">'+esc(tr.format||'Testo')+'</span>'+(used?'<span class="badge badge-mint">Nel backlog</span>':'<span class="badge badge-coral">'+esc(tr.window||'Nuovo')+'</span>')+'</div><span class="match-score">'+icon('trend')+' '+radarScore(tr)+' match</span></div>'+
      '<h3>'+esc(tr.title)+'</h3>'+
      '<p class="trend-why">'+esc(tr.why)+'</p>'+
      '<div class="trend-source"><span>'+esc(tr.source||'Fonte')+'</span>'+(tr.sourceUrl?'<a href="'+esc(tr.sourceUrl)+'" target="_blank" rel="noopener">Apri fonte '+icon('external')+'</a>':'')+'</div>'+
      '<div class="trend-actions"><button type="button" class="btn btn-primary" data-action="open-trend" data-trend="'+esc(tr.id)+'">'+icon('sparkles')+' Apri i 2 angoli per te</button></div>'+
    '</article>';
  }

  function radarViewHTML(){
    var pillars=state.profile.pillars||[];
    var chips='<button type="button" class="filter-chip'+(radarFilter==='all'?' active':'')+'" data-action="radar-filter" data-filter="all">Tutti <span>'+state.radar.length+'</span></button>'+pillars.map(function(p){var n=state.radar.filter(function(t){return t.pillar===p.id}).length;return '<button type="button" class="filter-chip'+(radarFilter===p.id?' active':'')+'" data-action="radar-filter" data-filter="'+esc(p.id)+'">'+esc(p.name)+' <span>'+n+'</span></button>'}).join('');
    var list=state.radar.filter(function(t){return radarFilter==='all'||t.pillar===radarFilter}).slice().sort(function(a,b){return radarScore(b)-radarScore(a)});
    return radarIntroHTML()+'<div class="filter-chips" aria-label="Filtra il Radar per pilastro">'+chips+'</div>'+(list.length?'<div class="stack">'+list.map(radarCardHTML).join('')+'</div>':emptyHTML('target','Nessun segnale per questo pilastro','Scegli “Tutti” oppure aggiungi un segnale al Radar.','reset-radar-filter','Mostra tutti'));
  }

  function ideasViewHTML(){
    var radarCount=state.radar.length,backlogCount=state.ideas.length;
    var segmented='<div class="segmented" role="tablist" aria-label="Radar e Backlog"><button type="button" role="tab" aria-selected="'+(ideasTab==='radar')+'" class="seg-btn'+(ideasTab==='radar'?' active':'')+'" data-action="ideas-tab" data-tab="radar">'+icon('target')+' Radar <span>'+radarCount+'</span></button><button type="button" role="tab" aria-selected="'+(ideasTab==='backlog')+'" class="seg-btn'+(ideasTab==='backlog'?' active':'')+'" data-action="ideas-tab" data-tab="backlog">'+icon('lightbulb')+' Backlog <span>'+backlogCount+'</span></button></div>';
    var body=ideasTab==='backlog'?'<div class="row-end"><button class="btn btn-primary" data-action="quick-idea">'+icon('mic')+' Idea rapida</button></div>'+ideasListHTML():radarViewHTML();
    return pageHeadHTML('Radar & backlog','Idee','Segnali in trend, collegati a chi sei. Scegli un angolo, salvalo nel Backlog e portalo in calendario.')+segmented+body;
  }

  function approvatiViewHTML(){
    var q=approvedQueue(),pub=publishedPosts();
    return pageHeadHTML('Coda di pubblicazione','Approvati','Post pronti per gli ultimi controlli: testo, grafica e programmazione su LinkedIn.')+
      scheduledSummaryHTML()+
      queueHTML()+
      (pub.length?'<div class="section-title"><h2>Pubblicati</h2><span class="count-pill">'+pub.length+'</span></div><div class="stack">'+pub.map(postPublishedCardHTML).join('')+'</div>':'');
  }

  function postPublishedCardHTML(post){
    var m=post.metrics;
    var data=m&&Number(m.impressions)>0?'<div class="metrics-inline"><span><strong>'+fmtInt(m.impressions)+'</strong> impression</span><span><strong>'+Number(m.engagement||0).toFixed(1)+'%</strong> engagement</span><span><strong>'+(Number(m.followers)>0?'+':'')+fmtInt(m.followers||0)+'</strong> follower</span>'+(m.bestTime?'<span><strong>'+esc(m.bestTime)+'</strong> orario migliore</span>':'')+'</div>':'<div class="metrics-inline missing">'+icon('results')+' Nessun dato inserito per questo post.</div>';
    return '<article class="card list-card"><div class="idea-item"><div class="idea-main"><div class="idea-topline"><span class="badge badge-mint">Pubblicato</span><span class="idea-date">Week '+post.week+' · '+esc(post.month)+'</span>'+((post.images&&post.images.length)?'<span class="badge badge-accent">'+icon('image')+' '+post.images.length+'</span>':'')+'</div><h3>Post #'+post.n+' • '+esc(post.title)+'</h3><p class="idea-note">'+esc(previewLine(post))+'</p>'+data+'<div class="idea-actions"><button class="btn btn-outline" data-action="open-post" data-post="'+esc(post.id)+'">Apri post '+icon('arrow')+'</button><button class="btn btn-soft" data-action="edit-metrics" data-post="'+esc(post.id)+'">'+icon('edit')+' '+(m&&Number(m.impressions)>0?'Modifica dati':'Inserisci dati')+'</button></div></div></div></article>';
  }

  function lineChartHTML(points){
    var w=520,h=196,left=16,right=16,top=25,bottom=28;
    var max=Math.max.apply(null,points.map(function(p){return p.value}).concat([1]))*1.08;
    var step=(w-left-right)/Math.max(1,points.length-1);
    var pts=points.map(function(p,i){return {x:left+step*i,y:top+(h-top-bottom)*(1-p.value/max),label:p.label,value:p.value}});
    var line=pts.map(function(p,i){return (i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)}).join(' ');
    var area=line+' L '+pts[pts.length-1].x.toFixed(1)+' '+(h-bottom)+' L '+pts[0].x.toFixed(1)+' '+(h-bottom)+' Z';
    var grid=[0.25,0.5,0.75,1].map(function(f){var y=top+(h-top-bottom)*(1-f);return '<line x1="'+left+'" y1="'+y.toFixed(1)+'" x2="'+(w-right)+'" y2="'+y.toFixed(1)+'"/>'}).join('');
    return '<svg class="chart" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Andamento delle impression">'+
      '<defs><linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0B57D0" stop-opacity=".22"/><stop offset="100%" stop-color="#0B57D0" stop-opacity="0"/></linearGradient></defs>'+
      '<g class="chart-grid">'+grid+'</g>'+
      '<path class="chart-area" d="'+area+'"/>'+
      '<path class="chart-line" d="'+line+'"/>'+
      pts.map(function(p,i){return '<circle class="chart-dot" cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="'+(i===pts.length-1?'4':'3.2')+'"/>'}).join('')+
      pts.map(function(p,i){return '<text class="chart-label" x="'+p.x.toFixed(1)+'" y="'+(h-7)+'" text-anchor="middle">'+esc(p.label)+'</text>'}).join('')+
      '<text class="chart-value" x="'+pts[pts.length-1].x.toFixed(1)+'" y="'+(pts[pts.length-1].y-10).toFixed(1)+'" text-anchor="end">'+fmtK(pts[pts.length-1].value,false)+'</text>'+
    '</svg>';
  }

  function resultsViewHTML(){
    var k=effectiveKpis(),l=learning(),a=state.analytics||defaultState().analytics;
    var realTrend=publishedPosts().filter(function(p){return p.metrics&&Number(p.metrics.impressions)>0}).slice().sort(function(x,y){return (x.publishedAt||0)-(y.publishedAt||0)});
    var trendPoints=realTrend.length>=2?realTrend.map(function(p,i){return {label:'P'+(i+1),value:Number(p.metrics.impressions)}}):(a.trend||[]);
    var trendSub=realTrend.length>=2?'Ultimi '+realTrend.length+' post · dati inseriti da te':'Ultimi 6 mesi · dati dimostrativi';var trendReal=realTrend.length>=2;
    var formatData=l.has?l.formats.map(function(f){return {name:f.key,value:Number(f.engagement)}}):(a.formats||[]);
    var max=Math.max.apply(null,formatData.map(function(f){return f.value}).concat([1]));
    var badge=k.source==='live'?'<span class="badge badge-mint">'+icon('check')+' Live</span>':(k.real?'<span class="badge badge-mint">'+icon('check')+' Dati reali</span>':'<span class="badge badge-neutral">Dati demo</span>');
    var learn=l.has?
      '<div class="learn-grid">'+
        '<div class="learn-card"><span>Pilastro più forte</span><strong>'+esc(l.topPillar?pillarName(l.topPillar.key):'—')+'</strong><small>'+Number(l.topPillar?l.topPillar.engagement:0).toFixed(1)+'% engagement medio · '+l.topPillar.count+' post</small></div>'+
        '<div class="learn-card"><span>Formato più forte</span><strong>'+esc(l.topFormat?l.topFormat.key:'—')+'</strong><small>'+Number(l.topFormat?l.topFormat.engagement:0).toFixed(1)+'% engagement medio · '+l.topFormat.count+' post</small></div>'+
        '<div class="learn-card"><span>Engagement medio</span><strong>'+Number(l.avgEngagement).toFixed(1)+'%</strong><small>su '+l.count+' post misurati</small></div>'+
      '</div><div class="insight" style="margin-top:12px">'+icon('sparkles')+'<span><strong>Miró ha imparato:</strong> i tuoi numeri premiano «'+esc(l.topPillar?pillarName(l.topPillar.key):'—')+'» e il formato «'+esc(l.topFormat?l.topFormat.key:'—')+'». Da ora Radar e idee con questo profilo salgono in priorità.</span></div>':
      '<div class="learn-empty"><p><strong>Ancora nessun dato reale.</strong> Inserisci impression, engagement e follower di un post pubblicato: Miró calcola cosa funziona e usa quei segnali per ordinare Radar e idee.</p><button type="button" class="btn btn-primary" data-action="edit-metrics" data-post="'+esc((publishedPosts()[0]||{}).id||'')+'"'+(publishedPosts().length?'':' disabled')+'>'+icon('plus')+' Inserisci dati di un post</button></div>';
    var pub=publishedPosts();
    return pageHeadHTML('Analytics','Risultati','Una lettura semplice dei numeri: cosa funziona, cosa spingere e come Miró impara a proporti le idee giuste.')+
      livePanelHTML()+
      '<section class="card results-hero" aria-labelledby="resultsOverviewTitle">'+
        resultsArtHTML()+
        '<div class="overview-copy"><h2 class="overview-title" id="resultsOverviewTitle">Dati e risultati <span>· Panoramica 2027</span></h2>'+kpiCardsHTML()+'</div>'+
      '</section>'+
      '<div class="metric-wide">'+
        '<div class="card metric-card"><div class="label">Impression</div><div class="value">'+fmtK(k.impressions,true)+'</div><div class="delta'+(k.real?'':' demo')+'">'+badge+'</div></div>'+
        '<div class="card metric-card"><div class="label">Engagement</div><div class="value">'+Number(k.engagement||0).toFixed(1)+'%</div><div class="delta'+(k.real?'':' demo')+'">'+badge+'</div></div>'+
        '<div class="card metric-card"><div class="label">Follower</div><div class="value">'+fmtK(k.followers,k.source!=='live')+'</div><div class="delta'+(k.real?'':' demo')+'">'+badge+'</div></div>'+
      '</div>'+
      '<section class="card panel learning-panel"><div class="panel-head"><div><h2>Cosa funziona per te</h2><p>'+ (l.has?'Calcolato dai dati reali dei tuoi post':'Inserisci i primi dati per attivare l’apprendimento')+'</p></div>'+badge+'</div>'+learn+'</section>'+
      '<section class="card panel"><div class="panel-head"><div><h2>Andamento impression</h2><p>'+trendSub+'</p></div>'+(trendReal?'<span class="badge badge-mint">'+icon('trend')+' Reale</span>':'<span class="badge badge-neutral">Demo</span>')+'</div>'+lineChartHTML(trendPoints)+'</section>'+
      '<section class="card panel"><div class="panel-head"><div><h2>Engagement per formato</h2><p>'+(l.has?'Media dei tuoi post misurati':'Esempio dimostrativo: inserisci i dati per sostituirlo')+'</p></div>'+(l.has?'<span class="badge badge-mint">Reale</span>':'<span class="badge badge-neutral">Demo</span>')+'</div><div class="format-list">'+formatData.map(function(f){return '<div class="format-row"><span class="name">'+esc(f.name)+'</span><span class="bar-track"><span class="bar-fill" style="display:block;width:'+Math.round(f.value/max*100)+'%"></span></span><span class="val">'+Number(f.value).toFixed(1)+'%</span></div>'}).join('')+'</div></section>'+
      '<div class="results-cta"><button type="button" class="btn btn-outline" data-action="edit-overall-metrics">'+icon('edit')+' Inserisci dati periodo</button></div>'+
      (pub.length?'<div class="section-title"><h2>Dati per post pubblicato</h2><span class="count-pill">'+pub.length+'</span></div><div class="stack">'+pub.map(postPublishedCardHTML).join('')+'</div>':'')+
      '<div class="insight" style="margin-top:14px">'+icon('sparkles')+'<span><strong>Obiettivo:</strong> il traguardo è 1 post a settimana. Con '+plannedPosts().length+' post pianificati hai già acceso il motore: pubblica, misura e lascia che Miró impari da ogni post.</span></div>';
  }

  function sidebarHTML(){
    var planned=plannedPosts().length;
    var pct=planned?Math.max((planned/52)*100,8):0;
    return '<button class="brand" data-view="piano" aria-label="Miró, vai al piano"><span class="brand-mark">M</span><span class="brand-copy"><strong>Miró</strong><span>LinkedIn 2027</span></span></button>'+
      '<nav class="side-nav" aria-label="Navigazione principale">'+NAV.map(function(n){return '<button class="side-btn'+(currentView===n.id?' active':'')+'" data-view="'+n.id+'">'+icon(n.icon)+'<span>'+n.label+'</span></button>'}).join('')+'</nav>'+
      '<button class="btn btn-primary" data-action="new-post" style="width:100%;margin-top:4px">'+icon('plus')+' Nuovo Post</button>'+'<div class="side-spacer"></div>'+
      '<div class="side-goal"><span class="label">Traguardo 2027</span><strong>1 post a settimana</strong><p>'+planned+' / 52 post pianificati</p><div class="progress-track" style="max-width:none;margin-top:0"><div class="progress-fill" style="width:'+pct.toFixed(1)+'%"></div></div></div>'+
      '<button class="side-user" data-action="open-profile"><span class="side-user-avatar"><img src="assets/avatar.webp" alt=""></span><span>Profilo<small>Piano editoriale personale</small></span></button>';
  }

  function bottomDockHTML(){
    return '<nav class="bottom-nav" aria-label="Navigazione principale">'+NAV.map(function(n){return '<button class="nav-btn'+(currentView===n.id?' active':'')+'" data-view="'+n.id+'" aria-label="'+n.label+'">'+icon(n.icon)+'<span>'+n.label+'</span></button>'}).join('')+'</nav>'+
      '<button class="fab" data-action="new-post" aria-label="Nuovo Post">'+icon('plus')+'</button>';
  }

  function render(){
    document.getElementById('sidebar').innerHTML=sidebarHTML();
    document.getElementById('bottomDock').innerHTML=bottomDockHTML();
    var root=document.getElementById('viewRoot');
    root.innerHTML=currentView==='piano'?homeHTML():currentView==='idee'?ideasViewHTML():currentView==='approvati'?approvatiViewHTML():resultsViewHTML();
  }

  function setView(view){
    if(['piano','idee','approvati','risultati'].indexOf(view)<0)return;
    closeModal();
    currentView=view;
    if(view==='piano')homeTab='piano';
    render();
    try{window.scrollTo({top:0,behavior:'smooth'})}catch(err){window.scrollTo(0,0)}
  }

  function setHomeTab(tab){
    homeTab=tab;
    render();
  }

  /* ---------- Modal helpers ---------- */
  var modalRoot=document.getElementById('modalRoot');

  function sheetHead(title,subtitle){
    return '<div class="sheet-handle"></div><div class="sheet-head"><div><h2>'+esc(title)+'</h2><p>'+esc(subtitle||'')+'</p></div><button type="button" class="sheet-close" data-close aria-label="Chiudi">'+icon('close')+'</button></div>';
  }

  function openModal(html,kind,label,autofocus){
    stopListening();
    modalRoot.innerHTML='<div class="modal-overlay" data-modal-kind="'+esc(kind||'')+'"><div class="modal-sheet" role="dialog" aria-modal="true" aria-label="'+esc(label||'Finestra')+'">'+html+'</div></div>';
    document.body.classList.add('modal-open');
    if(autofocus){
      var target=modalRoot.querySelector('textarea,input,select');
      if(target)setTimeout(function(){try{target.focus({preventScroll:true})}catch(err){target.focus()}},90);
    }
  }

  function closeModal(){
    stopListening();
    modalRoot.innerHTML='';
    document.body.classList.remove('modal-open');
  }

  function toast(message){
    var el=document.getElementById('toast');
    if(!el)return;
    el.textContent=message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){el.classList.remove('show')},3000);
  }

  /* ---------- Menu e profilo editoriale ---------- */
  function openMenu(){
    var items=NAV.map(function(n){return '<button type="button" class="menu-item" data-view="'+n.id+'">'+icon(n.icon)+'<span>'+n.label+'</span></button>'}).join('');
    var html=sheetHead('Menu','Miró · il tuo manager LinkedIn')+
      '<div class="menu-list">'+items+
        '<button type="button" class="menu-item" data-action="new-post">'+icon('plus')+'<span>Nuovo Post</span></button>'+
        '<button type="button" class="menu-item" data-action="open-profile">'+icon('user')+'<span>Profilo editoriale</span></button>'+
        '<button type="button" class="menu-item" data-action="install-app">'+icon('download')+'<span>Installa app</span></button>'+
        '<button type="button" class="menu-item" data-action="reset-demo">'+icon('reset')+'<span>Ripristina dati demo</span></button>'+
      '</div>'+
      '<div class="sheet-note">Miró · piano editoriale personale. I dati restano salvati solo su questo dispositivo.</div>';
    openModal(html,'menu','Menu');
  }

  function openProfile(){
    var p=state.profile,colors=['blue','coral','mint','blue','coral'];
    var pillars=[0,1,2,3,4].map(function(i){
      var x=p.pillars[i]||{name:'',desc:''};
      return '<div class="pillar-edit"><div class="pillar-edit-head"><span class="pillar-number">'+(i+1)+'</span><span>Pilastro '+(i+1)+'</span></div>'+
        '<div class="field-row"><div class="field"><label for="profPillar'+i+'">Nome</label><input id="profPillar'+i+'" maxlength="48" value="'+esc(x.name||'')+'" placeholder="Es. Art direction & visual"></div>'+
        '<div class="field"><label for="profPillarDesc'+i+'">Di cosa parla</label><input id="profPillarDesc'+i+'" maxlength="110" value="'+esc(x.desc||'')+'" placeholder="Una riga concreta"></div></div></div>';
    }).join('');
    var html=sheetHead('Profilo editoriale','Miró usa questi dati per scegliere e ordinare i segnali.')+
      '<form id="profileForm" novalidate>'+
        '<div class="field-row"><div class="field"><label for="profName">Nome</label><input id="profName" maxlength="70" value="'+esc(p.name||'')+'"></div>'+
        '<div class="field"><label for="profRole">Ruolo</label><input id="profRole" maxlength="90" value="'+esc(p.role||'')+'"></div></div>'+
        '<div class="field"><label for="profAudience">A chi parli</label><textarea id="profAudience" style="min-height:78px" maxlength="300">'+esc(p.audience||'')+'</textarea></div>'+
        '<div class="field"><label for="profTone">Tono di voce</label><textarea id="profTone" style="min-height:78px" maxlength="260">'+esc(p.tone||'')+'</textarea></div>'+
        '<div class="field"><label for="profOffer">Cosa offri / cosa vuoi farti riconoscere</label><textarea id="profOffer" style="min-height:78px" maxlength="300">'+esc(p.offer||'')+'</textarea></div>'+
        '<div class="field"><label for="profGoal">Obiettivo editoriale</label><input id="profGoal" maxlength="160" value="'+esc(p.goal||'')+'"></div>'+
        '<div class="form-divider"></div><div class="form-section-title">I tuoi 5 pilastri</div><div class="field-hint">Sono il filtro del Radar: ogni trend viene collegato a uno di questi. Lascia vuoto un pilastro per toglierlo.</div>'+
        pillars+
        '<div class="sheet-actions"><button type="button" class="btn btn-outline" data-close>Annulla</button><button type="submit" class="btn btn-primary">'+icon('save')+' Salva profilo</button></div>'+
      '</form>'+
      '<div class="sheet-note">Il profilo resta privato, in localStorage su questo dispositivo. Nessun dato viene inviato a LinkedIn.</div>';
    openModal(html,'profile-edit','Profilo editoriale',true);
    var form=document.getElementById('profileForm');if(!form)return;
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      function val(id){var el=document.getElementById(id);return el?el.value.trim():''}
      var prof=state.profile;var name=val('profName');if(!name){toast('Aggiungi il tuo nome.');return}
      prof.name=name;prof.role=val('profRole');prof.audience=val('profAudience');prof.tone=val('profTone');prof.offer=val('profOffer');prof.goal=val('profGoal');
      var old=prof.pillars||[],next=[];
      for(var i=0;i<5;i++){var nm=val('profPillar'+i),ds=val('profPillarDesc'+i);if(nm){next.push({id:(old[i]&&old[i].id)||('p'+(i+1)),name:nm,desc:ds,color:(old[i]&&old[i].color)||colors[i]})}}
      if(!next.length){toast('Nomina almeno un pilastro.');return}
      prof.pillars=next;state.profile=prof;saveState();closeModal();render();toast('Profilo aggiornato: Radar e Backlog ora usano i nuovi pilastri.');
    });
  }

  /* ---------- Idea rapida + dettatura ---------- */
  function setListeningUI(on){
    var btn=document.getElementById('micBtn');
    var note=document.getElementById('listeningNote');
    if(btn){btn.classList.toggle('listening',!!on);btn.setAttribute('aria-pressed',on?'true':'false');btn.setAttribute('aria-label',on?'Ferma la dettatura':'Detta l’idea con il microfono')}
    if(note)note.classList.toggle('show',!!on);
  }

  function stopListening(){
    if(recognition){
      try{recognition.onend=null;recognition.onerror=null;recognition.abort?recognition.abort():recognition.stop()}catch(err){}
      recognition=null;
    }
    listening=false;
    setListeningUI(false);
  }

  function openIdeaModal(){
    var html=sheetHead('Idea rapida','Buttala giù adesso: la rifiniamo dopo.')+
      '<form id="ideaForm" novalidate>'+
        '<div class="field"><label for="ideaText">La tua idea</label>'+
          '<div class="idea-input-wrap"><textarea id="ideaText" maxlength="700" placeholder="Es. Dietro le quinte di un post che ha funzionato…"></textarea>'+
          '<button type="button" class="mic-btn" id="micBtn" aria-label="Detta l’idea con il microfono" aria-pressed="false">'+icon('mic')+'</button></div>'+
          '<div class="listening-note" id="listeningNote" aria-live="polite"><span>●</span><span>Ascolto… parla ora</span></div>'+
          '<div class="field-hint">Scrivi due righe oppure tocca il microfono e detta. Puoi anche usare il microfono della tastiera.</div>'+
        '</div>'+
        '<div class="sheet-actions"><button type="button" class="btn btn-outline" data-close>Annulla</button><button type="submit" class="btn btn-primary">'+icon('sparkles')+' Salva idea</button></div>'+
      '</form>';
    openModal(html,'idea','Idea rapida',true);
    bindIdeaForm();
  }

  function bindIdeaForm(){
    var form=document.getElementById('ideaForm');
    var textarea=document.getElementById('ideaText');
    var micBtn=document.getElementById('micBtn');
    if(!form||!textarea)return;
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      var text=textarea.value.trim().replace(/\s+/g,' ');
      if(!text){toast('Scrivi almeno una riga o detta la tua idea.');textarea.focus();return}
      var title=text,note='';
      if(text.length>72){
        var first=text.match(/^.*?[.!?\n]/);
        var candidate=first?first[0].trim().replace(/[.!?]$/,''):'';
        title=(candidate.length>=22&&candidate.length<=82)?candidate:text.slice(0,68).trim()+'…';
        note=text;
      }
      state.ideas.unshift({id:uid('idea'),title:title,note:note,pillar:(state.profile.pillars[0]||{}).id||'p1',format:'Testo',outline:'',cta:'',visual:'',source:'Idea rapida',createdAt:Date.now()});
      saveState();closeModal();render();toast('Idea salvata: la trovi nel Backlog.');
    });
    if(micBtn){
      micBtn.addEventListener('click',function(){
        var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
        if(!SR){toast('Dettatura non disponibile su questo browser: puoi scrivere l’idea qui.');return}
        if(listening){stopListening();return}
        try{
          recognition=new SR();
          recognition.lang='it-IT';recognition.interimResults=true;recognition.continuous=false;recognition.maxAlternatives=1;
          var base=textarea.value.trim();
          listening=true;setListeningUI(true);
          recognition.onresult=function(event){
            var finalText='',interim='';
            for(var i=event.resultIndex;i<event.results.length;i++){
              var chunk=event.results[i][0].transcript;
              if(event.results[i].isFinal)finalText+=chunk;else interim+=chunk;
            }
            textarea.value=((base?base+' ':'')+(finalText+interim)).trim();
          };
          recognition.onerror=function(event){
            listening=false;recognition=null;setListeningUI(false);
            if(event.error!=='aborted'&&event.error!=='no-speech')toast('Non riesco ad ascoltare. Riprova o scrivi l’idea.');
          };
          recognition.onend=function(){listening=false;recognition=null;setListeningUI(false)};
          recognition.start();
        }catch(err){listening=false;recognition=null;setListeningUI(false);toast('Dettatura non disponibile: puoi scrivere l’idea qui.')}
      });
    }
  }

  /* ---------- Radar: angoli, salvataggio, nuovo segnale ---------- */
  function fallbackAngles(tr){
    var p=state.profile||{};
    return [
      {label:tr.title||'Il mio angolo',hook:(tr.why||tr.title||'').slice(0,180),outline:'1. Il segnale e perché conta oggi.\n2. Cosa vedo dal mio lavoro.\n3. Un esempio concreto o un errore da evitare.',cta:'Ti riconosci? Scrivimelo nei commenti.',visual:'Testo diretto oppure carosello in 4 pagine con il titolo grande.'},
      {label:'Il mio punto di vista su: '+(tr.title||'questo tema'),hook:'C’è una cosa che sul tema «'+(tr.title||'questo tema')+'» non vedo dire quasi mai.',outline:'Il luogo comune; cosa vedo diversamente; l’esempio concreto; cosa cambia per chi legge.',cta:'Se vuoi confrontarti su questo, scrivimi in DM.',visual:'Grafica editoriale minimale: una frase grande e una nota a margine.'}
    ];
  }
  function anglesFor(tr){return (Array.isArray(tr.angles)&&tr.angles.length)?tr.angles:fallbackAngles(tr)}

  function openTrend(id){
    var tr=state.radar.filter(function(t){return t.id===id})[0];
    if(!tr){toast('Segnale non trovato.');return}
    var angles=anglesFor(tr);
    var cards=angles.map(function(a,i){
      return '<article class="angle-card"><div class="angle-head"><span class="badge badge-accent">Angolo '+(i+1)+'</span><strong>'+esc(a.label)+'</strong></div>'+
        '<div class="angle-block"><span>Hook</span><p>'+esc(a.hook)+'</p></div>'+
        '<div class="angle-block"><span>Struttura</span><p>'+esc(a.outline)+'</p></div>'+
        '<div class="angle-block"><span>CTA</span><p>'+esc(a.cta)+'</p></div>'+
        '<div class="angle-block"><span>Idea visiva</span><p>'+esc(a.visual)+'</p></div>'+
        '<button type="button" class="btn btn-primary angle-save" data-action="save-angle" data-trend="'+esc(tr.id)+'" data-angle="'+i+'">'+icon('plus')+' Salva questo angolo nel Backlog</button></article>';
    }).join('');
    var html=sheetHead('Radar · '+pillarName(tr.pillar),'Scegli l’angolazione più tua: il brief è già pronto.')+
      '<div class="trend-detail"><div class="trend-badges"><span class="badge '+pillarBadge(tr.pillar)+'">'+esc(pillarName(tr.pillar))+'</span><span class="badge badge-neutral">'+esc(tr.format||'Testo')+'</span><span class="match-score">'+icon('trend')+' '+radarScore(tr)+' match</span></div>'+
      '<h3>'+esc(tr.title)+'</h3><p class="trend-proof">'+esc(tr.proof||tr.why)+'</p><div class="trend-why-box"><strong>Perché è da te:</strong> '+esc(tr.why)+'</div>'+
      '<div class="trend-source"><span>'+esc(tr.source||'Fonte')+(tr.dateLabel?' · '+esc(tr.dateLabel):'')+'</span>'+(tr.sourceUrl?'<a href="'+esc(tr.sourceUrl)+'" target="_blank" rel="noopener">Leggi la fonte '+icon('external')+'</a>':'')+'</div></div>'+
      '<div class="section-title"><h2>'+angles.length+' angoli pronti</h2><span class="count-pill">Brief incluso</span></div>'+cards+
      '<div class="sheet-note">Salvando un angolo, il segnale passa nel tuo Backlog con pilastro, formato, struttura, CTA e idea visiva.</div>';
    openModal(html,'trend:'+tr.id,'Radar '+tr.title);
  }

  function saveAngle(trendId,index){
    var tr=state.radar.filter(function(t){return t.id===trendId})[0];if(!tr)return;
    var angles=anglesFor(tr),a=angles[index];if(!a)return;
    var idea={id:uid('idea'),title:a.label||tr.title,note:a.hook||tr.why,pillar:tr.pillar,format:tr.format||'Testo',outline:a.outline||'',cta:a.cta||'',visual:a.visual||'',source:tr.source||'Radar',sourceUrl:tr.sourceUrl||'',score:radarScore(tr),createdAt:Date.now(),trendId:tr.id};
    state.ideas.unshift(idea);tr.status='used';saveState();closeModal();currentView='idee';ideasTab='backlog';render();toast('Angolo salvato nel Backlog: '+idea.title);
    try{window.scrollTo({top:0,behavior:'smooth'})}catch(err){window.scrollTo(0,0)}
  }

  function openRadarAdd(){
    var pillars=state.profile.pillars||[];
    var html=sheetHead('Nuovo segnale','Anche una conversazione sentita oggi può essere un buon indizio.')+
      '<form id="radarForm" novalidate>'+
        '<div class="field"><label for="radarTitle">Titolo del segnale / trend</label><input id="radarTitle" maxlength="110" placeholder="Es. Perché i micro-video dietro le quinte stanno crescendo"></div>'+
        '<div class="field"><label for="radarWhy">Perché è collegato a te</label><textarea id="radarWhy" style="min-height:88px" maxlength="400" placeholder="Cosa c’entra con il tuo lavoro, il tuo pubblico o un tuo pilastro?"></textarea></div>'+
        '<div class="field-row"><div class="field"><label for="radarPillar">Pilastro</label><select id="radarPillar">'+pillars.map(function(p){return '<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>'}).join('')+'</select></div>'+
        '<div class="field"><label for="radarFormat">Formato consigliato</label><select id="radarFormat">'+FORMATS.map(function(f){return '<option>'+esc(f)+'</option>'}).join('')+'</select></div></div>'+
        '<div class="field-row"><div class="field"><label for="radarSource">Fonte</label><input id="radarSource" maxlength="110" placeholder="Es. LinkedIn News, newsletter, feed"></div>'+
        '<div class="field"><label for="radarUrl">Link fonte (opzionale)</label><input id="radarUrl" type="url" maxlength="500" placeholder="https://…"></div></div>'+
        '<div class="sheet-actions"><button type="button" class="btn btn-outline" data-close>Annulla</button><button type="submit" class="btn btn-primary">'+icon('plus')+' Aggiungi al Radar</button></div>'+
      '</form>';
    openModal(html,'radar-add','Nuovo segnale',true);
    var form=document.getElementById('radarForm');if(!form)return;
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      var title=document.getElementById('radarTitle').value.trim(),why=document.getElementById('radarWhy').value.trim();
      if(!title){toast('Scrivi il titolo del segnale.');return}
      if(!why){toast('Spiega in una riga perché è collegato a te.');return}
      var tr={id:uid('radar'),pillar:document.getElementById('radarPillar').value,format:document.getElementById('radarFormat').value,score:78,dateLabel:'Aggiunto da te',window:'Da esplorare',status:'new',title:title,source:document.getElementById('radarSource').value.trim()||'Segnale personale',sourceUrl:document.getElementById('radarUrl').value.trim(),proof:why,why:why,angles:[]};
      tr.angles=fallbackAngles(tr);state.radar.unshift(tr);state.radarUpdatedAt=Date.now();saveState();closeModal();currentView='idee';ideasTab='radar';radarFilter='all';render();toast('Segnale aggiunto al Radar con 2 angoli pronti.');
    });
  }

  /* ---------- Nuovo post, pianificazione e spostamento ---------- */
  function openComposer(preset){
    preset=preset||{};
    var nextN=state.posts.reduce(function(m,p){return Math.max(m,p.n||0)},0)+1;
    var chosenWeek=Math.max(1,Math.min(52,Number(preset.week)||firstFreeWeek()));
    var chosenPillar=preset.pillar||(state.profile.pillars[0]||{}).id||'p1';
    var chosenFormat=preset.format||'Testo';
    var pillars=state.profile.pillars||[];
    var weekOpts='';for(var w=1;w<=52;w++){weekOpts+='<option value="'+w+'"'+(w===chosenWeek?' selected':'')+'>Settimana '+w+' · '+esc(MONTHS[monthIndexForWeek(w)].split(' ')[0])+'</option>'}
    var html=sheetHead('Nuovo Post','Post #'+nextN+' · settimana '+chosenWeek+' del 2027')+
      '<form id="composerForm" novalidate>'+
        '<div class="field"><label for="npTitle">Titolo</label><input id="npTitle" maxlength="90" autocomplete="off" value="'+esc(preset.title||'')+'" placeholder="Es. Come uso l’AI per scrivere meglio"></div>'+
        '<div class="field"><label for="npHook">Hook / prima frase</label><textarea id="npHook" style="min-height:82px" maxlength="320" placeholder="La frase che deve fermare lo scroll…">'+esc(preset.excerpt||preset.note||'')+'</textarea></div>'+
        '<div class="field-row"><div class="field"><label for="npCat">Pilastro</label><select id="npCat">'+pillars.map(function(p){return '<option value="'+esc(p.id)+'"'+(p.id===chosenPillar?' selected':'')+'>'+esc(p.name)+'</option>'}).join('')+'</select></div>'+
        '<div class="field"><label for="npFormat">Formato</label><select id="npFormat">'+FORMATS.map(function(f){return '<option'+(f===chosenFormat?' selected':'')+'>'+esc(f)+'</option>'}).join('')+'</select></div></div>'+
        '<div class="field-row"><div class="field"><label for="npWeek">Settimana</label><select id="npWeek">'+weekOpts+'</select></div>'+
        '<div class="field"><label for="npDay">Giorno</label><select id="npDay">'+DAYS.map(function(d){return '<option'+(d==='Giovedì'?' selected':'')+'>'+d+'</option>'}).join('')+'</select></div></div>'+
        '<div class="field"><label for="npTime">Orario</label><input id="npTime" type="time" value="09:15"></div>'+
        '<div class="form-divider"></div><div class="form-section-title">Brief di produzione</div>'+
        '<div class="field"><label for="npOutline">Struttura / punti chiave</label><textarea id="npOutline" style="min-height:92px" maxlength="1400" placeholder="1. …&#10;2. …&#10;3. …">'+esc(preset.outline||'')+'</textarea></div>'+
        '<div class="field"><label for="npCta">CTA</label><input id="npCta" maxlength="240" value="'+esc(preset.cta||'')+'" placeholder="Cosa chiedi a chi legge?"></div>'+
        '<div class="field"><label for="npVisual">Idea visiva</label><input id="npVisual" maxlength="260" value="'+esc(preset.visual||'')+'" placeholder="Grafica, carosello, foto, mood…"></div>'+
        '<div class="sheet-actions"><button type="button" class="btn btn-outline" data-close>Annulla</button><button type="submit" class="btn btn-primary">'+icon('plus')+' Aggiungi al piano</button></div>'+
      '</form>'+
      '<div class="sheet-note">Lo trovi in <strong>Approvati</strong> e nel calendario della settimana scelta, con la checklist da completare.</div>';
    openModal(html,'composer','Nuovo Post',true);
    var form=document.getElementById('composerForm');if(!form)return;
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      function val(id){var el=document.getElementById(id);return el?el.value.trim():''}
      var title=val('npTitle'),hook=val('npHook');
      if(!title){toast('Dai un titolo al post.');return}
      if(!hook){toast('Aggiungi almeno una riga di hook.');return}
      var n=state.posts.reduce(function(m,p){return Math.max(m,p.n||0)},0)+1;
      var week=Number(val('npWeek'))||firstFreeWeek();
      if(postForWeek(week)){toast('La settimana '+week+' è già occupata: sposta prima quel post.');return}
      var pillar=val('npCat')||(state.profile.pillars[0]||{}).id||'p1';
      var format=val('npFormat')||'Testo';
      var outline=val('npOutline'),cta=val('npCta'),visual=val('npVisual');
      var body=hook+(outline?'\n\n'+outline:'')+(cta?'\n\n'+cta:'');
      state.posts.push({id:uid('post'),n:n,week:week,month:monthForWeek(week),publishDate:PLAN_DATES[week]||'',title:title,category:pillarName(pillar),pillar:pillar,format:format,day:val('npDay')||'Giovedì',time:val('npTime')||'09:15',status:'approved',platform:'LinkedIn',excerpt:hook,body:body,outline:outline,cta:cta,visual:visual,checklist:{text:false,graphic:false,scheduled:false},publishedAt:null,metrics:null,images:[],schedule:null});
      saveState();closeModal();
      if(preset.week){currentView='piano';homeTab='piano';calMonth=monthIndexForWeek(week);render()}else{currentView='approvati';homeTab='piano';render()}
      toast('Post #'+n+' aggiunto alla settimana '+week+'.');
      try{window.scrollTo({top:0,behavior:'smooth'})}catch(err){window.scrollTo(0,0)}
    });
  }

  function openReschedule(id){
    var post=state.posts.filter(function(p){return p.id===id})[0];if(!post){toast('Post non trovato.');return}
    var weekOpts='';for(var w=1;w<=52;w++){weekOpts+='<option value="'+w+'"'+(w===post.week?' selected':'')+'>Settimana '+w+' · '+esc(MONTHS[monthIndexForWeek(w)].split(' ')[0])+'</option>'}
    var html=sheetHead('Sposta post','Post #'+post.n+' · '+post.title)+
      '<form id="rescheduleForm" novalidate>'+
        '<div class="field"><label for="rsWeek">Settimana</label><select id="rsWeek">'+weekOpts+'</select></div>'+
        '<div class="field-row"><div class="field"><label for="rsDay">Giorno</label><select id="rsDay">'+DAYS.map(function(d){return '<option'+(d===post.day?' selected':'')+'>'+d+'</option>'}).join('')+'</select></div>'+
        '<div class="field"><label for="rsTime">Orario</label><input id="rsTime" type="time" value="'+esc(post.time||'09:15')+'"></div></div>'+
        '<div class="sheet-actions"><button type="button" class="btn btn-outline" data-close>Annulla</button><button type="submit" class="btn btn-primary">'+icon('calendar')+' Salva nuova data</button></div>'+
      '</form>'+
      '<div class="sheet-note">Puoi spostare un post approvato anche dopo la pubblicazione: serve a tenere ordinato il piano.</div>';
    openModal(html,'reschedule:'+post.id,'Sposta post');
    var form=document.getElementById('rescheduleForm');if(!form)return;
    form.addEventListener('submit',function(ev){
      ev.preventDefault();var w=Number(document.getElementById('rsWeek').value)||post.week;
      if(w!==post.week&&postForWeek(w)){toast('La settimana '+w+' è già occupata: scegline una libera.');return}
      post.week=w;post.month=monthForWeek(w);post.publishDate=PLAN_DATES[w]||post.publishDate;post.day=document.getElementById('rsDay').value||post.day;post.time=document.getElementById('rsTime').value||post.time;
      saveState();closeModal();if(currentView==='piano')calMonth=monthIndexForWeek(w);render();toast('Post #'+post.n+' spostato nella settimana '+w+'.');
    });
  }

  /* ---------- Grafica e immagini dei post ---------- */
  var MAX_IMAGES=4;
  var MAX_STATE_CHARS=4500000;

  function fmtFileSize(n){
    n=Number(n)||0;if(n<1024)return n+' B';if(n<1048576)return Math.round(n/1024)+' KB';return (n/1048576).toFixed(1).replace('.',',')+' MB';
  }
  function mediaFilename(img){
    var n=String(img&&img.name||'grafica').replace(/[\\/:*?"<>|]+/g,'-').trim()||'grafica';
    var type=String(img&&img.type||'');
    var ext=/png/i.test(type)?'png':/jpe?g/i.test(type)?'jpg':/webp/i.test(type)?'webp':/gif/i.test(type)?'gif':'png';
    if(!/\.[a-zA-Z0-9]{2,5}$/.test(n))n+='.'+ext;
    return n;
  }
  function mediaSectionHTML(post){
    var imgs=Array.isArray(post.images)?post.images:[];
    var count=imgs.length,full=count>=MAX_IMAGES;
    var cards=imgs.map(function(img,i){
      var nm=img.name||('grafica-'+(i+1));var dl='Scarica '+nm;
      return '<figure class="media-item"><img src="'+esc(img.dataUrl)+'" alt="'+esc(nm)+'" loading="lazy">'+
        '<div class="media-tools"><button type="button" class="media-tool" data-action="download-media" data-post="'+esc(post.id)+'" data-media="'+esc(img.id)+'" aria-label="'+esc(dl)+'" title="Scarica">'+icon('download')+'</button>'+
        '<button type="button" class="media-tool remove" data-action="remove-media" data-post="'+esc(post.id)+'" data-media="'+esc(img.id)+'" aria-label="Rimuovi '+esc(nm)+'" title="Rimuovi">'+icon('trash')+'</button></div>'+
        '<figcaption><span class="media-name">'+esc(nm)+'</span><span class="media-meta">'+esc(fmtFileSize(img.size))+'</span></figcaption></figure>';
    }).join('');
    return '<section class="media-box" aria-label="Grafica e immagini del post">'+
      '<div class="media-head"><div><span class="media-kicker">Grafica e immagini <em>opzionale</em></span><p>Carica la grafica del post oppure scaricala quando ti serve.</p></div><span class="media-count">'+count+'/'+MAX_IMAGES+'</span></div>'+
      (count?'<div class="media-grid">'+cards+'</div>':'<div class="media-empty">'+icon('image')+'<span><strong>Nessuna grafica allegata.</strong> Puoi pubblicare anche senza immagine oppure caricarla qui: resta salvata in questo dispositivo.</span></div>')+
      '<div class="media-upload-row"><label class="btn btn-soft media-upload'+(full?' disabled':'')+'" for="mediaInput">'+icon('plus')+' '+(count?'Aggiungi immagine':'Carica grafica')+'</label><input id="mediaInput" class="sr-only" type="file" accept="image/*" multiple'+(full?' disabled':'')+'></div>'+
      '<p class="media-hint">JPG, PNG, WebP o GIF · massimo '+MAX_IMAGES+' immagini per post · ottimizzate automaticamente sul dispositivo.</p>'+
    '</section>';
  }

  function processImageFile(file){
    return new Promise(function(resolve,reject){
      if(!file||!/^image\//.test(file.type||'')){reject(new Error('Formato non supportato'));return}
      if(Number(file.size)>25*1024*1024){reject(new Error('File troppo grande'));return}
      var reader=new FileReader();
      reader.onerror=function(){reject(new Error('Lettura non riuscita'))};
      reader.onload=function(){
        var img=new Image();
        img.onerror=function(){reject(new Error('Immagine non leggibile'))};
        img.onload=function(){
          try{
            var w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;
            if(!w||!h){reject(new Error('Immagine vuota'));return}
            var dataUrl='';
            if(file.type==='image/gif'&&Number(file.size)<=450000){dataUrl=String(reader.result)}
            else{
              var maxDim=1600,scale=Math.min(1,maxDim/Math.max(w,h));
              var outW=Math.max(1,Math.round(w*scale)),outH=Math.max(1,Math.round(h*scale));
              var canvas=document.createElement('canvas');canvas.width=outW;canvas.height=outH;
              var ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas non disponibile');
              ctx.imageSmoothingEnabled=true;if('imageSmoothingQuality' in ctx)ctx.imageSmoothingQuality='high';
              ctx.drawImage(img,0,0,outW,outH);
              dataUrl=canvas.toDataURL('image/webp',0.82);
              if(dataUrl.indexOf('data:image/webp')!==0)dataUrl=canvas.toDataURL('image/jpeg',0.84);
              var qualities=[0.72,0.62,0.52,0.42];
              for(var k=0;k<qualities.length&&dataUrl.length*0.75>650000;k++){
                var isWebp=dataUrl.indexOf('data:image/webp')===0;
                var next=canvas.toDataURL(isWebp?'image/webp':'image/jpeg',qualities[k]);
                if(next.length<dataUrl.length)dataUrl=next;
              }
              w=outW;h=outH;
            }
            var mime=(dataUrl.match(/^data:([^;]+)/)||[])[1]||file.type||'image/webp';
            var ext=/png/i.test(mime)?'png':/jpe?g/i.test(mime)?'jpg':/webp/i.test(mime)?'webp':/gif/i.test(mime)?'gif':'png';
            var outName=String(file.name||'grafica').replace(/\.[a-zA-Z0-9]{2,5}$/,'')+'.'+ext;
            resolve({id:uid('img'),name:outName,type:mime,size:Math.round(dataUrl.length*0.75),width:w,height:h,dataUrl:dataUrl,addedAt:Date.now()});
          }catch(err){reject(err)}
        };
        img.src=reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function bindMedia(postId){
    var input=document.getElementById('mediaInput');if(!input)return;
    input.addEventListener('change',function(){
      var files=Array.prototype.slice.call(input.files||[]);if(!files.length)return;
      input.value='';
      var post=state.posts.filter(function(p){return p.id===postId})[0];if(!post)return;
      post.images=Array.isArray(post.images)?post.images:[];
      var remaining=MAX_IMAGES-post.images.length;
      if(remaining<=0){toast('Puoi allegare al massimo '+MAX_IMAGES+' immagini per post.');return}
      if(files.length>remaining)toast('Carico le prime '+remaining+' immagini: il massimo è '+MAX_IMAGES+' per post.');
      var batch=files.slice(0,remaining);
      toast(batch.length===1?'Ottimizzo l’immagine…':'Ottimizzo le immagini…');
      Promise.all(batch.map(function(file){return processImageFile(file).catch(function(){return null})})).then(function(results){
        var snapshot=post.images.slice(),added=0,skipped=0,tooHeavy=false;
        results.forEach(function(img){
          if(!img){skipped++;return}
          post.images.push(img);
          var chars=0;try{chars=JSON.stringify(state).length}catch(err){chars=MAX_STATE_CHARS+1}
          if(chars>MAX_STATE_CHARS){post.images.pop();skipped++;tooHeavy=true;return}
          added++;
        });
        if(!added){post.images=snapshot;toast(tooHeavy?'Spazio locale quasi pieno: rimuovi qualche immagine o usa file più leggeri.':'Impossibile leggere le immagini selezionate.');return}
        if(!saveState()){post.images=snapshot;toast('Spazio locale esaurito: rimuovi un’immagine e riprova.');return}
        post.checklist=post.checklist||{};post.checklist.graphic=true;post.contentUpdatedAt=Date.now();invalidateLinkedInSchedule(post);saveState();render();openPost(postId);
        toast('Aggiunte '+added+(added===1?' immagine':' immagini')+(skipped?' · '+skipped+' ignorate':'')+'.');
      });
    });
  }

  function removeMedia(postId,mediaId){
    var post=state.posts.filter(function(p){return p.id===postId})[0];if(!post||!Array.isArray(post.images))return;
    var before=post.images.length;post.images=post.images.filter(function(img){return img.id!==mediaId});
    if(post.images.length===before)return;
    if(!post.images.length&&post.checklist)post.checklist.graphic=false;
    post.contentUpdatedAt=Date.now();invalidateLinkedInSchedule(post);
    if(!saveState()){toast('Impossibile salvare la modifica.');return}
    render();openPost(postId);toast('Immagine rimossa.');
  }

  function downloadMedia(postId,mediaId){
    var post=state.posts.filter(function(p){return p.id===postId})[0];var img=post&&Array.isArray(post.images)?post.images.filter(function(x){return x.id===mediaId})[0]:null;
    if(!img||!img.dataUrl){toast('Immagine non trovata.');return}
    var name=mediaFilename(img);
    try{
      var a=document.createElement('a');a.href=img.dataUrl;a.download=name;document.body.appendChild(a);a.click();document.body.removeChild(a);toast('Download avviato: '+name);
    }catch(err){toast('Download non disponibile: riprova dal browser.')}
  }

  /* ---------- v4.0: programmazione su LinkedIn ---------- */
  function schedSectionHTML(post){
    var published=post.status==='published';
    var st=scheduleState(post);
    var s=post.schedule;
    var badge=published?'<span class="badge badge-mint">'+icon('check')+' Pubblicato</span>':(st.key==='linkedin'?'<span class="badge badge-mint">'+icon('check')+' Attivo su LinkedIn</span>':(st.key==='stale'?'<span class="badge badge-coral">'+icon('clock')+' Da aggiornare</span>':(st.key==='requested'?'<span class="badge badge-accent">'+icon('clock')+' Da attivare</span>':(st.key==='due'?'<span class="badge badge-coral">'+icon('clock')+' Da confermare</span>':'<span class="badge badge-neutral">Non programmato</span>'))));
    var head='<div class="sched-head"><div><span class="media-kicker">Programmazione <em>automatica</em></span><p>Scegli data e ora: LinkedIn pubblica da solo all’orario scelto.</p></div>'+badge+'</div>';
    if(published){
      return '<section class="sched-box" aria-label="Programmazione del post">'+head+'<p class="sched-status">Pubblicato'+(post.publishedAt?' il <strong>'+esc(fmtDateTime(post.publishedAt))+'</strong>':'')+'.</p></section>';
    }
    var defDate='',defTime='09:00';
    if(s&&s.local){var pp=String(s.local).split('T');defDate=pp[0]||'';defTime=pp[1]||'09:00'}
    else{
      defDate=/^\d{4}-\d{2}-\d{2}$/.test(String(post.publishDate||''))?post.publishDate:'';
      defTime=post.time||'09:00';
      if(!defDate||!(parseLocalDateTime(defDate+'T'+defTime)>Date.now()+15*60000)){defDate=toLocalInput(Date.now()+24*3600000).slice(0,10);defTime=post.time||'09:00'}
    }
    var today=toLocalInput(Date.now()).slice(0,10),maxDate=toLocalInput(Date.now()+365*86400000).slice(0,10);
    var statusLine='';
    if(st.key==='linkedin')statusLine='Programmato su LinkedIn per <strong>'+esc(fmtDateTime(s.at))+'</strong> ('+esc(untilLabel(s.at))+'). Pubblica LinkedIn: non serve fare altro.';
    else if(st.key==='stale')statusLine='Testo o immagine modificati dopo la programmazione. LinkedIn ha ancora la versione precedente: tocca <strong>Invia a Twin</strong> per aggiornarla.';
    else if(st.key==='requested')statusLine='Ora scelta: <strong>'+esc(fmtDateTime(s.at))+'</strong> ('+esc(untilLabel(s.at))+'). La richiesta è salvata solo qui: tocca <strong>Invia a Twin</strong> per attivarla su LinkedIn.';
    else if(st.key==='due')statusLine='L’orario previsto (<strong>'+esc(fmtDateTime(s.at))+'</strong>) è passato. Se il post è online, confermalo con “Segna come pubblicato”; altrimenti riprogramma.';
    else statusLine='Non ancora programmato. Proposta dal piano: <strong>'+esc(fmtDateTime(parseLocalDateTime(defDate+'T'+defTime)||Date.now()))+'</strong>.';
    var saveLabel=st.key==='none'?'Programma post':(st.key==='linkedin'?'Riprogramma':'Aggiorna programmazione');
    var actions='<button type="button" class="btn btn-primary" data-action="save-schedule" data-post="'+esc(post.id)+'">'+icon('calendar')+' '+saveLabel+'</button>'+
      ((st.key==='requested'||st.key==='stale')?'<button type="button" class="btn btn-soft" data-action="share-post" data-post="'+esc(post.id)+'">'+icon('send')+' Invia a Twin</button>':'')+
      ((st.key==='requested'||st.key==='stale'||st.key==='linkedin')?'<button type="button" class="btn btn-ghost btn-small" data-action="clear-schedule" data-post="'+esc(post.id)+'">Annulla</button>':'');
    return '<section class="sched-box" aria-label="Programmazione del post">'+head+
      '<p class="sched-status">'+statusLine+'</p>'+
      '<div class="sched-fields"><label class="sched-field"><span>Data</span><input type="date" id="schedDate" value="'+esc(defDate)+'" min="'+today+'" max="'+maxDate+'"></label>'+
      '<label class="sched-field"><span>Ora · Italia</span><input type="time" id="schedTime" value="'+esc(defTime)+'"></label></div>'+
      '<div class="sched-actions">'+actions+'</div>'+
      '<p class="media-hint">Fuso orario Europe/Rome. “Invia a Twin” trasmette il testo corrente e le immagini allegate, non una copia precedente. Dopo l’invio la programmazione entra nel calendario nativo di LinkedIn e resta attiva anche se chiudi l’app.</p>'+
    '</section>';
  }

  function saveSchedule(id){
    var post=state.posts.filter(function(p){return p.id===id})[0];
    if(!post){toast('Post non trovato.');return}
    if(post.status==='published'){toast('Questo post è già pubblicato.');return}
    var dateEl=document.getElementById('schedDate'),timeEl=document.getElementById('schedTime');
    var dv=dateEl?String(dateEl.value||'').trim():'',tv=timeEl?String(timeEl.value||'').trim():'';
    if(!dv||!tv){toast('Scegli data e ora di pubblicazione.');return}
    var local=dv+'T'+tv.slice(0,5);
    var ts=parseLocalDateTime(local);
    if(!ts){toast('Data o ora non valide.');return}
    if(ts<Date.now()+15*60000){toast('Scegli un orario almeno 15 minuti nel futuro.');return}
    if(ts>Date.now()+366*86400000){toast('LinkedIn accetta programmazioni fino a circa un anno avanti.');return}
    post.schedule={local:local,at:ts,timezone:'Europe/Rome',createdAt:Date.now(),linkedin:false,needsUpdate:false};
    post.checklist=post.checklist||{};
    var prevScheduled=post.checklist.scheduled;
    post.checklist.scheduled=true;
    if(!saveState()){post.schedule=null;post.checklist.scheduled=prevScheduled;toast('Spazio locale esaurito: programmazione non salvata.');return}
    render();openPost(id);
    toast('Programmazione salvata: '+fmtDateTime(ts)+'. Tocca “Invia a Twin” per attivarla su LinkedIn.');
  }

  function clearSchedule(id){
    var post=state.posts.filter(function(p){return p.id===id})[0];
    if(!post||!post.schedule)return;
    var wasLinked=!!post.schedule.linkedin;
    post.schedule=null;
    if(post.checklist&&post.status!=='published')post.checklist.scheduled=false;
    saveState();render();openPost(id);
    toast(wasLinked?'Programmazione rimossa da Miró. Se è già attiva su LinkedIn, cancellala anche dal calendario di LinkedIn.':'Programmazione annullata.');
  }

  function scheduleQueue(){
    return state.posts.filter(function(p){return p.schedule&&p.status!=='published'}).sort(function(a,b){return a.schedule.at-b.schedule.at}).map(function(p){
      return {id:p.id,n:p.n,title:p.title,local:p.schedule.local,timezone:p.schedule.timezone||'Europe/Rome',at:new Date(p.schedule.at).toISOString(),linkedin:!!p.schedule.linkedin,needsUpdate:!!p.schedule.needsUpdate,body:p.body||p.excerpt||'',bodyEdited:!!p.bodyEdited,images:(p.images||[]).length};
    });
  }
  function scheduleQueueText(){
    var items=scheduleQueue();
    if(!items.length)return '';
    var lines=['Miró · coda programmazioni LinkedIn ('+items.length+')'];
    items.forEach(function(it){lines.push('Post #'+it.n+' · '+it.title+' → '+fmtDateTime(Date.parse(it.at))+' ('+it.timezone+')'+(it.linkedin?' · già su LinkedIn':''))});
    lines.push('');
    lines.push(JSON.stringify({app:'Miró',type:'miro.schedule.queue.v1',generatedAt:new Date().toISOString(),items:items}));
    return lines.join('\n');
  }
  function postShareText(post){
    var when=post.schedule?fmtDateTime(post.schedule.at)+' ('+(post.schedule.timezone||'Europe/Rome')+')':'da definire';
    var meta={app:'Miró',type:'miro.post.handoff.v1',postId:post.id,title:post.title,scheduledAt:(post.schedule&&post.schedule.at)?new Date(post.schedule.at).toISOString():null,timezone:post.schedule?post.schedule.timezone||'Europe/Rome':'Europe/Rome',bodyEdited:!!post.bodyEdited,images:(post.images||[]).map(function(img){return {name:img.name,type:img.type,size:img.size}})};
    return 'Miró · post #'+post.n+' · '+post.title+'\nPubblicazione: '+when+'\n\n'+(post.body||post.excerpt||'')+'\n\n---\n'+JSON.stringify(meta);
  }

  function mediaFile(img){
    return new Promise(function(resolve){
      var original=null;
      try{
        if(typeof File==='function'){
          var data=String(img&&img.dataUrl||''),comma=data.indexOf(',');
          if(comma>=0){
            var head=data.slice(0,comma),body=data.slice(comma+1);
            var mime=(head.match(/data:([^;]+)/)||[])[1]||img.type||'image/webp';
            var bin=atob(body),arr=new Uint8Array(bin.length);
            for(var i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
            original=new File([arr],mediaFilename(img),{type:mime});
          }
        }
      }catch(err){}
      function done(file){resolve(file||original)}
      try{
        if(!original||typeof Image!=='function'){done(original);return}
        var image=new Image();
        image.onerror=function(){done(original)};
        image.onload=function(){
          try{
            var canvas=document.createElement('canvas');canvas.width=image.naturalWidth||image.width;canvas.height=image.naturalHeight||image.height;
            var ctx=canvas.getContext('2d');if(!ctx){done(original);return}
            ctx.drawImage(image,0,0,canvas.width,canvas.height);
            if(!canvas.toBlob){done(original);return}
            canvas.toBlob(function(blob){
              if(!blob){done(original);return}
              try{done(new File([blob],mediaFilename(img).replace(/\.[^.]+$/,'')+'.jpg',{type:'image/jpeg'}))}catch(err){done(original)}
            },'image/jpeg',0.9);
          }catch(err){done(original)}
        };
        image.src=img.dataUrl;
      }catch(err){done(original)}
    });
  }

  function copyPostHandoff(text,withImages){
    function fallback(){
      try{
        var ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.focus();ta.select();var ok=document.execCommand('copy');document.body.removeChild(ta);toast(ok?(withImages?'Testo copiato. Allega l’immagine dalla sezione Grafica.':'Testo copiato.'):'Copia non disponibile: seleziona il testo manualmente.');
      }catch(err){toast('Copia non disponibile: seleziona il testo manualmente.')}
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){toast(withImages?'Testo copiato. Allega l’immagine dalla sezione Grafica.':'Testo copiato.')},fallback)}else fallback();
  }

  function sharePostToTwin(id){
    var post=state.posts.filter(function(p){return p.id===id})[0];
    if(!post){toast('Post non trovato.');return}
    var ta=document.getElementById('postBody');
    if(ta&&!persistPostText(id))return;
    post=state.posts.filter(function(p){return p.id===id})[0];
    var text=postShareText(post);
    var title='Miró · Post #'+post.n+' · '+post.title;
    Promise.all((post.images||[]).map(mediaFile)).then(function(files){
      files=files.filter(function(f){return !!f});
      function fallback(){copyPostHandoff(text,files.length>0)}
      if(navigator.share){
        var payload={title:title,text:text},withFiles=false;
        try{if(files.length&&navigator.canShare&&navigator.canShare({files:files})){payload.files=files;withFiles=true}}catch(err){}
        navigator.share(payload).then(function(){
          toast(withFiles?'Post con testo e immagine condiviso. Se l’hai inviato a Twin, lo aggiorno appena arriva.':'Post condiviso. Se l’immagine manca, allegala dalla sezione Grafica.');
        },function(err){
          if(err&&err.name==='AbortError')return;
          if(withFiles){navigator.share({title:title,text:text}).then(function(){toast('Testo condiviso. Allega l’immagine dalla sezione Grafica.')},function(e2){if(!e2||e2.name!=='AbortError')fallback()})}
          else fallback();
        });
      }else fallback();
    });
  }

  function shareSchedule(){
    var text=scheduleQueueText();
    if(!text){toast('Nessun post programmato da inviare.');return}
    function copyFallback(){
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(function(){toast('Coda copiata: incollala nella chat di Twin.')},function(){toast('Copia non disponibile: riprova dal browser.')});
      }else toast('Copia non disponibile: riprova dal browser.');
    }
    if(navigator.share){
      navigator.share({title:'Miró · programmazioni LinkedIn',text:text}).then(function(){toast('Coda condivisa. Se l’hai inviata a Twin, la attivo appena la ricevo.')},function(err){if(err&&err.name==='AbortError')return;copyFallback()});
    }else copyFallback();
  }

  function scheduledPosts(){return state.posts.filter(function(p){return p.schedule&&p.status!=='published'}).sort(function(a,b){return a.schedule.at-b.schedule.at})}
  function scheduledSummaryHTML(){
    var list=scheduledPosts();if(!list.length)return '';
    return '<section class="card sched-summary" aria-labelledby="schedSumTitle"><div class="panel-head"><div><span class="kicker">Calendario di pubblicazione</span><h2 id="schedSumTitle">Prossime pubblicazioni</h2><p>'+list.length+' post in programma · tocca per aprire</p></div></div><div class="sched-list">'+list.map(function(p){
      return '<button type="button" class="sched-row" data-action="open-post" data-post="'+esc(p.id)+'"><span class="sched-row-date"><strong>'+esc(fmtDateTime(p.schedule.at))+'</strong><small>'+esc(untilLabel(p.schedule.at))+' · Post #'+p.n+'</small></span>'+statusBadgeHTML(p)+'</button>';
    }).join('')+'</div></section>';
  }

  function livePanelHTML(){
    var d=live.data,status=live.status;
    var pill=status==='error'?'<span class="live-pill offline"><i></i>Offline</span>':(d?'<span class="live-pill"><i></i>Live</span>':'<span class="live-pill idle"><i></i>In attesa</span>');
    var sub=d?esc(liveUpdatedText()):(status==='error'?'Snapshot non raggiungibile: riprovo tra poco.':'Leggo lo snapshot live di LinkedIn…');
    var head='<div class="panel-head"><div><span class="kicker">LinkedIn · insights</span><h2 id="liveTitle">Insights in tempo reale</h2><p id="liveStamp">'+sub+'</p></div>'+pill+'</div>';
    var btn='<div class="live-actions"><button type="button" class="btn btn-outline btn-small" data-action="refresh-live">'+icon('reset')+' Aggiorna ora</button></div>';
    if(!d)return '<section class="card live-panel" aria-labelledby="liveTitle">'+head+btn+'</section>';
    var acc=d.account||{},w=d.windows||{},w7=w['7d']||{},w90=w['90d']||{};
    var tiles='<div class="live-grid">'+
      '<div class="live-tile"><span>Impression · 7 gg</span><strong>'+fmtInt(w7.impressions||0)+'</strong><small>'+fmtInt(w90.impressions||0)+' negli ultimi 90 giorni</small></div>'+
      '<div class="live-tile"><span>Interazioni · 90 gg</span><strong>'+fmtInt(w90.interactions!==undefined?w90.interactions:0)+'</strong><small>'+Number(w90.engagementRate||0).toFixed(1)+'% engagement</small></div>'+
      '<div class="live-tile"><span>Visite al profilo</span><strong>'+fmtInt(acc.profileViews||0)+'</strong><small>persone che hanno aperto il profilo</small></div>'+
      '<div class="live-tile"><span>Follower</span><strong>'+fmtInt(acc.followers||0)+'</strong><small>'+(acc.headline?esc(acc.headline):'totale sul profilo')+'</small></div>'+
    '</div>';
    var note='<p class="live-note">'+icon('clock')+' Dati letti dalla sezione Analisi di LinkedIn. Con l’app aperta Miró ricontrolla lo snapshot ogni 60 secondi; la fonte viene aggiornata dal sync.</p>';
    return '<section class="card live-panel" aria-labelledby="liveTitle">'+head+tiles+note+btn+'</section>';
  }

  /* ---------- Anteprima, pubblicazione, metriche ---------- */
  function bindPostEditor(id){
    var ta=document.getElementById('postBody');if(!ta)return;
    ta.addEventListener('change',function(){persistPostText(id)});
    ta.addEventListener('input',function(){
      var target=document.getElementById('liPreviewText');
      if(target)target.textContent=String(ta.value||'').trim()||'Il testo del post apparirà qui.';
    });
  }

  function invalidateLinkedInSchedule(post){
    if(!post||!post.schedule)return false;
    if(post.schedule.linkedin||post.schedule.needsUpdate){
      post.schedule.linkedin=false;
      post.schedule.needsUpdate=true;
      return true;
    }
    return false;
  }

  function persistPostText(id){
    var post=state.posts.filter(function(p){return p.id===id})[0];
    var ta=document.getElementById('postBody');
    if(!post||!ta)return true;
    var value=String(ta.value||'').replace(/\r\n?/g,'\n').trim();
    if(!value){toast('Il testo del post non può essere vuoto.');return false}
    if(value===(post.body||''))return true;
    var previous={body:post.body,bodyEdited:post.bodyEdited,bodyEditedAt:post.bodyEditedAt,contentUpdatedAt:post.contentUpdatedAt,originalBrief:post.originalBrief,schedule:post.schedule?JSON.parse(JSON.stringify(post.schedule)):null,text:post.checklist?post.checklist.text:undefined};
    if(!post.originalBrief)post.originalBrief={excerpt:post.excerpt||'',outline:post.outline||'',cta:post.cta||'',visual:post.visual||''};
    post.body=value;post.bodyEdited=true;post.bodyEditedAt=Date.now();post.contentUpdatedAt=post.bodyEditedAt;
    post.checklist=post.checklist||{};post.checklist.text=true;
    invalidateLinkedInSchedule(post);
    if(!saveState()){
      post.body=previous.body;post.bodyEdited=previous.bodyEdited;post.bodyEditedAt=previous.bodyEditedAt;post.contentUpdatedAt=previous.contentUpdatedAt;post.originalBrief=previous.originalBrief;post.schedule=previous.schedule;
      if(typeof previous.text==='undefined'){if(post.checklist)delete post.checklist.text}else post.checklist.text=previous.text;
      toast('Spazio locale esaurito: testo non salvato.');return false;
    }
    return true;
  }

  function briefHTML(post){
    var data=post.bodyEdited?(post.originalBrief||{excerpt:post.excerpt||'',outline:post.outline||'',cta:post.cta||'',visual:post.visual||''}):{excerpt:post.excerpt||'',outline:post.outline||'',cta:post.cta||'',visual:post.visual||''};
    var rows=(data.excerpt?'<div class="brief-row"><span>Hook</span><p>'+esc(data.excerpt)+'</p></div>':'')+
      (data.outline?'<div class="brief-row"><span>Struttura</span><p>'+esc(data.outline)+'</p></div>':'')+
      (data.cta?'<div class="brief-row"><span>CTA</span><p>'+esc(data.cta)+'</p></div>':'')+
      (data.visual?'<div class="brief-row"><span>Idea visiva</span><p>'+esc(data.visual)+'</p></div>':'');
    if(post.bodyEdited){
      return '<details class="post-brief brief-archive"><summary>Brief di partenza (archiviato)</summary><p class="brief-archive-note">Il testo è stato modificato: hook, struttura e idea visiva qui sotto sono quelli originali e non descrivono più il post attuale.</p>'+rows+'</details>';
    }
    return '<div class="post-brief"><div class="brief-current-label">Brief di produzione</div>'+rows+'</div>';
  }

  function linkedinPreviewHTML(post){
    var text=String(post.body||post.excerpt||'').trim();
    var imgs=Array.isArray(post.images)?post.images:[];
    var media=imgs.length?'<div class="li-media count-'+Math.min(imgs.length,4)+'">'+imgs.map(function(img){return '<img src="'+esc(img.dataUrl)+'" alt="'+esc(img.name||'Grafica del post')+'" loading="lazy">';}).join('')+'</div>':'';
    var headline=(state.profile&&state.profile.role)||'Creative Director & Designer';
    return '<details class="li-preview" aria-label="Anteprima del post su LinkedIn">'+
      '<summary class="li-preview-head"><span class="li-preview-kicker">Anteprima LinkedIn</span><span class="li-preview-toggle"><span class="li-toggle-open">Apri</span><span class="li-toggle-close">Chiudi</span></span></summary>'+
      '<div class="li-preview-body"><article class="li-card">'+
        '<div class="li-author"><span class="li-avatar" aria-hidden="true">LV</span><div class="li-author-copy"><strong>Lorenzo Vigini</strong><span>'+esc(headline)+'</span><span class="li-time">Ora · <span class="li-globe" aria-hidden="true">🌐</span></span></div><span class="li-more" aria-hidden="true">···</span></div>'+
        '<div class="li-text" id="liPreviewText">'+esc(text||'Il testo del post apparirà qui.')+'</div>'+
        media+
        '<div class="li-social"><span class="li-reactions" aria-hidden="true">👍 👏 ❤️</span><span class="li-social-note">Anteprima</span></div>'+
        '<div class="li-actions"><span>Consiglia</span><span>Commenta</span><span>Condividi</span><span>Invia</span></div>'+
      '</article>'+
      (imgs.length?'':'<p class="li-media-note">Nessuna immagine allegata: su LinkedIn uscirà solo testo.</p>')+
      '</div></details>';
  }

  function openPost(id){
    var post=state.posts.filter(function(p){return p.id===id})[0];
    if(!post){toast('Post non trovato.');return}
    if(!Array.isArray(post.images))post.images=[];
    var published=post.status==='published';
    var head=sheetHead('Post #'+post.n+' · Testo',post.day+' ore '+post.time+' · '+pillarName(post.pillar)+' · '+(post.format||'Testo'));
    var brief=briefHTML(post);
    var m=post.metrics;
    var metricsBox=m&&Number(m.impressions)>0?'<div class="metrics-inline"><span><strong>'+fmtInt(m.impressions)+'</strong> impression</span><span><strong>'+Number(m.engagement||0).toFixed(1)+'%</strong> engagement</span><span><strong>'+(Number(m.followers)>0?'+':'')+fmtInt(m.followers||0)+'</strong> follower</span>'+(m.bestTime?'<span><strong>'+esc(m.bestTime)+'</strong> orario migliore</span>':'')+'</div>':'';
    var copyText=post.body||post.excerpt||'';
    var editor='<div class="post-edit"><div class="field"><label for="postBody">Testo del post</label><textarea id="postBody" maxlength="3000" placeholder="Scrivi qui il testo del post…">'+esc(copyText)+'</textarea></div><div class="post-edit-row"><span class="post-edit-hint">L’anteprima sopra si aggiorna mentre scrivi. Salva per usare questo testo quando invii a Twin.</span><button type="button" class="btn btn-soft btn-small" data-action="save-post-text" data-post="'+esc(post.id)+'">'+icon('save')+' Salva testo</button></div></div>';
    var preview='<div class="post-preview"><h3>'+esc(post.title)+'</h3>'+metaHTML(post)+linkedinPreviewHTML(post)+brief+editor+mediaSectionHTML(post)+checklistHTML(post)+schedSectionHTML(post)+metricsBox+'</div>';
    var actions='<div class="sheet-actions"><button type="button" class="btn btn-outline" data-action="copy-post" data-post="'+esc(post.id)+'">'+icon('copy')+' Copia testo</button>'+
      '<a class="btn btn-outline" href="https://www.linkedin.com/feed/" target="_blank" rel="noopener">'+icon('external')+' Apri LinkedIn</a>'+
      (published?'<button type="button" class="btn btn-primary" data-action="edit-metrics" data-post="'+esc(post.id)+'">'+icon('results')+' '+(m&&Number(m.impressions)>0?'Modifica dati':'Inserisci dati')+'</button>':'<button type="button" class="btn btn-outline" data-action="open-reschedule" data-post="'+esc(post.id)+'">'+icon('calendar')+' Sposta</button><button type="button" class="btn btn-primary" data-action="publish-post" data-post="'+esc(post.id)+'">'+icon('send')+' Segna come pubblicato</button>')+'</div>';
    var note=published?'Pubblicato. Inserisci impression, engagement, follower e orario migliore: Miró impara da questi numeri.':'Controlla testo e grafica, scegli data e ora nella sezione Programmazione e conferma con “Segna come pubblicato” solo quando il post è davvero online.';
    openModal(head+preview+actions+'<div class="sheet-note">'+note+'</div>','post:'+post.id,'Anteprima post');
    bindMedia(post.id);
    bindPostEditor(post.id);
  }

  function copyPostText(post){
    var text=(post.body||post.excerpt||'');
    function fallback(){
      try{
        var ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.focus();ta.select();var ok=document.execCommand('copy');document.body.removeChild(ta);if(ok)toast('Testo copiato negli appunti.');else toast('Copia non disponibile: seleziona il testo manualmente.');
      }catch(err){toast('Copia non disponibile: seleziona il testo manualmente.')}
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){toast('Testo copiato negli appunti.')},fallback)}else fallback();
  }

  function toggleCheck(id,key){
    if(['text','graphic','scheduled'].indexOf(key)<0)return;
    var post=state.posts.filter(function(p){return p.id===id})[0];
    if(!post)return;
    post.checklist=post.checklist||{};
    if(post.status==='published'&&key==='scheduled'){toast('Questo post è già pubblicato.');return}
    post.checklist[key]=!post.checklist[key];
    saveState();render();
    var overlay=document.querySelector('.modal-overlay');
    if(overlay&&overlay.getAttribute('data-modal-kind')==='post:'+id)openPost(id);
  }

  function publishPost(id){
    if(!persistPostText(id))return;
    var post=state.posts.filter(function(p){return p.id===id})[0];
    if(!post)return;
    post.status='published';post.publishedAt=Date.now();post.checklist=post.checklist||{};post.checklist.scheduled=true;
    saveState();closeModal();render();toast('Post #'+post.n+' pubblicato! Inserisci i risultati reali per far imparare Miró.');
  }

  function promoteIdea(id,week,stay){
    var idx=-1;
    state.ideas.forEach(function(it,i){if(it.id===id)idx=i});
    if(idx<0)return;
    var w=Number(week)||firstFreeWeek();
    if(postForWeek(w)){toast('La settimana '+w+' è già occupata: sposta prima quel post.');return}
    var idea=state.ideas[idx];
    var n=state.posts.reduce(function(m,p){return Math.max(m,p.n||0)},0)+1;
    var cats=pillarName(idea.pillar||'p1');
    state.ideas.splice(idx,1);
    var body=(idea.note||idea.title)+(idea.outline?'\n\n'+idea.outline:'')+(idea.cta?'\n\n'+idea.cta:'');
    state.posts.push({id:uid('post'),n:n,week:w,month:monthForWeek(w),publishDate:PLAN_DATES[w]||'',title:idea.title,category:cats,pillar:idea.pillar||'p1',format:idea.format||'Testo',day:'Giovedì',time:'09:15',status:'approved',platform:'LinkedIn',excerpt:idea.note||idea.title,body:body,outline:idea.outline||'',cta:idea.cta||'',visual:idea.visual||'',checklist:{text:false,graphic:false,scheduled:false},publishedAt:null,metrics:null,images:[],schedule:null});
    saveState();
    if(stay){currentView='piano';homeTab='piano';calMonth=monthIndexForWeek(w);render();toast('Idea pianificata nella settimana '+w+': post #'+n+'.')}
    else{currentView='approvati';homeTab='piano';render();toast('Idea trasformata nel post #'+n+' · settimana '+w+'.')}
    try{window.scrollTo({top:0,behavior:'smooth'})}catch(err){window.scrollTo(0,0)}
  }

  function deleteIdea(id){
    var before=state.ideas.length;
    state.ideas=state.ideas.filter(function(it){return it.id!==id});
    if(state.ideas.length===before)return;
    saveState();render();toast('Idea eliminata.');
  }

  function openMetrics(id){
    if(!id){toast('Prima pubblica un post, poi inserisci i suoi dati.');return}
    var post=state.posts.filter(function(p){return p.id===id})[0];if(!post){toast('Post non trovato.');return}
    var m=post.metrics||{};
    var html=sheetHead('Risultati del post','Post #'+post.n+' · '+post.title)+
      '<form id="metricsForm" novalidate>'+
        '<div class="field"><label for="mImp">Impression</label><input id="mImp" type="number" inputmode="numeric" min="0" step="1" value="'+(Number(m.impressions)>0?esc(m.impressions):'')+'" placeholder="Es. 3200"></div>'+
        '<div class="field-row"><div class="field"><label for="mEng">Engagement %</label><input id="mEng" type="number" inputmode="decimal" min="0" step="0.1" value="'+(m.engagement!==undefined?esc(m.engagement):'')+'" placeholder="Es. 8,4"></div>'+
        '<div class="field"><label for="mFol">Follower guadagnati</label><input id="mFol" type="number" inputmode="numeric" min="0" step="1" value="'+(m.followers!==undefined?esc(m.followers):'')+'" placeholder="Es. 12"></div></div>'+
        '<div class="field"><label for="mTime">Orario migliore / osservato</label><input id="mTime" type="time" value="'+esc(m.bestTime||post.time||'09:15')+'"></div>'+
        '<div class="field-hint">Prendi i valori da LinkedIn → Analisi del post. L’engagement è interazioni / impression × 100.</div>'+
        '<div class="sheet-actions"><button type="button" class="btn btn-outline" data-close>Annulla</button><button type="submit" class="btn btn-primary">'+icon('save')+' Salva e fai imparare Miró</button></div>'+
      '</form>';
    openModal(html,'metrics:'+post.id,'Risultati del post');
    var form=document.getElementById('metricsForm');if(!form)return;
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      var imp=parseFloat(document.getElementById('mImp').value);
      if(!(imp>0)){toast('Inserisci almeno le impression.');return}
      var eng=Math.max(0,parseFloat((document.getElementById('mEng').value||'').replace(',','.'))||0);
      var fol=Math.max(0,parseInt(document.getElementById('mFol').value,10)||0);
      post.metrics={impressions:Math.round(imp),engagement:Math.round(eng*10)/10,followers:Math.round(fol),bestTime:document.getElementById('mTime').value||post.time||'09:15',updatedAt:Date.now()};
      saveState();closeModal();render();toast('Dati salvati: Miró ha aggiornato i risultati e ricalcolato le priorità.');
    });
  }

  function openOverallMetrics(){
    var k=effectiveKpis();
    var html=sheetHead('Dati di periodo','Impression, engagement e follower complessivi.')+
      '<form id="overallForm" novalidate>'+
        '<div class="field"><label for="oImp">Impression totali</label><input id="oImp" type="number" inputmode="numeric" min="0" step="1" value="'+(k.impressions||'')+'" placeholder="Es. 24500"></div>'+
        '<div class="field-row"><div class="field"><label for="oEng">Engagement %</label><input id="oEng" type="number" inputmode="decimal" min="0" step="0.1" value="'+(k.engagement||'')+'" placeholder="Es. 8,4"></div>'+
        '<div class="field"><label for="oFol">Follower guadagnati</label><input id="oFol" type="number" inputmode="numeric" min="0" step="1" value="'+(k.followers||'')+'" placeholder="Es. 120"></div></div>'+
        '<div class="field-hint">Sono i numeri complessivi del periodo. Se inserisci anche i dati per singolo post, Miró usa la somma dei post per i KPI e per imparare.</div>'+
        '<div class="sheet-actions"><button type="button" class="btn btn-outline" data-close>Annulla</button><button type="submit" class="btn btn-primary">'+icon('save')+' Salva dati periodo</button></div>'+
      '</form>';
    openModal(html,'metrics-overall','Dati di periodo');
    var form=document.getElementById('overallForm');if(!form)return;
    form.addEventListener('submit',function(ev){
      ev.preventDefault();var imp=parseFloat(document.getElementById('oImp').value);
      if(!(imp>=0)||isNaN(imp)){toast('Inserisci le impression totali.');return}
      var eng=Math.max(0,parseFloat((document.getElementById('oEng').value||'').replace(',','.'))||0),fol=Math.max(0,parseInt(document.getElementById('oFol').value,10)||0);
      state.kpis={impressions:Math.round(imp),engagement:Math.round(eng*10)/10,followers:Math.round(fol),source:'manual'};
      saveState();closeModal();render();toast('Dati di periodo salvati.');
    });
  }

  function resetDemo(){
    if(!window.confirm('Ripristinare i dati demo? Le modifiche salvate verranno azzerate.'))return;
    state=defaultState();saveState();closeModal();currentView='piano';homeTab='piano';ideasTab='radar';radarFilter='all';calMonth=0;render();toast('Dati demo ripristinati.');
  }

  function installApp(){
    if((window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||window.navigator.standalone){toast('Stai già usando Miró come app.');return}
    if(deferredInstall){
      try{deferredInstall.prompt()}catch(err){}
      var choice=deferredInstall.userChoice;deferredInstall=null;
      if(choice&&choice.then)choice.then(function(res){toast(res&&res.outcome==='accepted'?'Installazione avviata.':'Installazione annullata.')});
      return;
    }
    var ua=navigator.userAgent||'';
    var iOS=/iPad|iPhone|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
    toast(iOS?'Per installare: tocca Condividi e poi “Aggiungi alla schermata Home”.':'Apri il menu del browser e scegli “Installa app” o “Aggiungi alla schermata Home”.');
  }

  /* ---------- Eventi ---------- */
  function scrollTopSafe(){try{window.scrollTo({top:0,behavior:'smooth'})}catch(err){window.scrollTo(0,0)}}

  document.addEventListener('click',function(ev){
    var overlay=ev.target.closest?ev.target.closest('.modal-overlay'):null;
    if(overlay&&ev.target===overlay){closeModal();return}
    var closer=ev.target.closest?ev.target.closest('[data-close]'):null;
    if(closer){closeModal();return}
    var viewBtn=ev.target.closest?ev.target.closest('[data-view]'):null;
    if(viewBtn){ev.preventDefault();setView(viewBtn.getAttribute('data-view'));return}
    var tabBtn=ev.target.closest?ev.target.closest('[data-home-tab]'):null;
    if(tabBtn){setHomeTab(tabBtn.getAttribute('data-home-tab'));return}
    var actionEl=ev.target.closest?ev.target.closest('[data-action]'):null;
    if(!actionEl)return;
    var action=actionEl.getAttribute('data-action');
    if(action==='open-menu'){openMenu()}
    else if(action==='open-profile'){openProfile()}
    else if(action==='quick-idea'){openIdeaModal()}
    else if(action==='new-post'){openComposer()}
    else if(action==='toggle-check'){toggleCheck(actionEl.getAttribute('data-post'),actionEl.getAttribute('data-check'))}
    else if(action==='open-post'){openPost(actionEl.getAttribute('data-post'))}
    else if(action==='save-post-text'){var saveId=actionEl.getAttribute('data-post');if(persistPostText(saveId)){render();openPost(saveId);toast('Testo del post salvato.')}}
    else if(action==='copy-post'){var copyId=actionEl.getAttribute('data-post');if(persistPostText(copyId)){var p=state.posts.filter(function(x){return x.id===copyId})[0];if(p)copyPostText(p)}}
    else if(action==='publish-post'){publishPost(actionEl.getAttribute('data-post'))}
    else if(action==='save-schedule'){saveSchedule(actionEl.getAttribute('data-post'))}
    else if(action==='clear-schedule'){clearSchedule(actionEl.getAttribute('data-post'))}
    else if(action==='share-post'){sharePostToTwin(actionEl.getAttribute('data-post'))}
    else if(action==='share-schedule'){shareSchedule()}
    else if(action==='refresh-live'){refreshLive({notify:true,ui:true})}
    else if(action==='save-schedule'){saveSchedule(actionEl.getAttribute('data-post'))}
    else if(action==='clear-schedule'){clearSchedule(actionEl.getAttribute('data-post'))}
    else if(action==='share-post'){sharePostToTwin(actionEl.getAttribute('data-post'))}
    else if(action==='share-schedule'){shareSchedule()}
    else if(action==='refresh-live'){refreshLive({notify:true,ui:true})}
    else if(action==='promote-idea'){promoteIdea(actionEl.getAttribute('data-id'))}
    else if(action==='delete-idea'){deleteIdea(actionEl.getAttribute('data-id'))}
    else if(action==='reset-demo'){resetDemo()}
    else if(action==='install-app'){installApp()}
    else if(action==='ideas-tab'){ideasTab=actionEl.getAttribute('data-tab')==='backlog'?'backlog':'radar';render();scrollTopSafe()}
    else if(action==='radar-filter'){radarFilter=actionEl.getAttribute('data-filter')||'all';ideasTab='radar';render()}
    else if(action==='reset-radar-filter'){radarFilter='all';ideasTab='radar';render()}
    else if(action==='open-trend'){openTrend(actionEl.getAttribute('data-trend'))}
    else if(action==='save-angle'){saveAngle(actionEl.getAttribute('data-trend'),Number(actionEl.getAttribute('data-angle')))}
    else if(action==='add-radar'){openRadarAdd()}
    else if(action==='go-radar'){currentView='idee';ideasTab='radar';render();scrollTopSafe()}
    else if(action==='go-backlog'){currentView='idee';ideasTab='backlog';render();scrollTopSafe()}
    else if(action==='plan-slot'){openComposer({week:Number(actionEl.getAttribute('data-week'))||firstFreeWeek()})}
    else if(action==='open-reschedule'){openReschedule(actionEl.getAttribute('data-post'))}
    else if(action==='cal-prev'){calMonth=Math.max(0,calMonth-1);render()}
    else if(action==='cal-next'){calMonth=Math.min(11,calMonth+1);render()}
    else if(action==='set-cal-month'){var wk=actionEl.getAttribute('data-week');calMonth=wk?monthIndexForWeek(Number(wk)):Number(actionEl.getAttribute('data-month'))||0;render()}
    else if(action==='edit-metrics'){openMetrics(actionEl.getAttribute('data-post'))}
    else if(action==='edit-overall-metrics'){openOverallMetrics()}
    else if(action==='download-media'){downloadMedia(actionEl.getAttribute('data-post'),actionEl.getAttribute('data-media'))}
    else if(action==='remove-media'){removeMedia(actionEl.getAttribute('data-post'),actionEl.getAttribute('data-media'))}
  });

  /* ---------- Drag & drop idee → calendario ---------- */
  var dragIdeaId=null;
  document.addEventListener('dragstart',function(ev){
    var card=ev.target.closest?ev.target.closest('[data-drag-idea]'):null;if(!card)return;
    dragIdeaId=card.getAttribute('data-drag-idea');card.classList.add('dragging');
    try{ev.dataTransfer.effectAllowed='move';ev.dataTransfer.setData('text/plain',dragIdeaId)}catch(err){}
  });
  document.addEventListener('dragend',function(ev){
    var card=ev.target.closest?ev.target.closest('[data-drag-idea]'):null;if(card)card.classList.remove('dragging');
    var slots=document.querySelectorAll?document.querySelectorAll('.cal-slot.dragover'):[];for(var i=0;i<slots.length;i++)slots[i].classList.remove('dragover');
    dragIdeaId=null;
  });
  document.addEventListener('dragover',function(ev){
    var slot=ev.target.closest?ev.target.closest('[data-drop-week]'):null;if(!slot||!dragIdeaId)return;
    ev.preventDefault();slot.classList.add('dragover');try{ev.dataTransfer.dropEffect='move'}catch(err){}
  });
  document.addEventListener('dragleave',function(ev){
    var slot=ev.target.closest?ev.target.closest('[data-drop-week]'):null;if(slot)slot.classList.remove('dragover');
  });
  document.addEventListener('drop',function(ev){
    var slot=ev.target.closest?ev.target.closest('[data-drop-week]'):null;if(!slot||!dragIdeaId)return;
    ev.preventDefault();var w=Number(slot.getAttribute('data-drop-week')),id=dragIdeaId;dragIdeaId=null;slot.classList.remove('dragover');
    if(postForWeek(w)){toast('La settimana '+w+' è già occupata: sposta prima quel post.');return}
    promoteIdea(id,w,true);
  });

  document.addEventListener('keydown',function(ev){
    if(ev.key==='Escape'&&document.getElementById('modalRoot').innerHTML){closeModal()}
  });

  function playWelcome(){
    var splash=document.getElementById('welcomeSplash');if(!splash)return;
    var nameEl=document.getElementById('welcomeName');
    var raw=state.profile&&state.profile.name?String(state.profile.name).trim():'';
    var first=raw?raw.split(/\s+/)[0]:'';
    if(nameEl)nameEl.textContent=first?', '+first:'';
    var reduce=false;try{reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(err){}
    try{document.documentElement.classList.add('welcome-active')}catch(err){}
    try{document.body.classList.add('welcome-open')}catch(err){}
    var hold=reduce?850:2300;
    setTimeout(function(){
      splash.classList.add('is-leaving');
      var delay=reduce?80:520;
      setTimeout(function(){if(splash.parentNode)splash.parentNode.removeChild(splash);try{document.documentElement.classList.remove('welcome-active')}catch(err){}try{document.body.classList.remove('welcome-open')}catch(err){}},delay);
    },hold);
  }

  window.addEventListener('beforeinstallprompt',function(ev){ev.preventDefault();deferredInstall=ev});

  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){
      navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(function(){});
    });
  }

  render();
  refreshLive();
  startLiveAutoRefresh();
  playWelcome();
})();
