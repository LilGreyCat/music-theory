import { Box } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';
import { MobileModeMenuBtn } from './MobileModeMenuBtn';
import { MobileModeMenuDialog } from './MobileModeMenuDialog';
import { useState } from 'react';
import { useQueryParam } from '../../../hooks/useQueryParam';
import { useModeColor } from '../../../hooks/useModeColor';

export type MobileModeMenuProps = {
    toolName: string;
};

const containerSx: SxProps<Theme> = {
  display: { xs: 'flex', md: 'none' },
  flexDirection: 'column',
  alignItems: 'center',
};

export const MobileModeMenu = ({
  toolName
}: MobileModeMenuProps) => {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useQueryParam(`mode_${toolName}`);
  const modeColor = useModeColor(mode)

  return (
      <Box sx={containerSx}>
        <MobileModeMenuBtn
          onSetOpen={setOpen}
          color={modeColor}
          mode={mode}
        />
        <MobileModeMenuDialog
          open={open}
          setOpen={setOpen}
          mode={mode}
          color={modeColor}
          setMode={setMode}
        />
      </Box>
  )
};
