import { type SectionConfig } from "../../types/section";

export const heroDefaultConfig = (): SectionConfig => ({
  id: "",
  type: "hero",

  layout: {
    x: 0,
    y: 0,
    w: 6,
    h: 6,
    minW: 4,
    minH: 4,
  },

  props: {
    title: "Welcome to my store",
    subtitle: "Best deals everyday",
    buttonText: "Shop Now",
  },

  style: {
    base: {
      backgroundColor: "#111827",
      textColor: "#ffffff",
      padding: "80px",
      textAlign: "center",
    },
  },
});



export const heroSchema = {
  label: "Hero",
  props: [
    { key: "title", type: "text" },
    { key: "subtitle", type: "textarea" },
    { key: "buttonText", type: "text" }
  ]
};
