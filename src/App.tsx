import { PageBuilderProvider } from "./builder/context/PageBuilderContext";
import TopBar from "./app/layout/TopBar";
import LeftPanel from "./app/layout/LeftPanel";
import RightPanel from "./app/layout/RightPanel";
import GridCanvas from "./app/layout/GridCanvas";
import { SiteBuilderProvider } from "./builder/context/SiteBuilderContext";

export default function App() {
  return (
    <SiteBuilderProvider>
      <PageBuilderProvider>
        {/* FULL APP SHELL */}
        <div
          style={{
            height: "100vh",
            width: "100vw",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* TOP BAR */}
          <div style={{ flexShrink: 0 }}>
            <TopBar />
          </div>

          {/* MAIN BODY */}
          <div
            style={{
              flex: 1,
              display: "flex",
              minHeight: 0,   // 🔥 VERY IMPORTANT
            }}
          >
            {/* LEFT PANEL */}
            <div
              style={{
                width: 260,
                borderRight: "1px solid #e5e7eb",
                overflow: "auto",
              }}
            >
              <LeftPanel />
            </div>

            {/* CENTER CANVAS (THIS WAS BROKEN) */}
            <div
              style={{
                flex: 1,
                minWidth: 0,    // 🔥 MOST IMPORTANT LINE
                minHeight: 0,
                overflow: "auto",
                background: "#fafafa",
              }}
            >
              <GridCanvas />
            </div>

            {/* RIGHT PANEL */}
            <div
              style={{
                width: 320,
                borderLeft: "1px solid #e5e7eb",
                overflow: "auto",
              }}
            >
              <RightPanel />
            </div>
          </div>
        </div>
      </PageBuilderProvider>
    </SiteBuilderProvider>
  );
}
