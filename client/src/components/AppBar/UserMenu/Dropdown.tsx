import { Menu, MenuItem } from "@mui/material";
import { settings } from "./settings";

interface Props {
  anchorEl: HTMLElement | null;
  isOpen: boolean;
  onClose: () => void;
};

export const UserMenuDropdown: React.FC<Props> = (
  { anchorEl, isOpen, onClose }
) => {
  return (
    <Menu
      anchorEl={anchorEl}
      open={isOpen}
      onClose={onClose}
      sx={{ mt: "45px" }}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      transformOrigin={{ vertical: "top", horizontal: "right" }}
    >
      {settings.map((item) => (
        <MenuItem key={item} onClick={onClose}>
          {item}
        </MenuItem>
      ))}
    </Menu>
  );
}
