import { usePageBuilder } from "../../builder/context/PageBuilderContext";
import { sectionRegistry } from "../../builder/registry/sectionRegistry";
import PageSettingsPanel from "./PageSettingsPanel";

export default function RightPanel() {
  const { selectedSectionId, pageConfig } = usePageBuilder();

  if (!selectedSectionId) {
    return (
      <div style={{ borderLeft: "1px solid #ddd", padding: 12 }}>
        <h3>Page Settings</h3>
        <PageSettingsPanel />
      </div>
    );
  }

  const section = pageConfig.sections.find(
    (s) => s.id === selectedSectionId
  );

  if (!section) return null;

  const Editor = sectionRegistry[section.type]?.editor;

  return (
    <div style={{ borderLeft: "1px solid #ddd", padding: 12 }}>
      <h3>{section.type.toUpperCase()} Settings</h3>
      {Editor && <Editor section={section} />}
    </div>
  );
}
