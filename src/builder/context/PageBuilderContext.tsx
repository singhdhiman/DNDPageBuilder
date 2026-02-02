import React, { createContext, useContext, useState } from "react";
import { type PageConfig } from "../../types/page";
import { type SectionConfig } from "../../types/section";
import { generateId } from "../utils/id";
import { useSiteBuilder } from "./SiteBuilderContext";
import { autoPlace } from "../utils/autoPlace";

type Viewport = "desktop" | "tablet" | "mobile";

interface PageBuilderContextType {
  pageConfig: PageConfig;
  selectedSectionId: string | null;
  mode: "edit" | "preview";
  viewport: Viewport;

  addSection: (type: string, def: () => SectionConfig) => void;
  updateSection: (id: string, patch: Partial<SectionConfig>) => void;
  deleteSection: (id: string) => void;
  duplicateSection: (id: string) => void;
  reorderSections: (from: number, to: number) => void;
  moveSection: (id: string, direction: "up" | "down") => void;

  importConfig: (config: PageConfig) => void;
  loadTemplate: (sections: SectionConfig[]) => void;

  undo: () => void;
  redo: () => void;

  selectSection: (id: string | null) => void;
  setMode: (m: "edit" | "preview") => void;
  setViewport: (v: Viewport) => void;
}

const PageBuilderContext = createContext<PageBuilderContextType | null>(null);

const initialState: PageConfig = {
  version: "1.0",
  page: "home",
  seo: { title: "My Store", description: "My storefront page" },
  sections: [],
};

export const PageBuilderProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // const [pageConfig, setPageConfig] = useState<PageConfig>(initialState);

  const { activePage, updateActivePage } = useSiteBuilder();
const pageConfig = activePage;
const setPageConfig = updateActivePage;
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [mode, setMode] = useState<"edit" | "preview">("edit");
  const [viewport, setViewport] = useState<Viewport>("desktop");

  const [past, setPast] = useState<PageConfig[]>([]);
  const [future, setFuture] = useState<PageConfig[]>([]);

  const commit = (next: PageConfig) => {
    setPast((p) => [...p, pageConfig]);
    setFuture([]);
    setPageConfig(next);
  };

  /* ---------- SECTION ACTIONS ---------- */

 const addSection = (type: string, def: () => SectionConfig) => {
  const base = def();
  const layout = autoPlace(pageConfig.sections, base.layout.w, base.layout.h);

  const sec = {
    ...base,
    id: generateId(),
    type,
    layout,
  };

  commit({ ...pageConfig, sections: [...pageConfig.sections, sec] });
};


  const updateSection = (id: string, patch: Partial<SectionConfig>) => {
    commit({
      ...pageConfig,
      sections: pageConfig.sections.map((s:any) =>
        s.id === id ? { ...s, ...patch } : s
      ),
    });
  };

  const deleteSection = (id: string) => {
    commit({
      ...pageConfig,
      sections: pageConfig.sections.filter((s:any) => s.id !== id),
    });
    if (selectedSectionId === id) setSelectedSectionId(null);
  };

  const duplicateSection = (id: string) => {
    const index = pageConfig.sections.findIndex((s:any) => s.id === id);
    if (index === -1) return;

    const copy = { ...pageConfig.sections[index], id: generateId() };
    const next = [...pageConfig.sections];
    next.splice(index + 1, 0, copy);

    commit({ ...pageConfig, sections: next });
  };

  const reorderSections = (from: number, to: number) => {
    const updated = [...pageConfig.sections];
    const [moved] = updated.splice(from, 1);
    updated.splice(to, 0, moved);
    commit({ ...pageConfig, sections: updated });
  };

  const moveSection = (id: string, direction: "up" | "down") => {
    const index = pageConfig.sections.findIndex((s:any) => s.id === id);
    if (index === -1) return;

    const target =
      direction === "up" ? index - 1 : index + 1;

    if (target < 0 || target >= pageConfig.sections.length) return;

    reorderSections(index, target);
  };

  /* ---------- PAGE ACTIONS ---------- */

  const importConfig = (config: PageConfig) => {
    if (!Array.isArray(config.sections)) return alert("Invalid JSON");
    commit(config);
    setSelectedSectionId(null);
  };

  const loadTemplate = (sections: SectionConfig[]) => {
    commit({
      ...pageConfig,
      sections: sections.map((s) => ({ ...s, id: generateId() })),
    });
    setSelectedSectionId(null);
  };

  /* ---------- HISTORY ---------- */

  const undo = () => {
    if (!past.length) return;
    const prev = past[past.length - 1];
    setFuture((f) => [pageConfig, ...f]);
    setPast((p) => p.slice(0, -1));
    setPageConfig(prev);
  };

  const redo = () => {
    if (!future.length) return;
    const next = future[0];
    setPast((p) => [...p, pageConfig]);
    setFuture((f) => f.slice(1));
    setPageConfig(next);
  };

  return (
    <PageBuilderContext.Provider
      value={{
        pageConfig,
        selectedSectionId,
        mode,
        viewport,

        addSection,
        updateSection,
        deleteSection,
        duplicateSection,
        reorderSections,
        moveSection,

        importConfig,
        loadTemplate,

        undo,
        redo,

        selectSection: setSelectedSectionId,
        setMode,
        setViewport,
      }}
    >
      {children}
    </PageBuilderContext.Provider>
  );
};

export const usePageBuilder = () => {
  const ctx = useContext(PageBuilderContext);
  if (!ctx) throw new Error("usePageBuilder must be used inside provider");
  return ctx;
};
