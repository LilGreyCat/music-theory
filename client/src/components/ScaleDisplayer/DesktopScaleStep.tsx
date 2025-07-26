import { Box, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'
import type { SxProps, Theme } from '@mui/material'
import { useNoteColor } from '../../hooks/useNoteColor'

interface ScaleStepProps {
  note: string
  role: string
}

const stepSx = (color: string): SxProps<Theme> => ({
  display: { xs: 'none', md: 'flex'},
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  bgcolor: 'background.paper',
  border: `1px solid`,
  borderColor: alpha(color, 0.5),
  borderRadius: '8px',
  p: 1,
  m: 0.5,
  minWidth: 100,
  minHeight: 60,
  textAlign: 'center',
  color: color
});

export const DesktopScaleStep: React.FC<ScaleStepProps> = ({ note, role }) => {
  const color = useNoteColor(note);
  
  return (
    <Box sx={stepSx(color)}>
    <Typography variant="h6">
      {note.replaceAll('#', '♯').replaceAll('b', '♭')}
    </Typography>
    <Typography variant="caption" color="text.secondary">
      {role}
    </Typography>
  </Box>
  );
};
