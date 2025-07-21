import React from 'react';
import { Box, Typography, Stack, Button } from '@mui/material';
import { NOTES, COLORS } from './constants';
import { useQueryParam } from '../../hooks/useQueryParam';

const TOOL_NAME = 'Scales';

export const DesktopRootNoteMenu: React.FC = () => {
  // Use a separate query param per tool to preserve state when toggling other tools
  const [root, setRoot] = useQueryParam(`root_${TOOL_NAME}`);

  return (
    <Box
      sx={{
        m: 1,
        p: 2.5,
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Typography variant="subtitle1" component="label" sx={{ fontWeight: 'bold', mb: 1.5 }}>
        Pick a <strong>root note</strong>
      </Typography>

      <Stack direction="row" flexWrap="wrap" spacing={2} sx={{ mt: 1 }}>
        {NOTES.map((note, idx) => {
          const isActive = note === root;
          const noteColor = COLORS[idx];

          return (
            <Button
              key={note}
              size="small"
              variant={isActive ? 'contained' : 'outlined'}
              onClick={() => setRoot(note)}
              sx={{
                minWidth: 50,
                aspectRatio: 1,
                px: 1,
                fontFamily: 'monospace',
                fontWeight: 700,
                fontSize: 24,

                // border
                borderWidth: isActive ? 2 : 1,
                borderStyle: 'solid',
                borderColor: 'inherit',

                // note color
                color: noteColor,

                // background & transform for active
                bgcolor: isActive ? 'action.hover' : 'background.paper',
                transform: isActive ? 'scale(1.2)' : 'scale(1)',

                // hover state
                '&:hover': {
                  bgcolor: isActive ? 'background.paper' : 'action.hover',
                  transform: 'scale(1.2)',
                },
              }}
            >
              {note.replace('#', '♯')}
            </Button>
          );
        })}
      </Stack>
    </Box>
  );
};
