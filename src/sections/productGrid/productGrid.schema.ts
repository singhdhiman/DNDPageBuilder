import { type SectionConfig } from "../../types/section";

export const productGridDefaultConfig = (): SectionConfig => ({
  id: "",
  type: "productGrid",
  props: {
    title: "Featured Products",
    columns: 4,
    showPrice: true,
    showButton: true,
    products: [
      { id: 1, name: "Product One", price: 29 },
      { id: 2, name: "Product Two", price: 49 },
      { id: 3, name: "Product Three", price: 19 },
      { id: 4, name: "Product Four", price: 99 },
    ],
  },
  style: {
    padding: "60px",
    textAlign: "center",
  },
});
