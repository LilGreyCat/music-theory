import { Box, Stack } from '@mui/material';
import { CHROMATIC_SCALE } from '../../../global/constants';
import { useNoteColor } from '../../../hooks/useNoteColor';
import { useQueryParam } from '../../../hooks/useQueryParam';
import { DesktopNoteButton } from './DesktopNoteButton';

interface DesktopRootNoteMenuProps {
  toolName: string;
};

export const DesktopRootNoteMenu = ({
  toolName
}: DesktopRootNoteMenuProps) => {
  const [root, setRoot] = useQueryParam(`root_${toolName}`);

  return (
    <Box sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column' }}>
      <Stack
        direction="row"
        flexWrap="wrap"
        spacing={2}
        sx={{ mt: 1 }}
      >
        {
          CHROMATIC_SCALE.map((note) =>
            CreateNoteButton(note, root, setRoot))
        }
      </Stack>
    </Box>
  );
};

const CreateNoteButton = (
  note: string,
  root: string,
  setRoot: (value: string) => void
) => {
  const noteColor = useNoteColor(note);
  return (
    <DesktopNoteButton
      key={note}
      note={note}
      isActive={note === root}
      onSelect={setRoot}
      color={noteColor}
    />
  );
};
