// src/components/RootNoteMenu.tsx
import React from 'react';
import { Box, Typography, Stack, Button } from '@mui/material';
import { NOTES, COLORS } from './constants';

interface DesktopRootNoteMenuProps {
  root: string;
  onChange: (newRoot: string) => void;
}

export const DesktopRootNoteMenu: React.FC<DesktopRootNoteMenuProps> = ({ root, onChange }) => {
  return (
    <Box
      sx={{
        m: 2,
        p: 2.5,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        bgcolor: 'background.paper',
        border: "2px solid",
        borderColor: 'divider',
        borderRadius: "8px",
        overflow: 'hidden',
        boxShadow: 1,
      }}
    >
      <Typography variant="subtitle1" component="label" sx={{ fontWeight: 'bold', mb: 1.5 }}>
        Pick a <strong>root note</strong>
      </Typography>

      <Stack
        direction="row"
        flexWrap="wrap"
        spacing={2}
        sx={{ mt: 1 }}
      >
        {NOTES.map((note, idx) => {
          const isActive = note === root;
          const noteColor = COLORS[idx];

          return (
            <Button
              key={note}
              size="small"
              variant={isActive ? 'contained' : 'outlined'}
              onClick={() => onChange(note)}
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
                borderColor: 'divider',
                color: noteColor,

                // background for the active note
                bgcolor: isActive ? 'action.hover' : 'background.default',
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
