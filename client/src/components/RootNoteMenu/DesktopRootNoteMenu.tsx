import React from 'react';
import { Box, Stack } from '@mui/material';
import { NOTES, COLORS } from './constants';
import { useQueryParam } from '../../hooks/useQueryParam';
import { DesktopNoteButton } from './NoteButton/DesktopNoteButton';

interface DesktopRootNoteMenuProps {
  toolName: string;
};

export const DesktopRootNoteMenu: React.FC<DesktopRootNoteMenuProps> = ({toolName}) => {
  // Use a separate query param per tool to preserve state when toggling other tools
  const [root, setRoot] = useQueryParam(`root_${toolName}`);

  return (
    <Box sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column' }}>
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
