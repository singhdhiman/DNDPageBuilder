import { blocks } from "../../builder/templates";
import { usePageBuilder } from "../../builder/context/PageBuilderContext";

export default function BlocksPanel() {
  const { insertBlock } = usePageBuilder();

  return (
    <div style={{ marginTop: 24 }}>
      <h4>Blocks</h4>

      {Object.entries(blocks).map(([key, block]) => (
        <div
          key={key}
          onClick={() => insertBlock(block.sections)}
          style={{
            padding: 10,
            border: "1px dashed #ccc",
            borderRadius: 6,
            marginBottom: 8,
            cursor: "pointer",
          }}
        >
          ➕ {block.label}
        </div>
      ))}
    </div>
  );
}
