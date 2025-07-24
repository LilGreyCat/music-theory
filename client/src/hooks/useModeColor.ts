import { useTheme } from '@mui/material/styles'
import { MODES, COLORS } from '../components/ModeMenu/constants'
import { useMemo } from 'react'

export const useModeColor = (mode: string) => {
  const theme = useTheme()

  return useMemo(() => {
    const idx = MODES.indexOf(mode)
    return idx >= 0
      ? COLORS[idx]
      : theme.palette.text.secondary
  }, [mode, theme.palette.text.secondary])
};
