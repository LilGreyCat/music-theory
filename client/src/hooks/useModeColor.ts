import { useTheme } from '@mui/material/styles'
import { MODES, COLORS } from '../global/constants'
import { useMemo } from 'react'

/**
 * Given a mode string, returns the corresponding HSL color
 * (or theme.text.secondary if the note isn’t found).
 */
export const useModeColor = (mode: string) => {
  const theme = useTheme()

  return useMemo(() => {
    const modeInfo = MODES.find(m => m.name === mode);

    if (modeInfo) {
      const col = COLORS.get(modeInfo.colorIdx);
      if (col) return col;
    }

    return theme.palette.text.secondary
  }, [mode, theme.palette.text.secondary]);
};
