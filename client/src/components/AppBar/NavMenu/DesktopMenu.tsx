import { Box, Button } from "@mui/material";
import { pages } from "./navPages";

type Props = {
  onClose: () => void;
};

export const DesktopMenu = ({ onClose }: Props) => {
  return (
    <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
      {pages.map((page) => (
        <Button
          key={page}
          onClick={onClose}
          sx={{ my: 2, color: "white", display: "block" }}
        >
          {page}
        </Button>
      ))}
    </Box>
  );
}
