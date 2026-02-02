import { type SectionConfig } from "../../types/section";

export function autoPlace(sections: SectionConfig[], w = 6, h = 6) {
  if (!sections.length) return { x: 0, y: 0, w, h };

  let maxY = 0;

  sections.forEach((s) => {
    const bottom = s.layout.y + s.layout.h;
    if (bottom > maxY) maxY = bottom;
  });

  return {
    x: 0,
    y: maxY,
    w,
    h,
  };
}
