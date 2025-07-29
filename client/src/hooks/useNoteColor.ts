import { useTheme } from '@mui/material/styles'
import { NOTES, COLORS } from '../global/constants';
import { useMemo } from 'react'

/**
 * Given a root note string, returns the corresponding HSL color
 * (or theme.text.secondary if the note isn’t found).
 */
export const useNoteColor = (root: string) => {
  const theme = useTheme();

  return useMemo(() => {
    const noteInfo = NOTES.find(n => n.name === root);

    if (noteInfo) {
      const col = COLORS.get(noteInfo.colorIdx);
      if (col) return col;
    }
    
    return theme.palette.text.secondary;
  }, [root, theme.palette.text.secondary]);
};
