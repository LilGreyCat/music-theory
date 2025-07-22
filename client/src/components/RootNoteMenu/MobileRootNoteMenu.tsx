import React, { useMemo } from 'react'
import {
  Box, Button, Dialog, DialogActions,
  DialogContent, DialogTitle, FormControl,
  InputLabel, MenuItem, Select, type SelectChangeEvent
} from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import OutlinedInput from '@mui/material/OutlinedInput'
import { NOTES, COLORS } from './constants'
import { useQueryParam } from '../../hooks/useQueryParam'

interface MobileRootNoteMenuProps {
  toolName: string
};

export const MobileRootNoteMenu: React.FC<MobileRootNoteMenuProps> = ({toolName}) => {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);
  // read/write root from URL; default empty
  const [root, setRoot] = useQueryParam(`root_${toolName}`);

  // derive color from root whenever it changes (including initial URL)
  const color = useMemo(() => {
    const idx = NOTES.indexOf(root)
    return idx >= 0 ? COLORS[idx] : theme.palette.text.secondary
  }, [root, theme.palette.text.secondary])

  const handleChange = (event: SelectChangeEvent<string>) => {
    const value = event.target.value
    setRoot(value)
    // dialog stays open so user can confirm
  }

  const handleClickOpen = () => setOpen(true)
  const handleClose = (_: unknown, reason?: string) => {
    if (reason !== 'backdropClick') setOpen(false)
  }

  return (
    <Box sx={{ display: { xs: 'flex', md: 'none' }, flexDirection: 'column' }}>
      <Button
        variant="outlined"
        onClick={handleClickOpen}
        sx={{
          color: color || 'inherit',
          maxWidth: root ? '50px' : 'auto',
          m: 'auto',
          borderColor: color || 'inherit',
          fontWeight: 'bold',
          fontSize: root ? '1.5rem' : '1rem',
          transition: 'background-color 0.3s ease',
          // apply on active (touch/click) state
          '&:active': {
            backgroundColor: alpha(color, 0.2),
          },
          '&:hover': {
            backgroundColor: alpha(color, 0.2),
          },
        }}
      >
        {root || 'Root'}
      </Button>

      <Dialog disableEscapeKeyDown open={open} onClose={handleClose}>
        <DialogTitle>Pick a Root Note</DialogTitle>
        <DialogContent>
          <FormControl sx={{ m: 1, minWidth: 120 }}>
            <InputLabel id="root-note-label">ROOT</InputLabel>
            <Select
              labelId="root-note-label"
              id="root-note"
              value={root}
              onChange={handleChange}
              input={<OutlinedInput label="Root" />}
              sx={{ color: color }}
            >
              {NOTES.map((note, idx) => (
                <MenuItem
                  key={note}
                  value={note}
                  sx={{ color: COLORS[idx] }}
                >
                  {note.replace('#', '♯')}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Ok</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
