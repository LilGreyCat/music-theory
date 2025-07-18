import { Box, Button } from "@mui/material";
import { pages } from "./navPages";

type Props = {
  visibleTools: string[];
  onToggleTool: (tool: string) => void;
};

export const DesktopMenu = ({ visibleTools = [], onToggleTool }: Props) => {
   return (
    <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" }, gap: 1 }}>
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
}
