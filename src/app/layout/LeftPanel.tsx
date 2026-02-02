import { sectionRegistry } from "../../builder/registry/sectionRegistry";
import { usePageBuilder } from "../../builder/context/PageBuilderContext";
import BlocksPanel from "./BlocksPanel";
import { homepageTemplate } from "../../builder/templates/homepage.template";


export default function LeftPanel() {
  const { addSection , loadTemplate} = usePageBuilder();

  return (
    <div style={{ borderRight: "1px solid #ddd", padding: 12 }}>
      <h3>Sections</h3>

      {Object.entries(sectionRegistry).map(([type, config]) => (
        <div
          key={type}
          onClick={() => addSection(type, config.defaultConfig)}
          style={{
            padding: "10px 12px",
            marginBottom: 8,
            border: "1px solid #ddd",
            borderRadius: 6,
            cursor: "pointer",
            background: "#fff",
          }}
        >
          ➕ {config.label}
        </div>
      ))}
     {/* <BlocksPanel /> */}

     <hr />
<h4>Templates</h4>

<div
  onClick={() => loadTemplate(homepageTemplate.sections)}
  style={{ padding: 10, border: "1px solid #ddd", cursor: "pointer" }}
>
  🧩 Homepage Template
</div>

    </div>
  );
}
