import {
  Alert, Box, CircularProgress, FormControl, IconButton, InputLabel,
  MenuItem, Select,
} from '@mui/material';
import type { SelectChangeEvent, SxProps, Theme } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import StopIcon from '@mui/icons-material/Stop';
import { INSTRUMENTS } from '../../global/constants';
import type { PlayerStatus } from '../../hooks/useNotePlayer';

interface ScalePlayerControlsProps {
  status: PlayerStatus;
  instrument: string;
  error: string | null;
  onInstrumentChange: (id: string) => void;
  onPlayScale: () => void;
  onStop: () => void;
  onDismissError: () => void;
}

const LABEL_ID = 'instrument-select-label';

const rowSx: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  gap: 1.5,
  mb: 1.5,
};

const buttonSx: SxProps<Theme> = { width: 44, height: 44 };

const selectSx: SxProps<Theme> = {
  minWidth: 160,
  flex: { xs: 1, md: 'none' },
};

interface PlayButtonProps {
  status: PlayerStatus;
  onPlayScale: () => void;
  onStop: () => void;
}

const PlayButton = ({ status, onPlayScale, onStop }: PlayButtonProps) => {
  if (status === 'loading') {
    return (
      <IconButton disabled aria-busy="true" aria-label="Loading instrument"
        sx={buttonSx}>
        <CircularProgress size={24} />
      </IconButton>
    );
  }
  if (status === 'playing') {
    return (
      <IconButton aria-label="Stop" onClick={onStop} sx={buttonSx}>
        <StopIcon />
      </IconButton>
    );
  }
  return (
    <IconButton aria-label="Play scale" onClick={onPlayScale} sx={buttonSx}>
      <PlayArrowIcon />
    </IconButton>
  );
};

export const ScalePlayerControls = ({
  status, instrument, error,
  onInstrumentChange, onPlayScale, onStop, onDismissError,
}: ScalePlayerControlsProps) => {
  const handleChange = (e: SelectChangeEvent) =>
    onInstrumentChange(e.target.value);

  return (
    <>
      <Box sx={rowSx}>
        <PlayButton
          status={status} onPlayScale={onPlayScale} onStop={onStop}
        />
        <FormControl size="small" sx={selectSx}>
          <InputLabel id={LABEL_ID}>Instrument</InputLabel>
          <Select
            labelId={LABEL_ID}
            label="Instrument"
            value={instrument}
            onChange={handleChange}
          >
            {INSTRUMENTS.map(({ id, label }) => (
              <MenuItem key={id} value={id}>{label}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      {error && (
        <Alert
          severity="warning"
          role="alert"
          onClose={onDismissError}
          sx={{ mb: 1.5 }}
        >
          {error}
        </Alert>
      )}
    </>
  );
};
