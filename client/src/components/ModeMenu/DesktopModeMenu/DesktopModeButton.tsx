import { Button } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";

interface DesktopModeButtonProps {
    mode: string;
    isActive: boolean;
    label?: string;
    onSelect: (mode: string) => void;
    color: string;
    onMouseEnter?: React.MouseEventHandler<HTMLButtonElement>;
    onMouseLeave?: React.MouseEventHandler<HTMLButtonElement>;
}

const getModeButtonSx = (active: boolean, color: string): SxProps<Theme> => ({
    width: 40,
    aspectRatio: '1/1',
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

export const DesktopModeButton = ({
    mode,
    isActive,
    label = mode,
    onSelect,
    color,
    onMouseEnter,
    onMouseLeave
}: DesktopModeButtonProps) => (
    <Button
        size="small"
        variant={isActive ? 'contained' : 'outlined'}
        onClick={() => onSelect(mode)}
        sx={getModeButtonSx(isActive, color)}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
    >
        {label}
    </Button>
);
