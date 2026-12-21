# Lecteur d'instrument pour l'explorateur de gammes

Racine web : `apps/web/src`. Aucun changement d'API (`GET /scale` inchangé, pas
de `api-contract.md` : contrat = types TS ci-dessous). Aucune maquette fournie :
on réutilise le thème MUI et les patterns de `ModeMenu`/`ScaleDisplayer`.

## Critères d'acceptation

1. Clic (ou Enter/Espace) sur une note affichée joue cette note ; si
   l'instrument n'est pas chargé, il est chargé puis la note est jouée.
2. ▶ joue la gamme en montée, 7 notes + tonique à l'octave (8 notes).
3. Le sélecteur d'instrument est dans l'URL (`instrument_Scales`) et survit à un
   rechargement ; valeur inconnue = instrument par défaut.
4. Seul l'instrument choisi est téléchargé, une seule fois par session.
5. Échec de chargement : message non bloquant, la page reste utilisable.
6. Les notes `B#`, `Cb`, `Dbb`, `C##`... ont la bonne hauteur (voir §3).

## 1. Query param

- Nom : `instrument_Scales` (`instrument_${toolName}`, `TOOL_NAME = "Scales"`).
- Valeur : `id` d'instrument (nom du dossier `public/samples/<id>/`, qui doit
  être une clé de `SampleLibrary.list`, ex. `piano`).
- Défaut : `piano` (`DEFAULT_INSTRUMENT`). Absent => défaut, URL non réécrite.
- Valeur inconnue (absente de `INSTRUMENTS`) => traitée comme le défaut, URL non
  réécrite, aucune erreur affichée ; le sélecteur montre le défaut.
- Écrit via `useQueryParam` (conserve `root_Scales`/`mode_Scales`). Comme
  root/mode, chaque changement ajoute une entrée d'historique (pas de `replace`).
- Liste paramétrable : `INSTRUMENTS: InstrumentInfo[]` (`{ id, label }`) dans
  `global/constants.ts`, à côté de `MODES`. Liste finale = résultat de la
  recherche de licences ; seuls les instruments dont les fichiers sont dans
  `public/samples/` y figurent.

## 2. Placement

Un seul composant responsive `ScalePlayerControls` (pas de duplication
Desktop/Mobile : un `Select` MUI suffit aux deux, comme `MobileModeMenuForm`).
Dans `Scale.tsx`, rendu entre le `Typography` d'en-tête et la `Box` des notes.

- Desktop (`md+`) : une ligne `Box` flex, `alignItems: center`, `gap: 1.5`,
  alignée à gauche sous l'en-tête : `[IconButton ▶/■] [Select Instrument]`.
  Select `size="small"`, `minWidth: 160`.
- Mobile (`xs`) : même ligne, pleine largeur ; Select `flex: 1`. IconButton
  zone tactile >= 44x44 px.
- Select : `InputLabel` "Instrument", options `label` d'`INSTRUMENTS`.
- Message d'erreur : `Alert` MUI (`severity="warning"`, fermable) sous cette
  ligne, au-dessus des notes.

## 3. Hauteur des notes (fonction pure)

Contexte API vérifié : `name` sans octave ; racines = 12 noms en dièses
(`CHROMATIC_SCALE`) ; l'orthographe suit la séquence de lettres, d'où `E#`, `B#`,
`C##`, `F##`, `G##` (ex. A# majeur) ; `bb` possible (`Dbb`, `Fbb`...) d'après
`ChromaticSpellings`. Notation : `#` et `b` répétés, jamais `x` ni `♯`.
Toutes les graphies de `global/constants.ts` `NOTES` doivent être acceptées.

Règle : la hauteur dépend uniquement de la classe de hauteur (demi-tons depuis
C), jamais de la lettre.

- `pc(name)` = (index de lettre {C:0,D:2,E:4,F:5,G:7,A:9,B:11} + nb de `#` - nb
  de `b`) modulo 12.
- Tonique = octave 4 : MIDI `60 + pc(tonique)` (donc C4..B4 ; `B#` => C4, `Cb`
  => B4, pas de décalage d'octave selon la lettre).
- Note `i` : `MIDI_0 + ((pc_i - pc_0 + 12) % 12)` ; si <= note précédente,
  +12 (garde-fou).
- Gamme : 8e note = tonique + 12 (octave).
- Sortie en notation Tone avec dièses seulement (`C#4`, jamais `Db4`/`C##4`) :
  noms valides pour Tone 15 et clés des samples (`Cs4.mp3` = clé `C#4`).

```ts
// utils/playableNotes.ts
/** names = noms API sans octave, dans l'ordre de la gamme.
 *  Retourne names.length + 1 pitches ; l'index i < n est aussi la hauteur
 *  jouée au clic sur la note i ; le dernier est la tonique à l'octave.
 *  [] si names est vide. Nom inconnu => throw Error(`Unknown note: ${n}`). */
export function toPlayableNotes(names: string[]): string[];
```

| Entrée | Sortie |
|---|---|
| `[]` | `[]` |
| `['C','D','E','F','G','A','B']` | `['C4','D4','E4','F4','G4','A4','B4','C5']` |
| `['A','B','C#','D','E','F#','G#']` | `['A4','B4','C#5','D5','E5','F#5','G#5','A5']` |
| `['Eb','F','G','Ab','Bb','C','D']` | `['D#4','F4','G4','G#4','A#4','C5','D5','D#5']` |
| `['A#','B#','C##','D#','E#','F##','G##']` | `['A#4','C5','D5','D#5','F5','G5','A5','A#5']` |
| `['B#','C##']` | `['C4','D4','C5']` |
| `['Cb','Db']` | `['B4','C#5','B5']` |
| `['Dbb']` | `['C4','C5']` |
| `['Fbb']` | `['D#4','D#5']` |
| `['H']` | throw |

Rythme : une note toutes les `0.45 s` (`NOTE_INTERVAL_S`), tenue `0.6 s`
(`NOTE_DURATION_S`), vélocité par défaut ; clic isolé : tenue `0.8 s`. Gamme
complète ~3,2 s. Ces constantes vivent dans le hook (hors fonction pure).

## 4. États et comportements

Machine : `idle | loading | playing`, plus `error` (message indépendant).

- Premier geste (clic note ou ▶) : `Tone.start()` appelé dans le handler
  avant tout `await` (geste utilisateur) ; puis charger l'instrument, puis
  jouer l'action demandée (note ou gamme). Pas de second clic nécessaire.
- Loading : ▶ remplacé par `CircularProgress size=24` (bouton `disabled`,
  `aria-busy`) ; Select reste actif ; clics notes/▶ ignorés pendant le chargement.
- Playing : ▶ devient ■ (`StopIcon`, aria-label "Stop") ; re-clic = stop
  immédiat (`releaseAll`, annulation des timers). Clic sur une note pendant la
  lecture = stoppe la séquence et joue cette note.
- Changement d'instrument : en lecture => stop immédiat, pas de relance
  auto ; pendant un chargement => le chargement va au bout et est mis en cache,
  mais l'action en attente est annulée (pas de son surprise) ; l'utilisateur
  doit recliquer.
- Changement de racine/mode ou démontage : stop (cleanup du hook). Attention :
  `ScaleDisplayer` démonte `Scale` pendant le refetch => le cache ne doit PAS
  vivre dans l'état du composant.
- Cache : `Map<instrumentId, Promise<Tone.Sampler>>` au niveau module
  (`utils/samplerCache.ts`). Obligatoire : `SampleLibrary.load` mute des tables
  globales (`minify` supprime des échantillons à chaque appel, `ext` est global)
  => ne jamais charger deux fois le même instrument. Échec => entrée retirée
  (retry possible au clic suivant).
- Chargement (vérifié dans la lib) : `SampleLibrary.load` retourne un
  `Tone.Sampler` de façon SYNCHRONE (le `.d.ts` actuel `Promise<Sampler>` est
  faux) ; la fin du chargement arrive par l'option `onload`, et la lib ne
  relaie aucun `onerror`. Appel : `{ instruments: id, baseUrl:
  \`${import.meta.env.BASE_URL}samples/\`, ext: '.mp3', minify: true, onload }`,
  puis `toDestination()`. Détection d'échec : timeout 15 s (+ `Tone.loaded()` si
  son rejet sur 404 est confirmé par le frontend). Fichiers attendus :
  `public/samples/<id>/<Nom>.mp3`, nommage de la lib (`Cs4.mp3` pour `C#4`).
- Erreur : `Alert` "Could not load <label>. Click a note or play to retry." ;
  n'empêche ni la navigation ni le changement d'instrument ; effacée au
  prochain essai ou à la fermeture.
- Disabled : ▶ désactivé uniquement pendant `loading`.
- Langue : l'UI est en anglais (`Pick a Mode`, `Scale Explorer`) : textes et
  aria-labels en anglais (voir questions ouvertes).

## 5. Accessibilité

- `ScaleStep` : racine = `ButtonBase` MUI (`component="button"`, type button),
  donc Tab/Enter/Espace natifs. `aria-label` = `Play <nom lisible>`, ex.
  `Play E flat`, `Play C double sharp`, `Play B sharp` (table `NAME_WORDS`
  lettre/altération). Le rôle d'intervalle reste lisible dans le contenu.
- Focus visible : `&.Mui-focusVisible { outline: 2px solid <couleur note>;
  outline-offset: 2px }` ; `cursor: pointer`.
- ▶/■ : `aria-label` "Play scale" / "Stop" ; `Select` avec `labelId`.
- `Alert` d'erreur : `role="alert"`. Le changement de couleur de note active ne
  doit pas être le seul indicateur : ajouter `aria-current="true"` à la note
  active.

## 6. Feedback de la note en cours (recommandé, simple)

`activeIndex: number | null` renvoyé par le hook ; `ScaleStep` reçoit `active` :
fond `alpha(color, 0.35)` + bordure pleine. Mis à jour par `setTimeout` calé sur
`NOTE_INTERVAL_S` (annulés au stop/démontage), sans transition ni animation. La
8e note (octave) n'a pas de carte : `activeIndex` repasse à `null`. Clic isolé :
active pendant sa durée.

## 7. Fichiers

Créés :
- `utils/playableNotes.ts` : `toPlayableNotes`, pure, testable.
- `utils/samplerCache.ts` : `loadSampler(id): Promise<Tone.Sampler>`.
- `hooks/useInstrument.ts` : `instrument_Scales` + validation -> `{ instrument,
  setInstrument }` (sur `useQueryParam`).
- `components/ScaleDisplayer/ScalePlayerControls.tsx` : ▶/■, `Select`, `Alert`.

Modifiés :
- `hooks/useNotePlayer.ts` : réécrit (état, `playNote(i)`, `playScale()`,
  `stop()`, `activeIndex`, `loading`, `error`) ; paramètres `(names, instrument)`.
  Appelé dans `Scale.tsx` (noms de `scale.notes`).
- `types/tonejs-instruments.d.ts` : `load` retourne `Sampler`, ajouter `ext?`,
  `minify?`, `onload?`.
- `components/ScaleDisplayer/Scale.tsx` : insère `ScalePlayerControls`, passe
  `onPlay`/`active` aux `ScaleStep`.
- `components/ScaleDisplayer/ScaleStep.tsx` : `ButtonBase`, `onPlay`, `active`,
  `ariaLabel`.
- `global/constants.ts` : `INSTRUMENTS`, `DEFAULT_INSTRUMENT`.
- `public/samples/<id>/` : fichiers fournis après la recherche de licences
  (+ attributions éventuelles).

## 8. Hors scope

Accords/arpèges, descente, tempo/volume réglables, plusieurs instruments
simultanés, lecture hors page Scales, préchargement/preload, service worker/
cache hors ligne, métronome, MIDI, ajout de l'octave sélectionnable, refonte du
code mort `DesktopScaleStep.tsx`, correction de `useQueryParam` (closure
périmée de `searchParams`) et des valeurs `COLORS` qui se terminent par `;`.

## Questions ouvertes

1. Aucun runner de tests web (`vitest` absent) : les exemples du §3 exigent d'en
   ajouter un (dépendance de dev) ou de les couvrir autrement. Décision humaine.
2. Langue des libellés/aria-labels : anglais (cohérent avec l'UI) retenu, alors
   que le brief donnait un exemple français ; à confirmer.
3. Plage des samples (octave 4-5, jusqu'à B5) à vérifier par instrument.
