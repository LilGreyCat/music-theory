import * as React from 'react';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import OutlinedInput from '@mui/material/OutlinedInput';
import { NOTES, COLORS } from './constants';
import { useQueryParam } from '../../hooks/useQueryParam';

const TOOL_NAME = 'Scales';

export const MobileRootNoteMenu: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  const [color, setColor] = React.useState<string | string>('');
  const [root, setRoot] = useQueryParam(`root_${TOOL_NAME}`);

  const handleChange = (event: SelectChangeEvent<typeof root>) => {
    setRoot(event.target.value || '');
    setColor(event.target.value ? COLORS[NOTES.indexOf(event.target.value)] : '');
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = (event: React.SyntheticEvent<unknown>, reason?: string) => {
    if (reason !== 'backdropClick') {
      setOpen(false);
    }
  };

  return (
    <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', justifyContent: 'center'}}>
      <Button variant='outlined' onClick={handleClickOpen} sx={{color: color ? color : 'inherit', fontWeight: 'bold', fontSize: '1.5rem', borderColor:  color ? color : 'inherit' }}>
        {root ? root : "Pick a Root Note"}
      </Button>
      <Dialog disableEscapeKeyDown open={open} onClose={handleClose}>
        <DialogTitle>Pick a Root Note</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ display: 'flex', flexWrap: 'wrap' }}>
            <FormControl sx={{ m: 1, minWidth: 120 }}>
              <InputLabel id="root-note-label">Root</InputLabel>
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
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleClose}>Ok</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}