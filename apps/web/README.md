# music-theory : front web

Interface Vite + React 19 + TypeScript + MUI 7 (react-router 7, Tone.js pour le son).

## Commandes

```sh
npm ci            # installer les dépendances
npm run dev       # serveur de dev (proxy /scale vers http://localhost:8080)
npm run build     # tsc -b && vite build
npm run lint      # eslint
npm run preview   # prévisualiser le build
```

L'API Go (`apps/api`) doit tourner pour afficher les gammes. Voir le README racine.
