import { type SectionRegistry } from "../../types/registry";
import HeroRenderer from "../../sections/hero/HeroRenderer";
import HeroEditor from "../../sections/hero/HeroEditor";
import { heroDefaultConfig } from "../../sections/hero/hero.schema";
import ProductGridRenderer from "../../sections/productGrid/ProductGridRenderer";
import ProductGridEditor from "../../sections/productGrid/ProductGridEditor";
import { productGridDefaultConfig } from "../../sections/productGrid/productGrid.schema";

export const sectionRegistry: SectionRegistry = {
  hero: {
    label: "Hero",
    renderer: HeroRenderer,
    editor: HeroEditor,
    defaultConfig: heroDefaultConfig,
  },

productGrid: {
  label: "Product Grid",
  renderer: ProductGridRenderer,
  editor: ProductGridEditor,
  defaultConfig: productGridDefaultConfig,
},
};
