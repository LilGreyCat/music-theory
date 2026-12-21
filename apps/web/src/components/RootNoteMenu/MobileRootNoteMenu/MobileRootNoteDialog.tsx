import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
} from '@mui/material';
import { MobileRootNoteForm } from './MobileRootNoteForm';

interface MobileRootNoteDialogProps {
    open: boolean;
    root: string;
    setOpen: (open: boolean) => void;
    setRoot: (root: string) => void;
}

export const MobileRootNoteDialog = ({
    open,
    root,
    setOpen,
    setRoot
}: MobileRootNoteDialogProps) => {
    
    const handleClose = (_: unknown, reason?: string) => {
    if (reason !== 'backdropClick') setOpen(false)
    }

    return (
        <Dialog
          disableEscapeKeyDown
          open={open}
          onClose={handleClose}
        >
          <DialogTitle>Pick a Root Note</DialogTitle>
          <DialogContent>
            <MobileRootNoteForm
              root={root}
              setRoot={setRoot}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Ok</Button>
          </DialogActions>
        </Dialog>
    );
};
