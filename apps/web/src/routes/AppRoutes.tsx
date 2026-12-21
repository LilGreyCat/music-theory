import { ResponsiveAppBar } from "../components/AppBar";
// import { ChordsView } from "../views/ChordsView";
// import { IntervalsView } from "../views/IntervalsView";
import { useVisibleTools } from "../hooks/useVisibleTools";
import { ScalesView } from "../views/tools/ScalesView";
export const WorkspaceLayout = () => {
  const { visibleTools, toggleTool } = useVisibleTools();


  return (
    <>
      <ResponsiveAppBar
        visibleTools={visibleTools}
        onToggleTool={toggleTool}
      />
        <main>
          {visibleTools.includes("Scales") && <ScalesView />}
          {/*{visible.includes("chords") && <ChordsView />}
          {visible.includes("intervals") && <IntervalsView />} */}
        </main>
    </>
  );
};
