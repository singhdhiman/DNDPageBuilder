import { useRef } from "react";
import { usePageBuilder } from "../../builder/context/PageBuilderContext";
import { homepageTemplate, landingTemplate } from "../../builder/templates";
import { useSiteBuilder } from "../../builder/context/SiteBuilderContext";

export default function TopBar() {
  const {
    mode,
    setMode,
    pageConfig,
    importConfig,
    viewport,
    setViewport,
    loadTemplate,
    undo,
    redo,
  } = usePageBuilder();

  const { site, createPage, switchPage } = useSiteBuilder();

  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <div
      style={{
        height: 56,
        borderBottom: "1px solid #ddd",
        padding: "0 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#fff",
      }}
    >
      <strong>Storefront Builder</strong>

      <input
        type="file"
        accept=".json"
        hidden
        ref={fileRef}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          const reader = new FileReader();
          reader.onload = () => {
            try {
              importConfig(JSON.parse(reader.result as string));
            } catch {
              alert("Invalid JSON file");
            }
          };
          reader.readAsText(file);
        }}
      />

      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>

        <select
  value={site.activePageId}
  onChange={(e) => switchPage(e.target.value)}
>
  {Object.keys(site.pages).map((p) => (
    <option key={p} value={p}>{p}</option>
  ))}
</select>

<button onClick={() => createPage("page-" + Date.now())}>
  + Page
</button>

        <button onClick={() => fileRef.current?.click()}>Import</button>

        <button onClick={() => setMode(mode === "edit" ? "preview" : "edit")}>
          {mode === "edit" ? "Preview" : "Back to Editor"}
        </button>

        <button
          onClick={() =>
            navigator.clipboard.writeText(
              JSON.stringify(pageConfig, null, 2)
            )
          }
        >
          Export
        </button>

        <button onClick={() => setViewport("desktop")} style={{ fontWeight: viewport === "desktop" ? "bold" : "normal" }}>🖥</button>
        <button onClick={() => setViewport("tablet")} style={{ fontWeight: viewport === "tablet" ? "bold" : "normal" }}>📟</button>
        <button onClick={() => setViewport("mobile")} style={{ fontWeight: viewport === "mobile" ? "bold" : "normal" }}>📱</button>

        <button onClick={() => loadTemplate(homepageTemplate.sections)}>
          Homepage
        </button>

        <button onClick={() => loadTemplate(landingTemplate.sections)}>
          Landing
        </button>

        <button onClick={undo}>↩</button>
        <button onClick={redo}>↪</button>
      </div>
    </div>
  );
}
