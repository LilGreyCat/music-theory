import { Box, Typography, CircularProgress } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';
import { RootNoteMenu } from '../../components/RootNoteMenu';
import { ModeMenu } from '../../components/ModeMenu';
import { ScaleStep } from '../../components/ScaleStep';
import { useScale } from '../../hooks/useScale';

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
  const { scale, loading, error, root, mode } = useScale('Scales');

  return (
    <Box sx={boxSx}>
      <Typography variant="h5" gutterBottom sx={typoSx}>
        Scale Explorer
      </Typography>
      {/* Your desktop-only root-note selector */}
      <RootNoteMenu />
      <ModeMenu />

      {loading && <CircularProgress />}

      {error && (
        <Typography variant="body1" color="error">
          Error Loading scale: {error}
        </Typography>
      )}

      {scale && (
        <>
          <Typography sx={{ mt: 2 }}>
            {mode} scale from {root}:
          </Typography>
          <Box>
            {scale.notes.map((note, idx) => (
              <ScaleStep key={idx} note={note.name} role={note.role} />
            ))}
          </Box>
        </>
      )}

    </Box>
  );
}
