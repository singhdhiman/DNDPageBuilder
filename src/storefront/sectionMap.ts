import HeroRenderer from "../sections/hero/HeroRenderer";
import ProductGridRenderer from "../sections/productGrid/ProductGridRenderer";

export const storefrontSectionMap: Record<string, any> = {
  hero: HeroRenderer,
  productGrid: ProductGridRenderer,
};
