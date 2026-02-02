import { type StyleConfig } from "../../types/section";

interface Props {
  style: StyleConfig;
  onChange: (style: StyleConfig) => void;
}

export default function StyleEditor({ style, onChange }: Props) {
  return (
    <>
      <h4>Style</h4>

      <label>Background</label>
      <input
        type="color"
        value={style.backgroundColor}
        onChange={(e) =>
          onChange({ ...style, backgroundColor: e.target.value })
        }
      />

      <label>Text Color</label>
      <input
        type="color"
        value={style.textColor}
        onChange={(e) =>
          onChange({ ...style, textColor: e.target.value })
        }
      />

      <label>Padding</label>
      <input
        value={style.padding}
        onChange={(e) =>
          onChange({ ...style, padding: e.target.value })
        }
      />

      <label>Text Align</label>
      <select
        value={style.textAlign}
        onChange={(e) =>
          onChange({ ...style, textAlign: e.target.value as any })
        }
      >
        <option value="left">Left</option>
        <option value="center">Center</option>
        <option value="right">Right</option>
      </select>
    </>
  );
}
