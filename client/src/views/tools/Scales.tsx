import { Box, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';
import { RootNoteMenu } from '../../components/RootNoteMenu';

const boxSx: SxProps<Theme> = {
  p: 2,
  m: 2,
  display: 'flex',
  flexDirection: 'column',
  bgcolor: 'background.paper',
  border: '2px solid',
  borderColor: 'divider',
  borderRadius: '8px',
}

export const Scales = () => {
  return (
    <Box sx={boxSx}>
      <Typography variant="h5" gutterBottom>
        Scale Explorer
      </Typography>
      {/* Your desktop-only root-note selector */}
      <RootNoteMenu />
      {/* Future: ModePicker, Generate button, ScaleDisplay, etc. */}
    </Box>
  );
}
