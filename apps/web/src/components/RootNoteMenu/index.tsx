import { DesktopRootNoteMenu } from './DesktopRootNoteMenu';
import { MobileRootNoteMenu } from './MobileRootNoteMenu';
import type { SxProps, Theme } from '@mui/material';
import { Typography } from '@mui/material';
import { Box } from '@mui/material';

const TOOL_NAME = 'Scales';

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

export const RootNoteMenu = () => {
    return (
        <Box sx={containerSx}>
          <Typography
            variant="subtitle1"
            component="label"
            sx={typoSx}
          >
            Pick a <strong>Root Note:</strong>
          </Typography>

          <DesktopRootNoteMenu toolName={TOOL_NAME} />
          <MobileRootNoteMenu  toolName={TOOL_NAME}/>
        </Box>
    );
};