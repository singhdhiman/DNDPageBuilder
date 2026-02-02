import React, { createContext, useContext, useState } from "react";
import { type SiteConfig } from "../../types/site";
import { type PageConfig } from "../../types/page";

const SiteBuilderContext = createContext<any>(null);

const createEmptyPage = (id: string): PageConfig => ({
  version: "1.0",
  page: id,
  seo: { title: id, description: "" },
  sections: [],
});

export const SiteBuilderProvider = ({ children }: { children: React.ReactNode }) => {
  const [site, setSite] = useState<SiteConfig>({
    activePageId: "home",
    pages: {
      home: createEmptyPage("home"),
    },
  });

  const activePage = site.pages[site.activePageId];

  const updateActivePage = (page: PageConfig) => {
    setSite((prev) => ({
      ...prev,
      pages: {
        ...prev.pages,
        [prev.activePageId]: page,
      },
    }));
  };

  const createPage = (id: string) => {
    setSite((prev) => ({
      ...prev,
      activePageId: id,
      pages: {
        ...prev.pages,
        [id]: createEmptyPage(id),
      },
    }));
  };

  const switchPage = (id: string) => {
    setSite((prev) => ({ ...prev, activePageId: id }));
  };

  const deletePage = (id: string) => {
    setSite((prev) => {
      const copy = { ...prev.pages };
      delete copy[id];
      const next = Object.keys(copy)[0];
      return {
        activePageId: next,
        pages: copy,
      };
    });
  };

  return (
    <SiteBuilderContext.Provider
      value={{
        site,
        activePage,
        updateActivePage,
        createPage,
        switchPage,
        deletePage,
      }}
    >
      {children}
    </SiteBuilderContext.Provider>
  );
};

export const useSiteBuilder = () => useContext(SiteBuilderContext);
