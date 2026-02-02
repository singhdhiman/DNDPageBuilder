import { type SectionConfig } from "../../types/section";
import { usePageBuilder } from "../../builder/context/PageBuilderContext";
import StyleEditor from "../../shared/style-editors/StyleEditor";

export default function ProductGridEditor({ section }: { section: SectionConfig }) {
  const { updateSection } = usePageBuilder();
  const { id, props, style } = section;

  return (
    <>
      <h4>Content</h4>

      <input
        value={props.title}
        onChange={(e) =>
          updateSection(id, { props: { ...props, title: e.target.value } })
        }
      />

      <label>Columns</label>
      <input
        type="number"
        min={2}
        max={6}
        value={props.columns}
        onChange={(e) =>
          updateSection(id, { props: { ...props, columns: +e.target.value } })
        }
      />

      <label>
        <input
          type="checkbox"
          checked={props.showPrice}
          onChange={(e) =>
            updateSection(id, { props: { ...props, showPrice: e.target.checked } })
          }
        />
        Show price
      </label>

      <label>
        <input
          type="checkbox"
          checked={props.showButton}
          onChange={(e) =>
            updateSection(id, { props: { ...props, showButton: e.target.checked } })
          }
        />
        Show button
      </label>

      <StyleEditor
        style={style}
        onChange={(newStyle) => updateSection(id, { style: newStyle })}
      />
    </>
  );
}
