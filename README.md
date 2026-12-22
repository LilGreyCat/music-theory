# music-theory

Outil web de théorie musicale : explorateur de gammes et de modes, avec lecture
des notes dans le navigateur grâce à Tone.js.

## Stack

- **API** (`apps/api`) : Go 1.24, `net/http`, godotenv.
- **Web** (`apps/web`) : Vite, React 19, TypeScript, MUI 7, react-router 7, Tone.js.

## Structure

```text
apps/
  api/   API HTTP Go (cmd/server, handlers, routes, music, tests…)
  web/   Front Vite + React
docs/    Documentation (docs/agent/project-map.md : carte du dépôt)
.github/ CI et template de PR
```

## Prérequis

- Go 1.24
- Node 22 et npm
- make

## Démarrage rapide

```sh
cp apps/api/.env.example apps/api/.env   # puis adapter si besoin
make install                             # npm ci dans apps/web
make dev-api                             # terminal 1 : API sur http://localhost:8080
make dev-web                             # terminal 2 : front Vite
```

Le port de l'API vient de `PORT` (défaut `:8080`). Le front appelle l'API en
chemin relatif (`/scale?root=…&mode=…`) ; en dev, Vite redirige `/scale` vers
`http://localhost:8080` (`apps/web/vite.config.ts`). Si vous changez `PORT`,
adaptez aussi ce proxy.

## Commandes Make

`make help` liste les cibles :

| Cible | Action |
|---|---|
| `install` | `npm ci` dans `apps/web` |
| `dev-api` | lance l'API Go |
| `dev-web` | lance le serveur de dev Vite |
| `build` | compile l'API (`apps/api/bin/server`) et le front (`apps/web/dist`) |
| `test` | tests Go puis tests web (Vitest) |
| `lint` | gofmt + go vet, puis eslint |
| `clean` | supprime les artefacts de build |

Les samples audio (`apps/web/public/samples/`) sont sous licence CC0 (VSCO 2 CE) ;
voir `apps/web/public/samples/ATTRIBUTION.md`.

## Contribution

- Branches : `feature/…`, `fix/…`, `chore/…`, créées depuis `main`.
- Ouvrir une PR vers `main` (template dans `.github/pull_request_template.md`).
- La CI (`.github/workflows/ci.yml`) doit être verte : gofmt, vet, tests Go,
  govulncheck, puis typecheck, lint, tests (Vitest) et build du front.
- Ne jamais versionner de `.env` ; ajouter toute nouvelle variable à `.env.example`.
