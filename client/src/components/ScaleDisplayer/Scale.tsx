import { Box, Typography } from "@mui/material";
import { DesktopScaleStep } from "./DesktopScaleStep";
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

export const Scale = ({root, mode, scale}: ScaleProps) => (
    <>
      <Typography sx={{ mt: 2 }}>
        {mode} scale from {root.replace('#', '♯')}:
      </Typography>
      <Box sx={boxSx}>
        {scale.notes.map((note, idx) => (
          <DesktopScaleStep key={idx} note={note.name} role={note.role} />
        ))}
      </Box>
    </>
);
