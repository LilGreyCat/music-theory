import { Box, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';
import { RootNoteMenu } from '../../components/RootNoteMenu';
import { ModeMenu } from '../../components/ModeMenu';

const boxSx: SxProps<Theme> = {
  position: 'relative',
  p: 2,
  pt: 5,
  m: 2,
  display: 'flex',
  flexDirection: 'column',
  bgcolor: 'background.paper',
  border: '2px solid',
  borderColor: 'divider',
  borderRadius: '8px',
}

const typoSx: SxProps<Theme> = {
  position: 'absolute',
  top: 0,
  left: 0,
  pl: '8px',
  pr: '8px',
  pt: '5px',
  pb: '5px',
  margin: 0,
  color: 'text.primary',
  fontSize: '12px',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  borderBottom: '1px solid',
  borderRight: '1px solid',
  borderRadius: '0 0 4px 0',
  borderColor: 'divider',
  backgroundColor: 'divider',
}

export const Scales = () => {
  return (
    <Box sx={boxSx}>
      <Typography variant="h5" gutterBottom sx={typoSx}>
        Scale Explorer
      </Typography>
      {/* Your desktop-only root-note selector */}
      <RootNoteMenu />
      <ModeMenu />
      {/* Future: ModePicker, Generate button, ScaleDisplay, etc. */}
    </Box>
  );
}
