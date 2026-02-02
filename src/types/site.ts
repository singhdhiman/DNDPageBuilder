import { type PageConfig } from "./page";

export interface SiteConfig {
  activePageId: string;
  pages: Record<string, PageConfig>;
}
