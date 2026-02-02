import { usePageBuilder } from "../../builder/context/PageBuilderContext";
import { sectionRegistry } from "../../builder/registry/sectionRegistry";
import SectionWrapper from "./SectionWrapper";

const widthMap = {
  desktop: "100%",
  tablet: "768px",
  mobile: "375px",
};

export default function Canvas() {
  const { pageConfig, selectSection, mode, viewport } = usePageBuilder();

  return (
    <div
      onClick={() => selectSection(null)}
      style={{
        padding: 24,
        background: "#f3f4f6",
        overflowY: "auto",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: widthMap[viewport],
          minHeight: "100%",
          transition: "width 0.3s ease",
        }}
      >
        {pageConfig.sections.map((section, index) => {
          const Renderer = sectionRegistry[section.type]?.renderer;
          if (!Renderer) return null;

          return (
            <SectionWrapper key={section.id} id={section.id} index={index}>
              <Renderer section={section} isPreview={mode === "preview"} />
            </SectionWrapper>
          );
        })}
      </div>
    </div>
  );
}
