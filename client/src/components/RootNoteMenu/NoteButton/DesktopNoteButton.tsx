import React from "react"
import { Button } from "@mui/material"
import type { SxProps, Theme } from "@mui/material"

interface NoteButtonProps {
  note: string
  isActive: boolean
  onSelect: (note: string) => void
  color: string
}

const getNoteButtonSx = (active: boolean, color: string): SxProps<Theme> => ({
  minWidth: 50,
  aspectRatio: 1,
  px: 1,
  fontFamily: 'monospace',
  fontWeight: 700,
  fontSize: 24,
  borderWidth: active ? 2 : 1,
  borderStyle: 'solid',
  borderColor: 'inherit',
  color,
  bgcolor: active ? 'action.hover' : 'background.paper',
  transform: active ? 'scale(1.2)' : 'scale(1)',
  '&:hover': {
    bgcolor: active ? 'background.paper' : 'action.hover',
    transform: 'scale(1.2)',
  },
});

export const DesktopNoteButton: React.FC<NoteButtonProps> = ({ note, isActive, onSelect, color }) => (
  <Button
    size="small"
    variant={isActive ? 'contained' : 'outlined'}
    onClick={() => onSelect(note)}
    sx={getNoteButtonSx(isActive, color)}
  >
    {note.replace('#', '♯')}
  </Button>
);
