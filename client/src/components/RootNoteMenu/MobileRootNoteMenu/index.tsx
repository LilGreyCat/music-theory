import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material'
import { MobileRootMenuBtn } from './MobileRootMenuBtn'
import { MobileRootNoteDialog } from './MobileRootNoteDialog'
import { useState } from 'react'
import { useQueryParam } from '../../../hooks/useQueryParam'
import { useNoteColor } from '../../../hooks/useNoteColor'

interface MobileRootNoteMenuProps {
  toolName: string
};


const containerSx: SxProps<Theme> = {
  display: { xs: 'flex', md: 'none' },
  flexDirection: 'column',
  alignItems: 'center',
}

/**
 * MobileRootNoteMenu
 * - Syncs root state with URL query param
 * - Renders a button that opens a dialog picker
 */
export const MobileRootNoteMenu = ({
  toolName
}: MobileRootNoteMenuProps) => {
  const [open, setOpen] = useState(false);
  const [root, setRoot] = useQueryParam(`root_${toolName}`);
  const noteColor = useNoteColor(root)

  return (
    <Box sx={containerSx}>
      <MobileRootMenuBtn
        onSetOpen={setOpen}
        color={noteColor}
        root={root}
      />
      <MobileRootNoteDialog
        open={open}
        setOpen={setOpen}
        root={root}
        color={noteColor}
        setRoot={setRoot}
      />
    </Box>
  );
};
