import { useSearchParams } from "react-router-dom";
import { useMediaQuery, useTheme } from "@mui/material";

/**
 * Hook to manage visible music tool components
 * - Syncs visibility with URL search params
 * - Adjusts behavior based on screen size
 *    - On mobile: only one tool active at a time
 *    - On desktop: tools can be toggled on/off
 */
export const useVisibleTools = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const visibleTools = searchParams.getAll("tool");

  const toggleTool = (tool: string) => {
    const updated = isMobile
      ? [tool]
      : visibleTools.includes(tool)
        ? visibleTools.filter((t) => t !== tool)
        : [...visibleTools, tool];

    setSearchParams(new URLSearchParams(updated.map((t) => ["tool", t])));
  };

  return { visibleTools, toggleTool };
};
