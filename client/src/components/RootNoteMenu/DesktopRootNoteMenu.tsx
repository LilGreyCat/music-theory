import { Box, Typography, Stack } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';
import { NOTES, COLORS } from './constants';
import { useQueryParam } from '../../hooks/useQueryParam';
import { DesktopNoteButton } from './NoteButton/DesktopNoteButton';

const TOOL_NAME = 'Scales';

const containerSx: SxProps<Theme> = {
  m: .8,
  p: 2.5,
  ml: 'auto',
  mr: 'auto',
  display: { xs: 'none', md: 'flex' },
  maxWidth: '850px',
  flexDirection: 'column',
  alignItems: 'center',
  overflow: 'hidden',
  borderBottom: '1px solid',
  borderColor: 'divider',
};

export const DesktopRootNoteMenu: React.FC = () => {
  // Use a separate query param per tool to preserve state when toggling other tools
  const [root, setRoot] = useQueryParam(`root_${TOOL_NAME}`);

  return (
    <Box sx={containerSx}>
      <Typography
        variant="subtitle1"
        component="label"
        sx={{ fontWeight: 'bold', mb: 1.5 }}
      >
        Pick a <strong>root note</strong>
      </Typography>

      <Stack
        direction="row"
        flexWrap="wrap"
        spacing={2}
        sx={{ mt: 1 }}
      >
        {NOTES.map((note, idx) => {
          return (
            <DesktopNoteButton
              key={note}
              note={note}
              isActive={note === root}
              onSelect={setRoot}
              color={COLORS[idx]}
            />
          );
        })}
      </Stack>
    </Box>
  );
};
