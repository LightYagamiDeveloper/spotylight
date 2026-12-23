# Contribuire a SpotyLight

Grazie per l'interesse. SpotyLight è un derivato di [Feishin](https://github.com/jeffvli/feishin): prima di proporre una modifica, verifica che non riguardi un comportamento già gestito a monte e apri una issue in questo repository per discuterne.

## Segnalazioni

- Bug e richieste: usa i template in `.github/ISSUE_TEMPLATE/`.
- Problemi di sicurezza: non aprire una issue pubblica, leggi [`SECURITY.md`](SECURITY.md).

## Ambiente di sviluppo

Requisiti: Node.js 24.x consigliato (l'immagine Docker usa `node:24.22.3-alpine`) e pnpm `11.5.2` (fissato in `packageManager`).

```sh
pnpm install
pnpm run dev          # app Electron in sviluppo
pnpm run dev:watch    # sviluppo con reload del processo main
pnpm run lint         # typecheck + eslint + stylelint
pnpm run lint:fix     # fix automatico di eslint e stylelint
```

Prima di aprire una pull request esegui `pnpm run lint` e verifica manualmente la modifica nella app.

## Commit e pull request

- Messaggi di commit in formato [Conventional Commits](https://www.conventionalcommits.org/), verificati da commitlint (config in `commitlint.config.mjs`).
- Una PR per volta, con descrizione chiara del problema e della soluzione; screenshot o registrazioni per le modifiche alla UI.
- Non aggiornare manualmente i file di traduzione oltre `src/i18n/locales` inglese se non sei il traduttore della lingua.

## Licenza delle contribuzioni

Contribuendo accetti che il tuo codice sia distribuito con la licenza del progetto, GPL-3.0 (vedi [`LICENSE`](LICENSE)).
