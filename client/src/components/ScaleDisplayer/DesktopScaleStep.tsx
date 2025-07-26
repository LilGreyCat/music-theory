import { Box, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'
import type { SxProps, Theme } from '@mui/material'
import { useNoteColor } from '../../hooks/useNoteColor'

interface ScaleStepProps {
  note: string
  role: string
}

const stepSx = (color: string): SxProps<Theme> => ({
  display: 'flex',
  flexDirection: {md: 'column'},
  alignItems: 'center',
  justifyContent: {md: 'center', xs: 'space-between'},
  bgcolor: 'background.paper',
  border: `1px solid`,
  borderColor: alpha(color, 0.5),
  borderRadius: '8px',
  p: 1,
  m: 0.5,
  minWidth: { md: 100, xs: '80%' },
  minHeight: 60,
  textAlign: 'center',
  color: color
});

const roleSx = {
  width: {xs: '70px'},
  height: {xs: '40px'},
  display: {xs: 'flex'},
  alignItems: {xs: 'center'},
  justifyContent: {xs: 'center'},
  borderLeft: {xs: '1px solid', md: 'none'},
  borderColor: {xs: 'divider'},
};

export const DesktopScaleStep: React.FC<ScaleStepProps> = ({ note, role }) => {
  const color = useNoteColor(note);
  
  return (
    <Box sx={stepSx(color)}>
      <Typography variant="h6" sx={{width: {xs: '100%'}}} >
        {note.replaceAll('#', '♯').replaceAll('b', '♭')}
      </Typography>
      <Typography variant="caption" sx={roleSx} color="text.secondary">
        {role}
      </Typography>
    </Box>
  );
};
