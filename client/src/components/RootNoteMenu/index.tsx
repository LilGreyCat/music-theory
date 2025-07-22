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
  width: { xs: '94%', md: 'auto' },
  overflow: 'hidden',
  borderBottom: '1px solid',
  borderColor: 'divider',
};

export const RootNoteMenu = () => {
    return (
        <Box sx={containerSx}>
          <Typography
            variant="subtitle1"
            component="label"
            sx={{ fontWeight: 'bold', mb: 1.5 }}
          >
            Pick a <strong>Root Note</strong>
          </Typography>

          <DesktopRootNoteMenu toolName={TOOL_NAME} />
          <MobileRootNoteMenu  toolName={TOOL_NAME}/>
        </Box>
    );
};