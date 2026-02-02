import { type SectionConfig } from "../../types/section";
import { usePageBuilder } from "../../builder/context/PageBuilderContext";
import StyleEditor from "../../shared/style-editors/StyleEditor";

interface Props {
  section: SectionConfig;
}

export default function HeroEditor({ section }: Props) {
  const { updateSection } = usePageBuilder();
  const { id, props, style } = section;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <h4>Content</h4>

      <input
        placeholder="Title"
        value={props.title}
        onChange={(e) =>
          updateSection(id, {
            props: { ...props, title: e.target.value },
          })
        }
      />

      <input
        placeholder="Subtitle"
        value={props.subtitle}
        onChange={(e) =>
          updateSection(id, {
            props: { ...props, subtitle: e.target.value },
          })
        }
      />

      <input
        placeholder="Button text"
        value={props.buttonText}
        onChange={(e) =>
          updateSection(id, {
            props: { ...props, buttonText: e.target.value },
          })
        }
      />

      <hr />

      <h4>Style</h4>

      <label>Background</label>
      <input
        type="color"
        value={style.backgroundColor}
        onChange={(e) =>
          updateSection(id, {
            style: { ...style, backgroundColor: e.target.value },
          })
        }
      />

      <label>Text Color</label>
      <input
        type="color"
        value={style.textColor}
        onChange={(e) =>
          updateSection(id, {
            style: { ...style, textColor: e.target.value },
          })
        }
      />

      <label>Padding</label>
      <input
        value={style.padding}
        onChange={(e) =>
          updateSection(id, {
            style: { ...style, padding: e.target.value },
          })
        }
      />

      <StyleEditor
  style={style}
  onChange={(newStyle) =>
    updateSection(id, { style: newStyle })
  }
/>
    </div>
  );
}
