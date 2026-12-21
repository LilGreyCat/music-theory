import {
  Avatar,
  Box,
  IconButton,
  Tooltip,
} from "@mui/material";
import { useState } from "react";
import { UserMenuDropdown } from "./Dropdown";

export const UserMenu = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isOpen = Boolean(anchorEl);

  return (
    <Box sx={{ flexGrow: 0 }}>
      <Tooltip title="Open settings">
        <IconButton aria-label="Open user menu" onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ p: 0 }}>
          <Avatar alt="User" src="/static/images/avatar/2.jpg" />
        </IconButton>
      </Tooltip>
      <UserMenuDropdown
        anchorEl={anchorEl}
        isOpen={isOpen}
        onClose={() => setAnchorEl(null)}
      />
    </Box>
  );
}
