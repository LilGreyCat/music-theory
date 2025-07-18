import { useSearchParams } from "react-router-dom";
import { useMediaQuery, useTheme } from "@mui/material";
import { ResponsiveAppBar } from "../components/AppBar";
// import { ScalesView } from "../views/ScalesView";
// import { ChordsView } from "../views/ChordsView";
// import { IntervalsView } from "../views/IntervalsView";

export const WorkspaceLayout = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const visible = searchParams.getAll("tool");

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const toggleTool = (tool: string) => {
    const updated = isMobile
      ? [tool] // only one active tool on mobile
      : visible.includes(tool)
        ? visible.filter((t) => t !== tool)
        : [...visible, tool];

    setSearchParams(new URLSearchParams(updated.map((t) => ["tool", t])));
  };

  return (
    <>
      <ResponsiveAppBar
        visibleTools={visible}
        onToggleTool={toggleTool}
      />
      <main>
        {/* {visible.includes("scales") && <ScalesView />}
        {visible.includes("chords") && <ChordsView />}
        {visible.includes("intervals") && <IntervalsView />} */}
      </main>
    </>
  );
};
