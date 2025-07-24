import { DesktopModeMenu } from "./DesktopModeMenu";
import { MobileModeMenu } from "./MobileModeMenu";
import type { SxProps, Theme } from "@mui/material";
import { Box, Typography } from "@mui/material";

const TOOL_NAME = "Scales";

const containerSx: SxProps<Theme> = {
  m: .8,
  p: 2.5,
  ml: 'auto',
  mr: 'auto',
  maxWidth: '850px',
  display: 'flex',
  flexDirection: 'column',
  width: { xs: '94%', md: 'auto' },
  overflow: 'hidden',
  borderBottom: '1px solid',
  borderColor: 'divider',
};

const typoSx: SxProps<Theme> = {
  mb: 2,
  color: 'text.secondary',
  borderBottom: '1px solid',
  borderColor: 'divider',
  width: 'fit-content',
  pl: 1, pr: 1
};

export const ModeMenu = () => {
    return (
        <Box sx={containerSx}>
            <Typography
                variant="subtitle1"
                component="label"
                sx={typoSx}
            >
                Pick a <strong>Mode:</strong>
            </Typography>
            <DesktopModeMenu toolName={TOOL_NAME} />
            <MobileModeMenu toolName={TOOL_NAME} />
        </Box>
    );
};
