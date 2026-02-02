import { Responsive } from "react-grid-layout";
import { usePageBuilder } from "../../builder/context/PageBuilderContext";
import { sectionRegistry } from "../../builder/registry/sectionRegistry";
import SectionWrapper from "./SectionWrapper";

import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

const ResponsiveGridLayout = Responsive;

const PAGE_WIDTH = 1200; // ✅ Real homepage width

export default function GridCanvas() {
  const { pageConfig, updateSection, mode } = usePageBuilder();

  const layouts = {
    lg: pageConfig.sections.map((s) => ({
      i: s.id,
      x: s.layout.x,
      y: s.layout.y,
      w: s.layout.w,
      h: s.layout.h,
      minW: s.layout.minW ?? 1,
      minH: s.layout.minH ?? 1,
    })),
  };

  return (
    /* ================= CANVAS (editor background) ================= */
    <div
      style={{
        flex: 1,
        background: "#f3f4f6",
        overflow: "hidden",          // 🔴 stops going behind panels
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        position: "relative",
      }}
    >
      {/* ================= PAGE VIEWPORT (actual site) ================= */}
      <div
        id="page-viewport"
        style={{
          width: PAGE_WIDTH,
          minHeight: "100%",
          background: "#ffffff",
          boxShadow: "0 0 0 1px #e5e7eb",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <ResponsiveGridLayout
          className="layout"
          layouts={layouts}
          breakpoints={{ lg: PAGE_WIDTH }}
          cols={{ lg: 12 }}
          rowHeight={30}
          width={PAGE_WIDTH}            // 🔥 MOST IMPORTANT LINE
          margin={[16, 16]}
          containerPadding={[16, 16]}
          isDraggable={mode === "edit"}
          isResizable={mode === "edit"}
          resizeHandles={["se", "e", "s", "sw"]}
          preventCollision={false}
          compactType={null}
          style={{
            minHeight: "100%",
            backgroundImage:
              "linear-gradient(to right, #e5e7eb 1px, transparent 1px)",
            backgroundSize: "calc(100% / 12) 100%",
          }}
          onLayoutChange={(layout) => {
            layout.forEach((l) => {
              updateSection(l.i, {
                layout: {
                  x: l.x,
                  y: l.y,
                  w: l.w,
                  h: l.h,
                  minW: l.minW,
                  minH: l.minH,
                },
              });
            });
          }}
        >
          {pageConfig.sections.map((section) => {
            const Renderer = sectionRegistry[section.type]?.renderer;
            if (!Renderer) return null;

            return (
              <div key={section.id} style={{ overflow: "hidden" }}>
                <SectionWrapper id={section.id}>
                  <Renderer section={section} isPreview={mode === "preview"} />
                </SectionWrapper>
              </div>
            );
          })}
        </ResponsiveGridLayout>
      </div>
    </div>
  );
}
