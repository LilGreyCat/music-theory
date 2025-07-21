import { Box, Button } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import { pages } from "./navPages";

interface Props {
  visibleTools: string[];
  onToggleTool: (tool: string) => void;
};

const boxSx: SxProps<Theme> = {
  flexGrow: 1,
  display: { xs: "none", md: "flex" },
  gap: 1,
  pl: 1,
};

export const DesktopMenu: React.FC<Props> = (
  { visibleTools = [], onToggleTool }
) => {
   return (
    <Box sx={boxSx}>
      {pages.map((page) => (
        <Button
          key={page}
          onClick={() => onToggleTool(page)}
          variant={visibleTools.includes(page) ? "contained" : "outlined"}
          color="secondary"
          sx={{ my: 2 }}
        >
          {page.charAt(0).toUpperCase() + page.slice(1)}
        </Button>
      ))}
    </Box>
  );
};
