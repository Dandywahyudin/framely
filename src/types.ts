export type LayoutType = 
  | 'single' 
  | 'dual-overlap' 
  | 'dual-side-by-side' 
  | 'stacked-cards' 
  | 'mobile-desktop' 
  | 'phone-trio' 
  | 'isometric-3d'
  | 'multi-screen-grid';

export type FrameStyle = 
  | 'macos' 
  | 'safari' 
  | 'windows' 
  | 'glass' 
  | 'iphone' 
  | 'ipad' 
  | 'borderless' 
  | 'none';

export type WindowControlsStyle = 'classic' | 'minimal' | 'monochrome' | 'none';

export type BackgroundType = 'solid' | 'gradient' | 'mesh' | 'pattern' | 'transparent' | 'image';

export type AspectRatioType = 'auto' | '16:9' | '4:3' | '1:1' | '9:16' | '3:2' | '1.91:1' | 'custom';

export type ShadowPreset = 
  | 'soft' 
  | 'hard' 
  | 'neon' 
  | 'floating' 
  | 'medium' 
  | 'deep' 
  | 'none'
  | 'floating-3d' 
  | 'colored-glow' 
  | 'hard-retro';

export type ColorFilterPreset = 
  | 'none'
  | 'grayscale'
  | 'sepia'
  | 'high-contrast'
  | 'noir'
  | 'vintage-warm'
  | 'cyberpunk'
  | 'cool-slate'
  | 'emerald'
  | 'sunset'
  | 'muted'
  | 'invert';

export interface ImageFilters {
  preset?: ColorFilterPreset;
  brightness: number; // 50 to 150 (default 100)
  contrast: number;   // 50 to 200 (default 100)
  saturation: number; // 0 to 200 (default 100)
  sepia: number;      // 0 to 100 (default 0)
  blur: number;       // 0 to 20 (default 0)
  hueRotate: number;  // -180 to 360 (default 0)
  grayscale: boolean;
  invert: boolean;
}

export interface ImageSlot {
  url: string;
  name: string;
  objectFit: 'cover' | 'contain' | 'fill';
  scale: number; // 0.5 to 2 (default 1)
  offsetX: number; // -100 to 100 (pan image inside frame)
  offsetY: number; // -100 to 100 (pan image inside frame)
  frameOffsetX?: number; // -500 to 500 (drag frame position on canvas)
  frameOffsetY?: number; // -500 to 500 (drag frame position on canvas)
  frameScale?: number; // custom scale for this frame
  frameRotate?: number; // custom rotation
  frameWidth?: number; // width percentage on the custom canvas
  frameHeight?: number; // height percentage on the custom canvas
  filters: ImageFilters;
}

export interface TextOverlay {
  enabled: boolean;
  badgeText: string;
  badgeColor: string;
  badgeTextColor: string;
  title: string;
  titleColor: string;
  titleSize: 'sm' | 'md' | 'lg' | 'xl';
  subtitle: string;
  subtitleColor: string;
  alignment: 'left' | 'center' | 'right';
  position: 'top' | 'bottom';
  watermark: string;
  watermarkColor: string;
  showWatermark: boolean;
  offsetX?: number;
  offsetY?: number;
}

export interface FrameSettings {
  style: FrameStyle;
  controlsStyle: WindowControlsStyle;
  showUrlBar: boolean;
  urlText: string;
  windowTitle: string;
  headerScale: number; // 0.6 to 2.0
  cornerRadius: number; // 0 to 48
  borderWidth: number; // 0 to 8
  borderColor: string;
  borderOpacity: number; // 0 to 100
  darkModeFrame: boolean;
  glareEffect: boolean;
  noiseTexture: boolean;
}

export interface BackgroundSettings {
  type: BackgroundType;
  solidColor: string;
  gradientAngle: number;
  gradientFrom: string;
  gradientVia?: string;
  gradientTo: string;
  meshPreset?: string;
  patternType: 'none' | 'dots' | 'grid' | 'blueprint' | 'waves' | 'noise';
  patternOpacity: number;
  imageUrl?: string;
}

export interface TransformSettings {
  rotateX: number; // -45 to 45
  rotateY: number; // -45 to 45
  rotateZ: number; // -45 to 45
  perspective: number; // 400 to 2000
  tilt3D: boolean;
  scale: number; // 0.5 to 1.5
  offsetX?: number; // -500 to 500 (global mockup offset)
  offsetY?: number; // -500 to 500 (global mockup offset)
}

export interface MockupConfig {
  id: string;
  name: string;
  aspectRatio: AspectRatioType;
  customWidth: number;
  customHeight: number;
  padding: number; // 0 to 140
  canvasRadius: number; // 0 to 48
  layout: LayoutType;
  frame: FrameSettings;
  background: BackgroundSettings;
  shadow: {
    preset: ShadowPreset;
    color: string;
    opacity: number;
    blur: number;
    spread: number;
    yOffset: number;
    xOffset?: number;
    glowColor?: string;
  };
  transform: TransformSettings;
  images: {
    primary: ImageSlot;
    secondary: ImageSlot;
    tertiary?: ImageSlot;
    screens?: ImageSlot[];
  };
  textOverlay: TextOverlay;
}

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export interface TemplatePreset {
  id: string;
  name: string;
  description: string;
  category: 'Popular' | 'Showcase' | 'Social' | '3D' | 'Minimal';
  config: DeepPartial<MockupConfig>;
  thumbnailGradient: string;
  badge?: string;
}
