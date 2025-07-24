import { Box, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { MODES_SHORT, MODES, COLORS } from '../constants';
import { DesktopModeButton } from './DesktopModeButton';
import { useQueryParam } from '../../../hooks/useQueryParam';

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
                {MODES.map((fullMode, idx) => {
                    const shortLabel = MODES_SHORT[idx];
                    const color = COLORS[idx];
                    return (
                        <DesktopModeButton
                            key={fullMode}
                            mode={fullMode}                  // writes “Ionian”, “Dorian”, … to URL
                            label={shortLabel}               // what shows on the button
                            isActive={fullMode === mode}
                            onSelect={setMode}
                            color={color}

                            onMouseEnter={() => setHoveredMode(fullMode)}
                            onMouseLeave={() => setHoveredMode(null)}
                        />
                    );
                })}
            </Stack>

            <Typography sx={typoSx}>
                { displayMode }
            </Typography>
        </Box>
    );
};
