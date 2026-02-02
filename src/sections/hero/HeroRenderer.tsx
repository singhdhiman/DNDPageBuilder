import { type SectionConfig } from "../../types/section";
import { usePageBuilder } from "../../builder/context/PageBuilderContext";

export default function HeroRenderer({
  section,
  isPreview,
}: {
  section: SectionConfig;
  isPreview: boolean;
}) {
  const { updateSection, viewport } = usePageBuilder();
  const { id, props, style } = section;

  const finalStyle = {
    ...style.base,
    ...style[viewport],
  };

  const updateProp = (k: string, v: string) =>
    updateSection(id, { props: { ...props, [k]: v } });

  return (
    <div
      style={{
        minHeight: "100%", height: "100%",
        background: finalStyle.backgroundColor,
        color: finalStyle.textColor,
        padding: finalStyle.padding,
        textAlign: finalStyle.textAlign,
        pointerEvents: isPreview ? "none" : "auto",
      }}
    >
      <h1
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => updateProp("title", e.currentTarget.innerText)}
      >
        {props.title}
      </h1>

      <p
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => updateProp("subtitle", e.currentTarget.innerText)}
      >
        {props.subtitle}
      </p>

      <button>{props.buttonText}</button>
    </div>
  );
}
