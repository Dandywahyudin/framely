export interface GradientPreset {
  id: string;
  name: string;
  from: string;
  via?: string;
  to: string;
  angle: number;
}

export interface SolidPreset {
  id: string;
  name: string;
  color: string;
  dark?: boolean;
}

export interface MeshPreset {
  id: string;
  name: string;
  css: string;
}

export const SOLID_PRESETS: SolidPreset[] = [
  { id: 'screenhance-blue', name: 'Screenhance Blue', color: '#2563eb' },
  { id: 'electric-cobalt', name: 'Electric Cobalt', color: '#1d4ed8' },
  { id: 'ocean-cyan', name: 'Ocean Cyan', color: '#0284c7' },
  { id: 'deep-indigo', name: 'Deep Indigo', color: '#4338ca' },
  { id: 'royal-purple', name: 'Royal Purple', color: '#7e22ce' },
  { id: 'vibrant-pink', name: 'Hot Magenta', color: '#db2777' },
  { id: 'crimson-red', name: 'Crimson Ember', color: '#e11d48' },
  { id: 'amber-orange', name: 'Sunset Amber', color: '#ea580c' },
  { id: 'emerald-green', name: 'Emerald Isle', color: '#059669' },
  { id: 'teal-mint', name: 'Teal Lagoon', color: '#0d9488' },
  { id: 'midnight-slate', name: 'Midnight Slate', color: '#0f172a', dark: true },
  { id: 'pure-black', name: 'Obsidian Black', color: '#09090b', dark: true },
  { id: 'cloud-white', name: 'Cloud White', color: '#f8fafc' },
  { id: 'warm-sand', name: 'Warm Cream', color: '#f5f5f4' },
];

export const GRADIENT_PRESETS: GradientPreset[] = [
  { id: 'screenhance-vibe', name: 'Cobalt Horizon', from: '#1e40af', via: '#2563eb', to: '#38bdf8', angle: 135 },
  { id: 'hyper-violet', name: 'Hyper Violet', from: '#4c1d95', via: '#7c3aed', to: '#c084fc', angle: 135 },
  { id: 'neon-cyber', name: 'Neon Cyber', from: '#0369a1', via: '#06b6d4', to: '#10b981', angle: 135 },
  { id: 'sunset-blaze', name: 'Sunset Blaze', from: '#be185d', via: '#f43f5e', to: '#fb923c', angle: 135 },
  { id: 'aurora-borealis', name: 'Aurora Borealis', from: '#064e3b', via: '#059669', to: '#34d399', angle: 135 },
  { id: 'midnight-nebula', name: 'Midnight Nebula', from: '#09090b', via: '#18181b', to: '#27272a', angle: 180 },
  { id: 'berry-smoothie', name: 'Berry Smoothie', from: '#831843', via: '#db2777', to: '#f472b6', angle: 135 },
  { id: 'peach-glow', name: 'Peach Glow', from: '#ea580c', via: '#f97316', to: '#fdba74', angle: 135 },
  { id: 'lavender-mist', name: 'Lavender Dream', from: '#ede9fe', via: '#e0e7ff', to: '#dbeafe', angle: 135 },
  { id: 'dark-monolith', name: 'Dark Monolith', from: '#020617', via: '#0f172a', to: '#1e293b', angle: 145 },
  { id: 'emerald-mint', name: 'Emerald Mist', from: '#065f46', via: '#047857', to: '#10b981', angle: 135 },
  { id: 'dribbble-shot', name: 'Dribbble Classic', from: '#f43f5e', via: '#fb7185', to: '#fecdd3', angle: 135 },
];

export const MESH_PRESETS: MeshPreset[] = [
  {
    id: 'mesh-cosmic',
    name: 'Cosmic Glow',
    css: 'radial-gradient(at 0% 0%, #2563eb 0px, transparent 50%), radial-gradient(at 100% 0%, #7c3aed 0px, transparent 50%), radial-gradient(at 100% 100%, #db2777 0px, transparent 50%), radial-gradient(at 0% 100%, #0284c7 0px, transparent 50%), #0f172a',
  },
  {
    id: 'mesh-blue-aura',
    name: 'Blue Aura',
    css: 'radial-gradient(at 20% 20%, #3b82f6 0px, transparent 60%), radial-gradient(at 80% 80%, #1d4ed8 0px, transparent 60%), radial-gradient(at 50% 50%, #60a5fa 0px, transparent 50%), #1e3a8a',
  },
  {
    id: 'mesh-sunset',
    name: 'Sundown',
    css: 'radial-gradient(at 10% 10%, #f43f5e 0px, transparent 55%), radial-gradient(at 90% 10%, #f59e0b 0px, transparent 55%), radial-gradient(at 50% 90%, #8b5cf6 0px, transparent 55%), #4c0519',
  },
  {
    id: 'mesh-emerald',
    name: 'Emerald Aurora',
    css: 'radial-gradient(at 0% 50%, #059669 0px, transparent 50%), radial-gradient(at 100% 50%, #0284c7 0px, transparent 50%), radial-gradient(at 50% 0%, #10b981 0px, transparent 50%), #064e3b',
  },
  {
    id: 'mesh-cotton-candy',
    name: 'Soft Pastels',
    css: 'radial-gradient(at 10% 10%, #fed7aa 0px, transparent 50%), radial-gradient(at 90% 10%, #fbcfe8 0px, transparent 50%), radial-gradient(at 50% 90%, #c7d2fe 0px, transparent 50%), #f8fafc',
  },
];
