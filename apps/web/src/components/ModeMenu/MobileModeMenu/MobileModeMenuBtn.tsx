import { Button, alpha } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';
import { MODES } from '../../../global/constants';

interface MobileModeMenuBtnProps {
    mode: string
    color: string
    onSetOpen: (open: boolean) => void
}

const buttonSx = (color: string): SxProps<Theme> => ({
    color: color || 'inherit',
    borderColor: color || 'inherit',
    fontWeight: 700,
    fontSize: 22,
    fontFamily: 'monospace',
    m: 'auto',
    width: '80%',
    minWidth: '220px',
    height: '60px',
    backgroundColor: alpha(color, 0.1),
    transition: 'background-color 0.3s ease, transform 0.2s ease',
    '&:hover, &:active': {
        backgroundColor: alpha(color, 0.2),
        transform: 'scale(1.05)',
    },
})

export const MobileModeMenuBtn = ({
    mode,
    color,
    onSetOpen
}: MobileModeMenuBtnProps) => {
    const handleClickOpen = () => onSetOpen(true);
    const modeInfo = MODES.find(m => m.name === mode);
    const displayLabel = modeInfo
        ? `${modeInfo.short}. ${modeInfo.name}`
        : 'Mode';

    return (
        <Button
            variant="outlined"
            onClick={handleClickOpen}
            sx={buttonSx(color)}
        >
            { displayLabel }
        </Button>
    );
};