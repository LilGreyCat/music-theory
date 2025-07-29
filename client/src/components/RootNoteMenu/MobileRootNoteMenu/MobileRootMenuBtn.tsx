import { Button } from '@mui/material';
import { alpha } from '@mui/material/styles';
import type { SxProps, Theme } from '@mui/material';

interface MobileRootMenuBtnProps {
    root: string;
    color: string;
    onSetOpen: (open: boolean) => void;
}

const buttonSx = (color: string): SxProps<Theme> => ({
  color: color || 'inherit',
  borderColor: color || 'inherit',
  fontWeight: 700,
  fontSize: 28,
  fontFamily: 'monospace',
  m: 'auto',
  maxWidth: '80%',
  width: '100%',
  height: '60px',
  backgroundColor: alpha(color, 0.1),
  transition: 'background-color 0.3s ease, transform 0.2s ease',
  '&:hover, &:active': {
    backgroundColor: alpha(color, 0.2),
    transform: 'scale(1.05)',
  },
});

export const MobileRootMenuBtn: React.FC<MobileRootMenuBtnProps> = (
    { root, color, onSetOpen}) => {
    const handleClickOpen = () => onSetOpen(true);

    return (
        <Button
            variant="outlined"
            onClick={handleClickOpen}
            sx={buttonSx(color)}
        >
                {root || 'Root'}
        </Button>
    );
};
