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
  être une clé de `SAMPLE_NOTES`, ex. `piano`).
- Défaut : `piano` (`DEFAULT_INSTRUMENT`). Absent => défaut, URL non réécrite.
- Valeur inconnue (absente de `INSTRUMENTS`) => traitée comme le défaut, URL non
  réécrite, aucune erreur affichée ; le sélecteur montre le défaut.
- Écrit via `useQueryParam` (conserve `root_Scales`/`mode_Scales`). Comme
  root/mode, chaque changement ajoute une entrée d'historique (pas de `replace`).
- Liste paramétrable : `INSTRUMENTS: InstrumentInfo[]` (`{ id, label }`) dans
  `global/constants.ts`, à côté de `MODES`. Liste finale (licence CC0, VSCO 2
  CE) : piano, organ, harp, violin, flute, trumpet, xylophone.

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
complète ~3,2 s. Ces constantes vivent dans `utils/scheduleNotes.ts` (hors
fonction pure), ré-exportées par le hook.

Décalage d'octave : `OCTAVE_SHIFT` (`global/sampleMaps.ts`, 0 par défaut,
`xylophone: 1`, l'instrument sonnant une octave au-dessus de sa notation) est
appliqué au moment de jouer (`shiftOctave`) ; `toPlayableNotes` reste pure.
Plage jouée : C4-B5 (C5-B6 pour le xylophone).

Déclenchement : RIEN n'est programmé à l'avance dans l'AudioContext.
`triggerAttackRelease(note, d, tempsFutur)` enregistre le relâchement
immédiatement et retire la source de `_activeSources` : `releaseAll()` ne
pourrait plus la couper et Stop n'arrêterait pas le son. Chaque note est donc
attaquée par un `setTimeout` (`triggerAttack`) et relâchée par un second
(`triggerRelease`) ; annuler les timers + `releaseAll()` coupe tout (gigue
setTimeout acceptée).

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
  (`utils/samplerCache.ts`) : un instrument n'est chargé qu'une fois par
  session. Échec => entrée retirée (retry possible au clic suivant).
  `resetSamplerCache()` est réservé aux tests.
- Chargement : `new Tone.Sampler({ urls, baseUrl:
  `${import.meta.env.BASE_URL}samples/<id>/`, onload, onerror }).toDestination()`
  construit depuis `SAMPLE_NOTES` (`global/sampleMaps.ts`, noms de fichiers
  `Cs4.mp3` pour `C#4`). `@stellarogs/tonejs-instruments` n'est plus utilisée
  (sa table note->fichier ne correspondait plus au dépôt amont ; dépendance et
  `.d.ts` supprimés). Échec : `onerror` natif, plus un timeout de 15 s en
  filet ; la promesse ne se règle qu'une fois (drapeau `settled`), un `onload`
  tardif après timeout est ignoré. Seuls les samples qui sont le plus proche
  d'une note jouable sont livrés (voir `ATTRIBUTION.md`, `SHA256SUMS`).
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
- `utils/playableNotes.ts` : `toPlayableNotes`, pure, testée (vitest).
- `utils/scheduleNotes.ts` : `scheduleNote`, `scheduleScale` (timers, voir §3).
- `utils/samplerCache.ts` : `loadSampler(id)`, `resetSamplerCache()` (tests).
- `global/sampleMaps.ts` : `SAMPLE_NOTES`, `OCTAVE_SHIFT`, `shiftOctave`.
- `hooks/useInstrument.ts` : `instrument_Scales` + validation -> `{ instrument,
  setInstrument }` (sur `useQueryParam`).
- `components/ScaleDisplayer/ScalePlayerControls.tsx` : ▶/■, `Select`, `Alert`.
- `public/samples/<id>/*.mp3`, `ATTRIBUTION.md`, `SHA256SUMS`.

Modifiés :
- `hooks/useNotePlayer.ts` : réécrit (état, `playNote(i)`, `playScale()`,
  `stop()`, `activeIndex`, `loading`, `error`) ; paramètres `(names, instrument)`.
- `components/ScaleDisplayer/Scale.tsx` : insère `ScalePlayerControls`, passe
  `onPlay`/`active` aux `ScaleStep`.
- `components/ScaleDisplayer/ScaleStep.tsx` : `ButtonBase`, `onPlay`, `active`,
  `aria-label` "Play <nom>, <rôle>".
- `global/constants.ts` : `INSTRUMENTS`, `DEFAULT_INSTRUMENT`, `TOOL_NAME`.

## 8. Hors scope

Accords/arpèges, descente, tempo/volume réglables, plusieurs instruments
simultanés, lecture hors page Scales, préchargement/preload, service worker/
cache hors ligne, métronome, MIDI, ajout de l'octave sélectionnable, refonte du
code mort `DesktopScaleStep.tsx`, correction de `useQueryParam` (closure
périmée de `searchParams`) et des valeurs `COLORS` qui se terminent par `;`.

## Questions ouvertes

Fermées : runner de tests (vitest ajouté), bibliothèque d'instruments (retirée,
`Tone.Sampler` direct), plage des samples (C4-B5, C5-B6 pour le xylophone).
Reste à confirmer : libellés et aria-labels en anglais (cohérent avec l'UI).
