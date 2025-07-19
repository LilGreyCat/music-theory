import { ResponsiveAppBar } from "../components/AppBar";
// import { ScalesView } from "../views/ScalesView";
// import { ChordsView } from "../views/ChordsView";
// import { IntervalsView } from "../views/IntervalsView";
import { useVisibleTools } from "../hooks/useVisibleTools";

export const WorkspaceLayout = () => {
  const { visibleTools, toggleTool } = useVisibleTools();


  return (
    <>
      <ResponsiveAppBar
        visibleTools={visibleTools}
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
