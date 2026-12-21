import React from 'react'
import { Box, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'
import type { SxProps, Theme } from '@mui/material'
import { COLORS, NOTES } from '../../global/constants'

const FALLBACK_COLOR = 'hsl(0, 0%, 50%)'

const noteColor = (note: string): string => {
  const colorIdx = NOTES.find((n) => n.name === note)?.colorIdx
  return (colorIdx !== undefined && COLORS.get(colorIdx)) || FALLBACK_COLOR
}

interface ScaleStepProps {
  note: string
  role: string
}

const stepSx = (note: string): SxProps<Theme> => ({
  display: { xs: 'none', md: 'flex'},
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  bgcolor: 'background.paper',
  border: `1px solid`,
  borderColor: alpha(noteColor(note), 0.5),
  borderRadius: '8px',
  p: 1,
  m: 0.5,
  minWidth: 100,
  minHeight: 60,
  textAlign: 'center',
  color: noteColor(note)
});

export const DesktopScaleStep: React.FC<ScaleStepProps> = ({ note, role }) => (
  <Box sx={stepSx(note)}>
    <Typography variant="h6">
      {note.replaceAll('#', '♯')}
    </Typography>
    <Typography variant="caption" color="text.secondary">
      {role}
    </Typography>
  </Box>
);
