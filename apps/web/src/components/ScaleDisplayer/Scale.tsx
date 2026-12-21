import { useMemo } from "react";
import { Box, Typography } from "@mui/material";
import { ScaleStep } from "./ScaleStep";
import { ScalePlayerControls } from "./ScalePlayerControls";
import { useInstrument } from "../../hooks/useInstrument";
import { useNotePlayer } from "../../hooks/useNotePlayer";
import type { SxProps, Theme } from "@mui/material";
import type { ScaleResult } from "../../hooks/useScale";

interface ScaleProps {
    root: string;
    mode: string;
    scale: ScaleResult;
};

const boxSx = {
  mt: 2,
  display: 'flex',
  flexDirection: { xs: 'column', md: 'row'},
  alignItems: 'center',
  justifyContent: 'center',
};

const containerSx: SxProps<Theme> = {
  m: .8,
  p: 2.5,
  ml: 'auto',
  mr: 'auto',
  maxWidth: '850px',
  display: 'flex',
  flexDirection: 'column',
  width: { xs: '94%', md: 'auto' },
  overflow: 'hidden',
};

const typoSx: SxProps<Theme> = {
  mb: 2,
  color: 'text.secondary',
  borderBottom: '1px solid',
  borderColor: 'divider',
  width: 'fit-content',
  pl: 1, pr: 1
};

export const Scale = ({root, mode, scale}: ScaleProps) => {
  const { instrument, setInstrument } = useInstrument();
  const names = useMemo(() => scale.notes.map(n => n.name), [scale.notes]);
  const player = useNotePlayer(names, instrument);

  return (
    <Box sx={containerSx} >
      <Typography sx={typoSx}>
        <strong>{mode} </strong>
        scale from
        <strong> {root.replace('#', '♯')} :</strong>
      </Typography>
      <ScalePlayerControls
        status={player.status}
        instrument={instrument}
        error={player.error}
        onInstrumentChange={setInstrument}
        onPlayScale={player.playScale}
        onStop={player.stop}
        onDismissError={player.dismissError}
      />
      <Box sx={boxSx}>
        {scale.notes.map((note, idx) => (
          <ScaleStep
            key={idx}
            note={note.name}
            role={note.role}
            active={player.activeIndex === idx}
            onPlay={() => player.playNote(idx)}
          />
        ))}
      </Box>
    </Box>
  );
};
