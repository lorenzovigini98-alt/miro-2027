# Miro

Miro e il piano editoriale LinkedIn 2027: dashboard, backlog idee, coda approvati, pubblicazione e analytics. PWA statica mobile-first, senza dipendenze esterne. Progetto separato da Bro / Il mio 2027.

## Live

https://lorenzovigini98-alt.github.io/miro-2027/

## Funzioni

- Dashboard Piano 2027 con anello settimanale, progresso 1/52, hero card e avatar.
- Post della settimana con checklist interattiva (testo, grafica, programmazione).
- Idea rapida con testo o dettatura vocale (Web Speech API quando disponibile).
- Nuovo Post con titolo, hook, categoria, giorno e orario.
- Idee: backlog con trasformazione in post ed eliminazione.
- Approvati: coda, anteprima, copia testo, LinkedIn e pubblicazione simulata.
- Risultati: KPI, andamento impression, engagement per formato e insight.
- PWA installabile con service worker e dati salvati in localStorage.
- Layout responsive: bottom navigation su mobile, sidebar su desktop.

## File

- index.html - shell PWA
- styles.css - design token, componenti e responsive
- app.js - stato locale, rendering e interazioni
- manifest.json, sw.js, assets/ - installabilita, cache e immagini
