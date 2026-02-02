export interface StyleConfig {
  backgroundColor?: string;
  textColor?: string;
  padding?: string;
  margin?: string;
  borderRadius?: string;
  textAlign?: "left" | "center" | "right";
}

export interface ResponsiveStyle {
  base: StyleConfig;
  desktop?: StyleConfig;
  tablet?: StyleConfig;
  mobile?: StyleConfig;
}

export interface SectionConfig {
  id: string;
  type: string;

  layout: GridLayout;   // 🔥 NEW

  props: Record<string, any>;
  style: ResponsiveStyle;
}


export interface GridLayout {
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
  maxW?: number;
  maxH?: number;
  static?: boolean;
}
