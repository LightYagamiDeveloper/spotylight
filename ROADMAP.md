---
repo: LightYagamiDeveloper/spotylight
tags: [roadmap]
---
# Roadmap

## Obiettivo
Client musicale self-hosted per Navidrome con interfaccia in stile Spotify, utilizzabile come app desktop e web.

## Fatto recente
- Versione 1.17.0 (`package.json`), descrizione e autore della copia, licenza GPL-3.0.
- 2026-12-23: manutenzione dipendenze con `engines` Node dichiarati e migrazione a `i18next-cli` (PR #14); major aggiornate, tra cui eslint 10, i18next 27, electron-vite 6 e pragmatic-dnd 4 (PR #15); documentazione gold standard (PR #16); action CI pinnate all'ultima versione (PR #17).

## In corso
- Nessuna PR aperta.
- README e CHANGELOG sono ancora quelli del progetto di partenza (Feishin): da riscrivere per spotylight.

## Prossimi passi
1. Scrivere README e CHANGELOG propri, con installazione, comandi e crediti all'upstream.
2. Rimuovere lo stub `@types/react-window` se non serve più (ci sono `react-window` 1.8.11 e l'alias `react-window-v2`).
3. Controllare le dipendenze rimaste datate con `pnpm outdated`.
4. Verificare `pnpm lint` e `pnpm build` dopo le major aggiornate (NON VERIFICATO in questa roadmap).
5. Definire come viene pubblicata l'app (desktop e web) e con quale licenza/attribuzione.

## Problemi noti
- README e CHANGELOG dell'upstream non descrivono spotylight.
- Due versioni di react-window presenti insieme (1.8.11 e alias v2).
- Le major sono state aggiornate il 2026-12-23: la build non è ancora stata verificata dopo l'aggiornamento.

## Blocchi
- Server Navidrome per provare il client con dati veri.
- Decisione di Light su distribuzione dell'app e crediti/licenza dell'upstream.
