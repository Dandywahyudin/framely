import { ShadowPreset } from '../types';

export interface ShadowPresetItem {
  id: ShadowPreset;
  name: string;
  badge?: string;
  tagline: string;
  description: string;
  previewBoxShadow: string;
  values: {
    color: string;
    opacity: number;
    blur: number;
    spread: number;
    yOffset: number;
    xOffset?: number;
    glowColor?: string;
  };
}

export const SHADOW_PRESET_ITEMS: ShadowPresetItem[] = [
  {
    id: 'soft',
    name: 'Soft Ambient',
    badge: 'Clean',
    tagline: 'Gentle, natural lighting with soft diffuse edges',
    description: 'Perfect for clean UI presentation with smooth subtle elevation.',
    previewBoxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.35), 0 8px 10px -6px rgba(0, 0, 0, 0.2)',
    values: {
      color: '#000000',
      opacity: 35,
      blur: 32,
      spread: -4,
      yOffset: 16,
      xOffset: 0,
    },
  },
  {
    id: 'hard',
    name: 'Hard / Retro',
    badge: 'Sharp',
    tagline: 'High-contrast, zero-blur solid offset shadow',
    description: 'Bold neo-brutalist & retro pop design aesthetic with distinct edge.',
    previewBoxShadow: '8px 8px 0px 0px rgba(0, 0, 0, 0.9)',
    values: {
      color: '#000000',
      opacity: 85,
      blur: 0,
      spread: 0,
      yOffset: 12,
      xOffset: 12,
    },
  },
  {
    id: 'neon',
    name: 'Neon Glow',
    badge: 'Vibrant',
    tagline: 'Luminescent vibrant aura radiating around frames',
    description: 'Electric cyber glow that makes screenshots pop against dark backdrops.',
    previewBoxShadow: '0 0 30px 4px rgba(59, 130, 246, 0.7), 0 16px 32px rgba(0, 0, 0, 0.5)',
    values: {
      color: '#3b82f6',
      glowColor: '#3b82f6',
      opacity: 70,
      blur: 48,
      spread: 2,
      yOffset: 14,
      xOffset: 0,
    },
  },
  {
    id: 'floating',
    name: 'Floating 3D',
    badge: 'Popular',
    tagline: 'Multi-layer spatial depth with crisp contact shadow',
    description: 'High-elevation floating effect with realistic ambient occlusion.',
    previewBoxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.1)',
    values: {
      color: '#000000',
      opacity: 50,
      blur: 44,
      spread: -8,
      yOffset: 26,
      xOffset: 0,
    },
  },
  {
    id: 'medium',
    name: 'Natural Depth',
    tagline: 'Standard balanced drop shadow for everyday mockups',
    description: 'Balanced elevation suitable for any application or screenshot.',
    previewBoxShadow: '0 15px 30px -5px rgba(0, 0, 0, 0.4)',
    values: {
      color: '#000000',
      opacity: 40,
      blur: 24,
      spread: -2,
      yOffset: 14,
      xOffset: 0,
    },
  },
  {
    id: 'deep',
    name: 'Deep Studio',
    badge: 'Dramatic',
    tagline: 'Heavy studio lighting with long atmospheric shadow',
    description: 'Rich dramatic depth for prominent product showcases and hero images.',
    previewBoxShadow: '0 35px 65px -15px rgba(0, 0, 0, 0.75)',
    values: {
      color: '#000000',
      opacity: 65,
      blur: 60,
      spread: -6,
      yOffset: 36,
      xOffset: 0,
    },
  },
  {
    id: 'none',
    name: 'No Shadow',
    tagline: 'Completely flat borderless appearance',
    description: 'Minimalist flat look with zero shadow elevation.',
    previewBoxShadow: 'none',
    values: {
      color: '#000000',
      opacity: 0,
      blur: 0,
      spread: 0,
      yOffset: 0,
      xOffset: 0,
    },
  },
];

export const SHADOW_COLOR_SWATCHES = [
  { name: 'Pure Black', hex: '#000000' },
  { name: 'Dark Slate', hex: '#0f172a' },
  { name: 'Electric Blue', hex: '#3b82f6' },
  { name: 'Cyber Cyan', hex: '#06b6d4' },
  { name: 'Neon Purple', hex: '#a855f7' },
  { name: 'Hot Pink', hex: '#ec4899' },
  { name: 'Emerald Glow', hex: '#10b981' },
  { name: 'Amber Gold', hex: '#f59e0b' },
];
