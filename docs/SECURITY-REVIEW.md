# Revisione sicurezza SRM (2026-12-21)

Ambito: `dangerouslySetInnerHTML` e pattern `innerHTML`/`outerHTML`/`document.write`/
`insertAdjacentHTML` nel codice applicativo. Nel repository non esistono altre
occorrenze oltre
alle 12 di `dangerouslySetInnerHTML` elencate sotto (esclusi `node_modules/` e
le build).

## Esito sintetico

| Segnalati | Veri | Corretti | Falsi positivi | Test |
|---:|---:|---:|---:|---|
| 12 | 0 | 0 | 12 | typecheck OK, eslint OK, build OK |

## Perché sono falsi positivi

Ogni `__html` passa da un sanitizer con allowlist prima di raggiungere il DOM:

- `sanitize()` - `src/renderer/utils/sanitize.ts:89`: DOMPurify 3.5.2 con
  `ALLOWED_TAGS = ['a','b','div','em','i','p','span','strong','ruby','rt','rp']`
  (nessun
  `script`, `img`, `iframe`, `style`, `form`, `svg`, `math`), `ALLOWED_ATTR = ['href']`,
  `ALLOWED_URI_REGEXP` limitato a `http(s)://` o `//`, e hook che impone
  `target="_blank" rel="noopener noreferrer"` sui link.
- Release notes - `src/renderer/release-notes-modal.tsx:143-169`: DOMPurify
  diretto con allowlist
  esplicita di tag e attributi (`alt`, `href`, `src`, `title`); la regex URI
  predefinita di DOMPurify
  blocca `javascript:` e gli schemi attivi.

| File:riga | Sorgente del contenuto | Esito |
| --- | --- | --- |
| `src/renderer/release-notes-modal.tsx:349` | Markdown delle release reso da api.github.com, poi DOMPurify | FP: sanificato |
| `src/renderer/features/item-details/components/item-details-modal.tsx:244` | Biografia artista dal server musicale | FP: `sanitize()` |
| `src/renderer/features/artists/components/album-artist-detail-content.tsx:269` | Biografia artista (`sanitizedBiography`, riga 235) | FP: `sanitize()` |
| `src/renderer/features/lyrics/lyric-line.tsx:42,47,51` | Testo, romaji e traduzione dei testi | FP: `sanitize()` |
| `src/renderer/features/lyrics/karaoke-lyric-line.tsx:96,144,149,276,284,311` | Righe karaoke, overlay e traduzioni | FP: `sanitize()` |

Nessuna soppressione (`eslint-disable`, `@ts-ignore` o simili) introdotta.

## URL controllati dall'utente → client HTTP

Nessun URL proveniente dagli HTML sanificati (testi, biografie, release notes)
viene usato come
endpoint di rete. Le richieste HTTP usano:

- l'URL del server musicale configurato dall'utente che installa il client
  (`src/renderer/utils/normalize-server-url.ts`): è la funzione primaria
  dell'app, non un input
  iniettato in un contenuto;
- costanti dei provider di testi (`lrclib`, `netease`, `simpmusic`);
- per Genius, l'URL restituito dall'API di ricerca dello stesso servizio
  (`src/main/features/core/lyrics/genius.ts:100-103,147-154`): dato di terze
  parti, non input
  utente, con risposta trattata solo come testo.

Le copertine sono caricate dagli URL forniti dal server musicale
(`use-native-image.ts:103`), come
da funzione del client. Nessuna allowlist host è applicabile senza rompere la
configurazione del
server da parte dell'utente.

## Verifiche eseguite

```text
pnpm run typecheck   -> OK
pnpm run lint-code   -> OK (eslint --max-warnings=0)
pnpm run build       -> OK
```
