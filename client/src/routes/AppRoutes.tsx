import { ResponsiveAppBar } from "../components/AppBar";
// import { ScalesView } from "../views/ScalesView";
// import { ChordsView } from "../views/ChordsView";
// import { IntervalsView } from "../views/IntervalsView";
import { useVisibleTools } from "../hooks/useVisibleTools";
import { Scales } from "../views/tools/Scales";
export const WorkspaceLayout = () => {
  const { visibleTools, toggleTool } = useVisibleTools();


  return (
    <>
      <ResponsiveAppBar
        visibleTools={visibleTools}
        onToggleTool={toggleTool}
      />
      <main>
        {visibleTools.includes("Scales") && <Scales />}
        {/*{visible.includes("chords") && <ChordsView />}
        {visible.includes("intervals") && <IntervalsView />} */}
      </main>
    </>
  );
};
