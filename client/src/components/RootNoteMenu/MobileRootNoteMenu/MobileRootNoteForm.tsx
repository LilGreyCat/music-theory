import {
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    OutlinedInput
} from '@mui/material'
import type { SelectChangeEvent } from '@mui/material'
import { CHROMATIC_SCALE } from '../../../global/constants'
import { useNoteColor } from '../../../hooks/useNoteColor'

interface MobileRootNoteFormProps {
    root: string
    setRoot: (root: string) => void
}

export const MobileRootNoteForm: React.FC<MobileRootNoteFormProps> = (
    {root, setRoot}
) => {
    const handleChange = (event: SelectChangeEvent<string>) => {
        const value = event.target.value
        setRoot(value)
      }

    return (
        <FormControl sx={{ m: 1, minWidth: 120 }}>
          <InputLabel id="root-note-label">ROOT</InputLabel>
          <Select
            labelId="root-note-label"
            id="root-note"
            value={root}
            onChange={handleChange}
            input={<OutlinedInput label="Root" />}
            sx={{ color: useNoteColor(root) }}
          >
            {CHROMATIC_SCALE.map((note) => CreateMenuItem(note))}
          </Select>
        </FormControl>
    );
};

const CreateMenuItem = (note: string) => {
    const noteColor = useNoteColor(note);
    return (
        <MenuItem
          key={note}
          value={note}
          sx={{ color: noteColor }}
        >
          {note.replace('#', '♯')}
        </MenuItem>
    )
}