import { Box, Typography, ToggleButtonGroup } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';
import { NOTES, COLORS } from './constants';
import { MobileNoteButton } from './NoteButton/MobileNoteButton';
// import { useQueryParam } from '../../hooks/useQueryParam';

// const TOOL_NAME = 'Scales';

const containerSx: SxProps<Theme> = {
  m: .8,
  p: 2.5,
  display: { xs: 'flex', md: 'none' },
  flexDirection: 'column',
  alignItems: 'center',
  overflow: 'hidden',
  borderBottom: '1px solid',
  borderColor: 'divider',
};

export const MobileRootNoteMenu: React.FC = () => {
    // const [root, setRoot] = useQueryParam(`root_${TOOL_NAME}`);

    return (
      <Box sx={containerSx}>
        <Typography
          variant="subtitle1"
          component="label"
          sx={{ fontWeight: 'bold', mb: 1.5 }}
        >
          Pick a <strong>root note</strong>
        </Typography>

        <ToggleButtonGroup>
            {NOTES.map((note, idx) => {
            return (
                <MobileNoteButton
                note={note}
                color={COLORS[idx]}
                />
            );
            })}
        </ToggleButtonGroup>
      </Box>
    );
};