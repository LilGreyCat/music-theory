import { Box, Typography } from "@mui/material";
import { DesktopScaleStep } from "./DesktopScaleStep";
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
  borderBottom: '1px solid',
  borderColor: 'divider',
};

const typoSx: SxProps<Theme> = {
  mb: 2,
  color: 'text.secondary',
  borderBottom: '1px solid',
  borderColor: 'divider',
  width: 'fit-content',
  pl: 1, pr: 1
};

export const Scale = ({root, mode, scale}: ScaleProps) => (
    <Box sx={containerSx} >
      <Typography sx={typoSx}>
        <strong>{mode}</strong> scale from <strong>{root.replace('#', '♯')} :</strong>
      </Typography>
      <Box sx={boxSx}>
        {scale.notes.map((note, idx) => (
          <DesktopScaleStep key={idx} note={note.name} role={note.role} />
        ))}
      </Box>
    </Box>
);
