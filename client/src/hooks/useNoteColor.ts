import { useTheme } from '@mui/material/styles'
import { useMemo } from 'react'

/**
 * Given a root note string, returns the corresponding HSL color
 * (or theme.text.secondary if the note isn’t found).
 */
export function useNoteColor(root: string) {
  const theme = useTheme()

  return useMemo(() => {
    const idx = NOTES.indexOf(root)
    return idx >= 0
      ? COLORS[idx]
      : theme.palette.text.secondary
  }, [root, theme.palette.text.secondary])
};

const NOTES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];

const COLORS = [
    "hsl(0, 80%, 60%);",
    "hsl(30, 80%, 60%);",
    "hsl(60, 80%, 60%);",
    "hsl(90, 80%, 60%);",
    "hsl(120, 80%, 60%);",
    "hsl(150, 80%, 60%);",
    "hsl(180, 80%, 60%);",
    "hsl(210, 80%, 60%);",
    "hsl(240, 80%, 60%);",
    "hsl(270, 80%, 60%);",
    "hsl(300, 80%, 60%);",
    "hsl(330, 80%, 60%);",
];
