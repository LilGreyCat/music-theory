import { Box, Stack } from '@mui/material';
import { MODES_SHORT, COLORS } from '../constants';
import { DesktopModeButton } from './DesktopModeButton';
import { useQueryParam } from '../../../hooks/useQueryParam';

interface DesktopModeMenuProps {
    toolName: string;
};

export const DesktopModeMenu = ({
    toolName
}: DesktopModeMenuProps) => {
    const [mode, setMode] = useQueryParam(`mode_${toolName}`);

    return (
        <Box sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column' }}>
            <Stack
                direction="row"
                flexWrap="wrap"
                spacing={3}
                sx={{ mt: 1, minWidth: '776px', display: 'flex', justifyContent: 'center' }}
            >
                {MODES_SHORT.map((mod, idx) => {
                    return (
                        <DesktopModeButton
                            key={mod}
                            mode={mod}
                            isActive={mod === mode}
                            onSelect={setMode}
                            color={COLORS[idx]}
                        />
                    );
                })}
            </Stack>
        </Box>
    );
};