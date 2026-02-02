import { type PageConfig } from "../types/page";
import { storefrontSectionMap } from "./sectionMap";

export default function renderPage(pageConfig: PageConfig) {
  return pageConfig.sections.map((section) => {
    const Renderer = storefrontSectionMap[section.type];
    if (!Renderer) return null;

    return <Renderer key={section.id} section={section} isPreview />;
  });
}
