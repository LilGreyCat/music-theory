import React from 'react'
import { Box, Typography } from '@mui/material'
import type { SxProps, Theme } from '@mui/material'

interface ScaleStepProps {
  note: string
  role: string
}

const stepSx: SxProps<Theme> = theme => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  bgcolor: 'background.paper',
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[1],
  p: 1,
  m: 0.5,
  minWidth: 72,
  minHeight: 64,
  textAlign: 'center',
})

export const ScaleStep: React.FC<ScaleStepProps> = ({ note, role }) => (
  <Box sx={stepSx}>
    <Typography variant="h6">
      {note.replace('#', '♯')}
    </Typography>
    <Typography variant="caption" color="text.secondary">
      {role}
    </Typography>
  </Box>
);
