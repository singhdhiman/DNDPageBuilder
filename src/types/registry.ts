import { type SectionConfig } from "./section";

export interface SectionRegistryItem {
  label: string;
  renderer: React.FC<any>;
  editor: React.FC<any>;
  defaultConfig: () => SectionConfig;
}

export type SectionRegistry = Record<string, SectionRegistryItem>;
