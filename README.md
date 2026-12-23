# SpotyLight

![Linguaggio](https://img.shields.io/badge/Linguaggio-TypeScript-3178C6?logo=typescript&logoColor=white) ![Licenza](https://img.shields.io/badge/Licenza-GPL--3.0-blue) ![CI](https://img.shields.io/github/actions/workflow/status/LightYagamiDeveloper/spotylight/test.yml?branch=main&label=CI) ![Versione](https://img.shields.io/badge/Versione-1.17.0-blue)

Client musicale self-hosted in stile Spotify per la propria libreria su Navidrome (e su server compatibili Subsonic/OpenSubsonic o Jellyfin).

SpotyLight è un derivato di [Feishin](https://github.com/jeffvli/feishin): mantiene l'interfaccia e le funzioni del progetto originale, con branding proprio, supporto PWA per la versione web e hardening di sicurezza. La licenza resta la GPL-3.0 del progetto originale.

## Indice

- [Stato](#stato)
- [Funzioni principali](#funzioni-principali)
- [Requisiti](#requisiti)
- [Installazione](#installazione)
  - [Docker Compose (versione web)](#docker-compose-versione-web)
  - [Sviluppo e desktop](#sviluppo-e-desktop)
- [Uso](#uso)
  - [Configurazione tramite variabili d'ambiente](#configurazione-tramite-variabili-dambiente)
- [Test](#test)
- [Struttura](#struttura)
- [Contribuire e sicurezza](#contribuire-e-sicurezza)
- [Licenza](#licenza)
- [Crediti](#crediti)

## Stato

- Versione applicazione: `1.17.0` (da `package.json`).
- Sviluppo attivo sulla branch predefinita `main`.
- Nessuna release pubblicata: si installa via Docker/Compose oppure si compila dai sorgenti.

## Funzioni principali

- Interfaccia moderna in stile Spotify, tema scuro e chiaro, temi personalizzabili.
- Supporto server Navidrome, Subsonic/OpenSubsonic e Jellyfin.
- Player web integrato e, nella app desktop, backend player MPV.
- Scrobbling verso il server, testi sincronizzati e non, editor di playlist smart (Navidrome).
- Versione web installabile come PWA (service worker per l'app shell).
- Versione desktop Electron multipiattaforma (Windows, macOS, Linux).

## Requisiti

- Un server musicale: [Navidrome](https://www.navidrome.org/), un server [OpenSubsonic](https://opensubsonic.netlify.app/) o [Jellyfin](https://jellyfin.org/).
- Per l'uso via Docker: Docker e Docker Compose.
- Per lo sviluppo o la build desktop: Node.js 24.x (l'immagine Docker usa `node:24.22.3-alpine`) e pnpm `11.5.2` (versione fissata in `packageManager`); per il player desktop serve MPV.

## Installazione

### Docker Compose (versione web)

Il file [`docker-compose.yaml`](docker-compose.yaml) del repository contiene un esempio pronto:

```yaml
services:
    spotylight:
        container_name: spotylight
        image: "ghcr.io/lightyagami28/spotylight:latest"
        restart: unless-stopped
        environment:
            - SERVER_NAME=Navidrome
            - SERVER_LOCK=true
            - SERVER_TYPE=navidrome
            - SERVER_URL=https://musica.example.com
            - LEGACY_AUTHENTICATION=false
            - ANALYTICS_DISABLED=true
        ports:
            - 127.0.0.1:9180:9180
```

Poi:

```sh
docker compose up -d
```

L'interfaccia è raggiungibile su `http://localhost:9180` (healthcheck su `/healthz`).

### Sviluppo e desktop

```sh
pnpm install
pnpm run dev          # app Electron in sviluppo
pnpm run dev:remote   # solo app remote, in sviluppo
pnpm run build        # build Electron + remote
pnpm run build:web    # build della app web standalone
pnpm run package      # pacchettizzazione desktop
```

Lo script `postinstall` scarica Electron e ricompila le dipendenze native; servono gli strumenti di build della piattaforma.

## Uso

1. Avvia l'app (Docker, web o desktop).
2. Apri il menu server e aggiungi il tuo server inserendo URL completo (protocollo e porta), utente e password.
3. Per Navidrome conviene salvare la password e alzare il `SessionTimeout` del server (es. 72h).

### Configurazione tramite variabili d'ambiente

Usate dalla versione Docker/web:

| Variabile | Significato |
| --- | --- |
| `SERVER_NAME` | Nome predefinito del server mostrato nel login |
| `SERVER_TYPE` | Tipo di server: `navidrome`, `subsonic`, `jellyfin` |
| `SERVER_URL` | URL del server, es. `https://musica.example.com` |
| `SERVER_LOCK` | Se `true` e nome/tipo/url sono impostati, l'utente può cambiare solo utente e password |
| `LEGACY_AUTHENTICATION` | Autenticazione legacy (in chiaro) per server Subsonic/OpenSubsonic, con `SERVER_LOCK=true` |
| `REMOTE_URL` | URL pubblico separato per funzioni esterne (es. condivisione) |
| `ANALYTICS_DISABLED` | `true` disattiva le statistiche d'uso |
| `PUBLIC_PATH` | Sottopercorso in cui è ospitata l'app, es. `/spotylight` |
| `CSP_EXTRA_SRC` | Origini aggiuntive consentite dalla Content-Security-Policy |

Le impostazioni dell'app (tema, lingua, ecc.) possono essere forzate al primo avvio con variabili `FS_*`: elenco completo in [`docs/ENV_SETTINGS.md`](docs/ENV_SETTINGS.md).

## Test

La CI (`.github/workflows/test.yml`) esegue:

```sh
pnpm run lint        # typecheck + eslint + stylelint
pnpm exec commitlint # verifica dei messaggi di commit
```

L'unico test unitario presente è `tests/filter-regex.test.mjs` (runner `node:test`):

```sh
node --test tests/
```

Richiede le dipendenze installate (`pnpm install`) e un Node.js con supporto nativo al type stripping dei file TypeScript. La CI attuale non lo esegue.

## Struttura

```
src/
  main/      processo principale Electron (finestra, menu, logger)
  preload/   bridge IPC: player MPV, testi, temi, MPRIS, Discord RPC
  renderer/  interfaccia React (componenti, store Zustand, API, temi)
  remote/    app remote web (controllo remoto del player)
  shared/    codice condiviso tra processi (API, componenti, hook, tipi)
  i18n/      traduzioni e configurazione i18next
docs/        documentazione utente e per agenti
tests/       test unitari
```

## Contribuire e sicurezza

- Modifiche: leggi [CONTRIBUTING.md](CONTRIBUTING.md) e il
  [codice di condotta](CODE_OF_CONDUCT.md); il registro delle modifiche è in
  [CHANGELOG.md](CHANGELOG.md).
- Vulnerabilità: segui [SECURITY.md](SECURITY.md) e usa il canale privato, non
  una issue pubblica.

## Licenza

GPL-3.0. Vedi [`LICENSE`](LICENSE).

## Crediti

- [Feishin](https://github.com/jeffvli/feishin) di jeffvli, progetto originale da cui SpotyLight deriva (GPL-3.0). Feishin è a sua volta un rewrite di [Sonixd](https://github.com/jeffvli/sonixd).
- Modifiche e branding SpotyLight: LightYagami28 / LightYagamiDeveloper.
