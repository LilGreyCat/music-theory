import { Box, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { MODES } from '../../../global/constants';
import { DesktopModeButton } from './DesktopModeButton';
import { useQueryParam } from '../../../hooks/useQueryParam';
import { useModeColor } from '../../../hooks/useModeColor';

interface DesktopModeMenuProps {
    toolName: string;
};

const typoSx = {
    mt: 5,
    minWidth: '175px',
    textAlign: 'center',
    color: 'text.primary',
    border: '2px solid',
    borderColor: 'divider',
    borderRadius: '4px',
    width: 'fit-content',
    p: 1,
    ml: 'auto', mr: 'auto',
    fontSize: 24,
    fontFamiliy: 'monospace',
    fontWeight: 700,
}

export const DesktopModeMenu = ({
    toolName
}: DesktopModeMenuProps) => {
    const [mode, setMode] = useQueryParam(`mode_${toolName}`);
    const [hoveredMode, setHoveredMode] = useState<string | null>(null);

    const displayMode = hoveredMode
        ? hoveredMode.toUpperCase()
        : mode
            ? mode.toUpperCase()
            : "MODE";

    return (
        <Box sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column' }}>
            <Stack
                direction="row"
                flexWrap="wrap"
                spacing={3}
                sx={{ mt: 1, minWidth: '776px', display: 'flex', justifyContent: 'center' }}
            >
                {
                  MODES.map((fullMode) => 
                    CreateDesktopModeBtn(
                        mode,
                        fullMode.short,
                        fullMode.name,
                        setHoveredMode,
                        setMode
                    )
                )}
            </Stack>

            <Typography sx={typoSx}>
                { displayMode }
            </Typography>
        </Box>
    );
};

const CreateDesktopModeBtn = (
    mode: string,
    shortLabel: string,
    fullMode: string,
    setHoveredMode: React.Dispatch<React.SetStateAction<string | null>>,
    setMode: (mode: string) => void
) => {
    const color = useModeColor(fullMode);
    
    return (
        <DesktopModeButton
          key={fullMode}
          mode={fullMode}
          label={shortLabel}
          isActive={fullMode === mode}
          onSelect={setMode}
          color={color}
          onMouseEnter={() => setHoveredMode(fullMode)}
          onMouseLeave={() => setHoveredMode(null)}
        />
    );
};
