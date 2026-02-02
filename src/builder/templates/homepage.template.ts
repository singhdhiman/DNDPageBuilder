import { heroDefaultConfig } from "../../sections/hero/hero.schema";
import { productGridDefaultConfig } from "../../sections/productGrid/productGrid.schema";

export const homepageTemplate = {
  name: "Homepage",
  sections: [
    heroDefaultConfig(),
    productGridDefaultConfig(),
  ],
};
