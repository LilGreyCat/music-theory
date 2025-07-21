import { Box, IconButton, Menu, MenuItem, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { pages } from "./navPages.ts";

interface Props {
  isOpen: boolean;
  anchorEl: HTMLElement | null;
  onOpen: (e: React.MouseEvent<HTMLElement>) => void;
  onClose: () => void;
  visibleTools: string[];
  onToggleTool: (tool: string) => void;
};

const boxSx: SxProps<Theme> = {
  flexGrow: 1,
  display: { xs: "flex", md: "none" },
};

export const MobileMenu: React.FC<Props> = (
  {
  isOpen,
  anchorEl,
  onOpen,
  onClose,
  visibleTools,
onToggleTool
}) => {

  const handleSelect = (tool: string) => {
    if (!visibleTools.includes(tool)) {
      onToggleTool(tool);
    }
    onClose();
  }

  return (
    <Box sx={boxSx}>
      <IconButton size="large" onClick={onOpen} color="inherit">
        <MenuIcon />
      </IconButton>
      
      <Menu
        anchorEl={anchorEl}
        open={isOpen}
        onClose={onClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
      >
        {pages.map((page) => (
          <MenuItem
            key={page}
            selected={visibleTools.includes(page)}
            onClick={() => handleSelect(page)}
          >
            <Typography textAlign="center">
              {page.charAt(0).toUpperCase() + page.slice(1)}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}
