import React from 'react'
import { Box, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'
import type { SxProps, Theme } from '@mui/material'
import { COLORS, NOTES } from '../RootNoteMenu/constants'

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
  borderColor: alpha(COLORS[NOTES.indexOf(note)], 0.5),
  borderRadius: '8px',
  p: 1,
  m: 0.5,
  minWidth: 100,
  minHeight: 60,
  textAlign: 'center',
  color: COLORS[NOTES.indexOf(note)]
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
