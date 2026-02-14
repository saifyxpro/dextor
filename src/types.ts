export interface ClassFrequency {
  name: string;
  count: number;
}

export interface ColorToken {
  token: string;
  hex: string;
  usage: string;
  count: number;
}

export interface ColorPaletteResult {
  primary: ColorToken[];
  neutral: ColorToken[];
  accent: ColorToken[];
}

export interface FontFamilyEntry {
  className: string;
  count: number;
  purpose: string;
}

export interface TextScaleEntry {
  className: string;
  count: number;
  typicalUse: string;
}

export interface FontWeightEntry {
  className: string;
  count: number;
  usage: string;
}

export interface TypographyResult {
  families: FontFamilyEntry[];
  scale: TextScaleEntry[];
  weights: FontWeightEntry[];
  googleFonts: string[];
}

export interface SpacingResult {
  gaps: ClassFrequency[];
  padding: ClassFrequency[];
  margins: ClassFrequency[];
}

export interface RadiusEntry {
  className: string;
  count: number;
  usage: string;
}

export interface GradientResult {
  directions: ClassFrequency[];
  combos: string[];
  cssGradients: string[];
}

export interface ShadowEntry {
  className: string;
  count: number;
  usage: string;
}

export interface ShadowResult {
  classes: ShadowEntry[];
  customShadows: string[];
}

export interface KeyframeEntry {
  name: string;
  effect: string;
}

export interface AnimationResult {
  transitions: ClassFrequency[];
  durations: ClassFrequency[];
  easings: ClassFrequency[];
  keyframes: KeyframeEntry[];
  hoverEffects: ClassFrequency[];
  animateClasses: ClassFrequency[];
}

export interface IconResult {
  iconifyIcons: ClassFrequency[];
  lucideIcons: string[];
  inlineSvgCount: number;
  library: string;
}

export interface SectionNode {
  tag: string;
  id: string;
  label: string;
  children: SectionNode[];
}

export interface ComponentPattern {
  name: string;
  html: string;
  description: string;
}

export interface AnalysisResult {
  name: string;
  sourceFile: string;
  lineCount: number;
  colors: ColorPaletteResult;
  typography: TypographyResult;
  spacing: SpacingResult;
  radius: RadiusEntry[];
  gradients: GradientResult;
  shadows: ShadowResult;
  animations: AnimationResult;
  icons: IconResult;
  sections: SectionNode[];
  components: ComponentPattern[];
}
