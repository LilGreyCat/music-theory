import { useTheme } from '@mui/material/styles'
import { COLORS, NOTES } from '../components/RootNoteMenu/constants'
import { useMemo } from 'react'

/**
 * Given a root note string, returns the corresponding HSL color
 * (or theme.text.secondary if the note isn’t found).
 */
export const useNoteColor = (root: string) => {
  const theme = useTheme()

  return useMemo(() => {
    const idx = NOTES.indexOf(root)
    return idx >= 0
      ? COLORS[idx]
      : theme.palette.text.secondary
  }, [root, theme.palette.text.secondary])
};
