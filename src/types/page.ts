import { type SectionConfig } from "./section";

export interface PageConfig {
  version: string;
  page: string;
  seo: {
    title: string;
    description: string;
  };
  sections: SectionConfig[];
}
