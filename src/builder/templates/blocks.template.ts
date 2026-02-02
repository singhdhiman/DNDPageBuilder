import { heroDefaultConfig } from "../../sections/hero/hero.schema";
import { productGridDefaultConfig } from "../../sections/productGrid/productGrid.schema";

export const blocks = {
  heroWithProducts: {
    label: "Hero + Products",
    sections: [heroDefaultConfig(), productGridDefaultConfig()],
  },

  simpleHero: {
    label: "Simple Hero",
    sections: [heroDefaultConfig()],
  },
};
