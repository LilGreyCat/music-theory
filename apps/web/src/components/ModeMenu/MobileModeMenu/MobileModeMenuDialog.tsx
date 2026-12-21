import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
} from '@mui/material';
import { MobileModeMenuForm } from './MobileModeMenuForm';

interface MobileModeMenuDialogProps {
    open: boolean
    mode: string
    color: string
    setOpen: (open: boolean) => void
    setMode: (mode: string) => void
}

export const MobileModeMenuDialog = ({
    open,
    mode,
    color,
    setOpen,
    setMode
}: MobileModeMenuDialogProps) => {
    
    const handleClose = (_: unknown, reason?: string) => {
    if (reason !== 'backdropClick') setOpen(false)
    }

    return (
        <Dialog
          disableEscapeKeyDown
          open={open}
          onClose={handleClose}
        >
          <DialogTitle>Pick a Mode</DialogTitle>
          <DialogContent>
            <MobileModeMenuForm
              mode={mode}
              color={color}
              setMode={setMode}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Ok</Button>
          </DialogActions>
        </Dialog>
    );
};
