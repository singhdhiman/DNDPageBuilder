import { heroDefaultConfig } from "../../sections/hero/hero.schema";

export const landingTemplate = {
  version: "1.0",
  page: "landing",
  seo: {
    title: "Big Sale",
    description: "Limited time offer",
  },
  sections: [heroDefaultConfig()],
};
