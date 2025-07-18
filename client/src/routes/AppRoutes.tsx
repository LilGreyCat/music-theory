import { ResponsiveAppBar } from "../components/AppBar";
// import { ScalesView } from "../views/ScalesView";
// import { ChordsView } from "../views/ChordsView";
// import { IntervalsView } from "../views/IntervalsView";
import { useSearchParams } from "react-router-dom";

export const WorkspaceLayout = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const visible = searchParams.getAll("tool");

  const toggleTool = (tool: string) => {
    const updated = visible.includes(tool)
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
