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
    color: string;
    setOpen: (open: boolean) => void;
    setRoot: (root: string) => void;
}

export const MobileRootNoteDialog = ({
    open,
    root,
    color,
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
              color={color}
              setRoot={setRoot}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Ok</Button>
          </DialogActions>
        </Dialog>
    );
};
