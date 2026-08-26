import React, { useState, useRef } from 'react';
import {
  MockupConfig,
  LayoutType,
  FrameStyle,
  WindowControlsStyle,
  BackgroundType,
  AspectRatioType,
  ShadowPreset,
  ImageSlot,
} from '../types';
import {
  SOLID_PRESETS,
  GRADIENT_PRESETS,
  MESH_PRESETS,
} from '../constants/backgrounds';
import { TEMPLATE_PRESETS } from '../constants/templates';
import { SAMPLE_PRESETS } from '../constants/sampleImages';
import { ColorFilterSection } from './ColorFilterSection';
import { ShadowControlSection } from './ShadowControlSection';
import { PositionControlSection } from './PositionControlSection';
import {
  Layers,
  Palette,
  Image as ImageIcon,
  Type,
  Sparkles,
  Sliders,
  Rotate3d,
  Upload,
  RefreshCw,
  Eye,
  Check,
  Smartphone,
  Laptop,
  Maximize2,
  Minimize2,
  Copy,
  ChevronDown,
  Wand2,
  Sun,
  Move,
  Trash2,
} from 'lucide-react';

interface SidebarProps {
  config: MockupConfig;
  onChange: (updatedConfig: MockupConfig) => void;
  onApplyTemplate: (templateId: string) => void;
}

type TabType = 'layout' | 'position' | 'background' | 'shadow' | 'images' | 'filters' | 'text' | 'templates';

interface TabItem {
  id: TabType;
  label: string;
  icon: React.FC<{ className?: string }>;
}

const TABS: TabItem[] = [
  { id: 'layout', label: 'Frame', icon: Layers },
  { id: 'images', label: 'Screen', icon: ImageIcon },
  { id: 'background', label: 'Canvas', icon: Palette },
  { id: 'shadow', label: 'Shadow', icon: Sun },
  { id: 'position', label: 'Position', icon: Move },
  { id: 'filters', label: 'Filters', icon: Wand2 },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'templates', label: 'Presets', icon: Sparkles },
];

const HEX_COLOR_REGEX = /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/;

export const Sidebar: React.FC<SidebarProps> = ({
  config,
  onChange,
  onApplyTemplate,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('layout');
  const [activeImageSlot, setActiveImageSlot] = useState<'primary' | 'secondary'>('primary');
  const primaryInputRef = useRef<HTMLInputElement>(null);
  const secondaryInputRef = useRef<HTMLInputElement>(null);
  const multiScreenInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const ensureMultiScreens = (screens: ImageSlot[] = []) =>
    Array.from({ length: Math.min(8, Math.max(0, screens.length)) }, (_, index) =>
      screens[index] || (index % 2 === 0 ? config.images.primary : config.images.secondary)
    );

  // Update helpers
  const updateConfig = (updater: (prev: MockupConfig) => MockupConfig) => {
    onChange(updater(config));
  };

  const commitHexValue = (
    rawValue: string,
    apply: (hexValue: string) => void
  ) => {
    const trimmed = rawValue.trim();
    const normalized = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
    if (HEX_COLOR_REGEX.test(normalized)) {
      apply(normalized);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, slot: 'primary' | 'secondary') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        updateConfig((prev) => ({
          ...prev,
          images: {
            ...prev.images,
            [slot]: {
              ...prev.images[slot],
              url: result,
              name: file.name,
            },
          },
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <aside
      id="framely-sidebar"
      className="w-full lg:w-96 bg-[#0f1118] border-t lg:border-t-0 lg:border-l border-[#1e2230] flex flex-col h-full shrink-0 text-zinc-200 z-30 select-none"
    >
      {/* Refined Tab Bar */}
      <div className="p-2 border-b border-[#1e2230] bg-[#0b0d13]">
        <div className="grid grid-cols-4 gap-1 p-1 bg-[#141722] rounded-lg border border-[#1e2230]">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-md text-[11px] font-medium transition-colors ${
                  isActive
                    ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panels Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar text-sm">
        {/* ========================================================================= */}
        {/* TAB 1: FRAME & LAYOUT */}
        {/* ========================================================================= */}
        {activeTab === 'layout' && (
          <div className="space-y-5">
            {/* Layout Mode */}
            <div className="space-y-2">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 block">
                Mockup Layout
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'single', name: 'Single Screen', desc: 'Centered focus' },
                  { id: 'dual-overlap', name: 'Dual Overlap', desc: 'Two screen duo' },
                  { id: 'dual-side-by-side', name: 'Side by Side', desc: 'Direct comparison' },
                  { id: 'stacked-cards', name: 'Stacked Deck', desc: 'Cascading depth' },
                  { id: 'mobile-desktop', name: 'Desktop + Mobile', desc: 'Cross-device' },
                  { id: 'phone-trio', name: 'Phone Trio', desc: 'Triple showcase' },
                  { id: 'isometric-3d', name: '3D Isometric', desc: 'Tilted perspective' },
                  { id: 'multi-screen-grid', name: '8 Screen Grid', desc: 'Up to eight screens' },
                ].map((item) => (
                  <button
                    key={item.id}
                    id={`layout-opt-${item.id}`}
                    onClick={() =>
                      updateConfig((p) => ({
                        ...p,
                        layout: item.id as LayoutType,
                        images: item.id === 'multi-screen-grid'
                          ? { ...p.images, screens: p.images.screens?.length ? p.images.screens.slice(0, 8) : [p.images.primary] }
                          : p.images,
                      }))
                    }
                    className={`p-2.5 rounded-lg border text-left transition-colors ${
                      config.layout === item.id
                        ? 'border-zinc-500 bg-zinc-800 text-white shadow-xs'
                        : 'border-[#1e2230] bg-[#12141c] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    <div className="font-semibold text-xs text-white">{item.name}</div>
                    <div className="text-[10px] text-zinc-500 mt-0.5">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Frame Style */}
            <div className="space-y-2">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 block">
                Device Frame Style
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'macos', name: 'macOS' },
                  { id: 'safari', name: 'Safari' },
                  { id: 'windows', name: 'Windows' },
                  { id: 'glass', name: 'Glass' },
                  { id: 'iphone', name: 'iPhone' },
                  { id: 'ipad', name: 'iPad' },
                  { id: 'borderless', name: 'Clean Card' },
                  { id: 'none', name: 'None' },
                ].map((f) => (
                  <button
                    key={f.id}
                    id={`frame-style-${f.id}`}
                    onClick={() =>
                      updateConfig((p) => ({
                        ...p,
                        frame: { ...p.frame, style: f.id as FrameStyle },
                      }))
                    }
                    className={`p-2 rounded-lg border text-center text-xs transition-colors ${
                      config.frame.style === f.id
                        ? 'border-zinc-500 bg-zinc-800 text-white font-semibold shadow-xs'
                        : 'border-[#1e2230] bg-[#12141c] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Window Controls & Appearance */}
            {config.frame.style !== 'none' && config.frame.style !== 'iphone' && config.frame.style !== 'ipad' && (
              <div className="space-y-3 p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-300">Window Buttons</span>
                  <div className="flex gap-1">
                    {(['classic', 'minimal', 'monochrome', 'none'] as WindowControlsStyle[]).map((ctrl) => (
                      <button
                        key={ctrl}
                        onClick={() =>
                          updateConfig((p) => ({
                            ...p,
                            frame: { ...p.frame, controlsStyle: ctrl },
                          }))
                        }
                        className={`px-2 py-1 text-[10px] rounded capitalize transition-colors ${
                          config.frame.controlsStyle === ctrl
                            ? 'bg-zinc-800 text-white font-semibold border border-zinc-600'
                            : 'bg-[#0a0c11] text-zinc-400 hover:text-zinc-200 border border-[#1e2230]'
                        }`}
                      >
                        {ctrl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dark Frame Toggle */}
                <div className="flex items-center justify-between pt-2 border-t border-[#1e2230]">
                  <span className="text-xs font-medium text-zinc-300">Dark Header Bar</span>
                  <input
                    type="checkbox"
                    checked={config.frame.darkModeFrame}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        frame: { ...p.frame, darkModeFrame: e.target.checked },
                      }))
                    }
                    className="w-4 h-4 accent-zinc-200 rounded cursor-pointer"
                  />
                </div>

                {/* URL Bar Toggle & Input */}
                <div className="pt-2 border-t border-[#1e2230] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-zinc-300">Address Bar</span>
                    <input
                      type="checkbox"
                      checked={config.frame.showUrlBar}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          frame: { ...p.frame, showUrlBar: e.target.checked },
                        }))
                      }
                      className="w-4 h-4 accent-zinc-200 rounded cursor-pointer"
                    />
                  </div>
                  {(config.frame.showUrlBar || config.frame.style === 'safari') && (
                    <input
                      type="text"
                      value={config.frame.urlText}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          frame: { ...p.frame, urlText: e.target.value },
                        }))
                      }
                      placeholder="app.example.com"
                      className="w-full px-3 py-1.5 rounded-lg bg-[#0a0c11] border border-[#1e2230] text-xs text-zinc-200 focus:outline-hidden focus:border-zinc-500"
                    />
                  )}
                </div>

                {/* Glare Sheen Effect */}
                <div className="flex items-center justify-between pt-2 border-t border-[#1e2230]">
                  <span className="text-xs font-medium text-zinc-300">Glass Reflection Sheen</span>
                  <input
                    type="checkbox"
                    checked={config.frame.glareEffect}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        frame: { ...p.frame, glareEffect: e.target.checked },
                      }))
                    }
                    className="w-4 h-4 accent-zinc-200 rounded cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Corner Radius & Borders */}
            <div className="space-y-3 p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400">Corner Radius</span>
                  <span className="text-zinc-300 font-mono text-[11px]">{config.frame.cornerRadius}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="40"
                  value={config.frame.cornerRadius}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      frame: { ...p.frame, cornerRadius: Number(e.target.value) },
                    }))
                  }
                  className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400">Border Stroke</span>
                  <span className="text-zinc-300 font-mono text-[11px]">{config.frame.borderWidth}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="6"
                  value={config.frame.borderWidth}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      frame: { ...p.frame, borderWidth: Number(e.target.value) },
                    }))
                  }
                  className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400">Border Color</span>
                  <span className="text-zinc-300 font-mono text-[11px] uppercase">{config.frame.borderColor}</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={config.frame.borderColor}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        frame: { ...p.frame, borderColor: e.target.value },
                      }))
                    }
                    className="w-7 h-7 rounded cursor-pointer bg-transparent border-0"
                  />
                  <input
                    key={`border-${config.frame.borderColor}`}
                    type="text"
                    defaultValue={config.frame.borderColor}
                    onBlur={(e) =>
                      commitHexValue(e.target.value, (hex) =>
                        updateConfig((p) => ({
                          ...p,
                          frame: { ...p.frame, borderColor: hex },
                        }))
                      )
                    }
                    onKeyDown={(e) => {
                      if (e.key !== 'Enter') return;
                      commitHexValue((e.target as HTMLInputElement).value, (hex) =>
                        updateConfig((p) => ({
                          ...p,
                          frame: { ...p.frame, borderColor: hex },
                        }))
                      );
                    }}
                    placeholder="#ffffff"
                    className="flex-1 px-3 py-1.5 rounded-lg bg-[#0a0c11] border border-[#1e2230] text-xs font-mono text-zinc-200 uppercase"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400">Header Bar Size</span>
                  <span className="text-zinc-300 font-mono text-[11px]">
                    {Math.round((config.frame.headerScale || 1) * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.6"
                  max="2"
                  step="0.01"
                  value={config.frame.headerScale || 1}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      frame: { ...p.frame, headerScale: Number(e.target.value) },
                    }))
                  }
                  className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                />
                <input
                  type="number"
                  min={60}
                  max={200}
                  value={Math.round((config.frame.headerScale || 1) * 100)}
                  onChange={(e) => {
                    const rawValue = Number(e.target.value);
                    if (Number.isNaN(rawValue)) return;
                    const clamped = Math.max(60, Math.min(200, rawValue));
                    updateConfig((p) => ({
                      ...p,
                      frame: { ...p.frame, headerScale: Number((clamped / 100).toFixed(2)) },
                    }));
                  }}
                  className="mt-2 w-20 px-2 py-1 rounded-md bg-[#0a0c11] border border-[#1e2230] text-[11px] text-zinc-200"
                  title="Custom header size (%)"
                />
              </div>
            </div>

            {/* 3D Transform & Tilt */}
            <div className="p-3 rounded-xl bg-[#12141c] border border-[#1e2230] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                  <Rotate3d className="w-3.5 h-3.5 text-zinc-400" />
                  <span>3D Angle & Perspective</span>
                </div>
                <button
                  onClick={() =>
                    updateConfig((p) => ({
                      ...p,
                      transform: {
                        rotateX: 0,
                        rotateY: 0,
                        rotateZ: 0,
                        perspective: 1200,
                        tilt3D: false,
                        scale: 1,
                      },
                    }))
                  }
                  className="text-[10px] text-zinc-500 hover:text-zinc-300"
                >
                  Reset 3D
                </button>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400">Pitch (Rotate X)</span>
                  <span className="text-zinc-300 font-mono text-[11px]">{config.transform.rotateX}°</span>
                </div>
                <input
                  type="range"
                  min="-35"
                  max="35"
                  value={config.transform.rotateX}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      transform: {
                        ...p.transform,
                        rotateX: Number(e.target.value),
                        tilt3D: true,
                      },
                    }))
                  }
                  className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400">Yaw (Rotate Y)</span>
                  <span className="text-zinc-300 font-mono text-[11px]">{config.transform.rotateY}°</span>
                </div>
                <input
                  type="range"
                  min="-35"
                  max="35"
                  value={config.transform.rotateY}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      transform: {
                        ...p.transform,
                        rotateY: Number(e.target.value),
                        tilt3D: true,
                      },
                    }))
                  }
                  className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400">Roll (Rotate Z)</span>
                  <span className="text-zinc-300 font-mono text-[11px]">{config.transform.rotateZ}°</span>
                </div>
                <input
                  type="range"
                  min="-30"
                  max="30"
                  value={config.transform.rotateZ}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      transform: {
                        ...p.transform,
                        rotateZ: Number(e.target.value),
                        tilt3D: true,
                      },
                    }))
                  }
                  className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                />
              </div>

              <div className="pt-2 border-t border-[#1e2230] space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Device Frame Size</span>
                  <span className="text-zinc-300 font-mono text-[11px]">
                    {Math.round((config.transform.scale || 1) * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.4"
                  max="1.8"
                  step="0.01"
                  value={config.transform.scale || 1}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      transform: {
                        ...p.transform,
                        scale: Number(e.target.value),
                      },
                    }))
                  }
                  className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                />

                <div className="flex items-center gap-1.5">
                  {[80, 100, 125].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() =>
                        updateConfig((p) => ({
                          ...p,
                          transform: {
                            ...p.transform,
                            scale: Number((preset / 100).toFixed(2)),
                          },
                        }))
                      }
                      className="px-2 py-1 rounded-md text-[10px] bg-[#0a0c11] border border-[#1e2230] text-zinc-300 hover:text-white hover:border-zinc-500"
                    >
                      {preset}%
                    </button>
                  ))}

                  <input
                    type="number"
                    min={40}
                    max={180}
                    value={Math.round((config.transform.scale || 1) * 100)}
                    onChange={(e) => {
                      const rawValue = Number(e.target.value);
                      if (Number.isNaN(rawValue)) return;
                      const clamped = Math.max(40, Math.min(180, rawValue));
                      updateConfig((p) => ({
                        ...p,
                        transform: {
                          ...p.transform,
                          scale: Number((clamped / 100).toFixed(2)),
                        },
                      }));
                    }}
                    className="ml-auto w-16 px-2 py-1 rounded-md bg-[#0a0c11] border border-[#1e2230] text-[11px] text-zinc-200"
                    title="Custom frame size (%)"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: POSITION & ALIGNMENT */}
        {/* ========================================================================= */}
        {activeTab === 'position' && (
          <div className="space-y-5">
            <PositionControlSection
              config={config}
              updateConfig={updateConfig}
            />
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: BACKGROUND & CANVAS */}
        {/* ========================================================================= */}
        {activeTab === 'background' && (
          <div className="space-y-5">
            {/* Background Mode Selector */}
            <div className="space-y-2">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 block">
                Background Type
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'solid', name: 'Solid' },
                  { id: 'gradient', name: 'Gradient' },
                  { id: 'mesh', name: 'Mesh' },
                  { id: 'transparent', name: 'Clear' },
                ].map((b) => (
                  <button
                    key={b.id}
                    id={`bg-type-${b.id}`}
                    onClick={() =>
                      updateConfig((p) => ({
                        ...p,
                        background: { ...p.background, type: b.id as BackgroundType },
                      }))
                    }
                    className={`py-1.5 px-2 rounded-lg border text-xs font-medium transition-colors ${
                      config.background.type === b.id
                        ? 'border-zinc-500 bg-zinc-800 text-white font-semibold shadow-xs'
                        : 'border-[#1e2230] bg-[#12141c] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Solid Presets */}
            {config.background.type === 'solid' && (
              <div className="space-y-2.5 p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-400">Palette Colors</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={config.background.solidColor}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          background: { ...p.background, solidColor: e.target.value },
                        }))
                      }
                      className="w-5 h-5 rounded cursor-pointer bg-transparent border-0"
                    />
                    <span className="text-[11px] font-mono text-zinc-500 uppercase">{config.background.solidColor}</span>
                  </div>
                </div>

                <input
                  key={`solid-${config.background.solidColor}`}
                  type="text"
                  defaultValue={config.background.solidColor}
                  onBlur={(e) =>
                    commitHexValue(e.target.value, (hex) =>
                      updateConfig((p) => ({
                        ...p,
                        background: { ...p.background, solidColor: hex },
                      }))
                    )
                  }
                  onKeyDown={(e) => {
                    if (e.key !== 'Enter') return;
                    commitHexValue((e.target as HTMLInputElement).value, (hex) =>
                      updateConfig((p) => ({
                        ...p,
                        background: { ...p.background, solidColor: hex },
                      }))
                    );
                  }}
                  placeholder="#2563eb"
                  className="w-full px-3 py-1.5 rounded-lg bg-[#0a0c11] border border-[#1e2230] text-xs font-mono text-zinc-200 uppercase"
                />

                <div className="grid grid-cols-7 gap-1.5">
                  {SOLID_PRESETS.map((color) => (
                    <button
                      key={color.id}
                      onClick={() =>
                        updateConfig((p) => ({
                          ...p,
                          background: { ...p.background, solidColor: color.color },
                        }))
                      }
                      title={color.name}
                      className={`w-full aspect-square rounded-md transition-transform hover:scale-105 relative flex items-center justify-center border border-white/10 ${
                        config.background.solidColor.toLowerCase() === color.color.toLowerCase()
                          ? 'ring-2 ring-white scale-105'
                          : ''
                      }`}
                      style={{ backgroundColor: color.color }}
                    >
                      {config.background.solidColor.toLowerCase() === color.color.toLowerCase() && (
                        <Check className="w-3 h-3 text-white drop-shadow-sm stroke-[3]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Gradient Presets */}
            {config.background.type === 'gradient' && (
              <div className="space-y-3 p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
                <span className="text-[11px] font-medium text-zinc-400 block">Gradient Presets</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {GRADIENT_PRESETS.map((g) => (
                    <button
                      key={g.id}
                      onClick={() =>
                        updateConfig((p) => ({
                          ...p,
                          background: {
                            ...p.background,
                            gradientFrom: g.from,
                            gradientVia: g.via,
                            gradientTo: g.to,
                            gradientAngle: g.angle,
                          },
                        }))
                      }
                      className="h-12 rounded-lg border border-[#1e2230] p-2 flex flex-col justify-end text-left relative overflow-hidden group hover:border-zinc-600 transition-colors"
                      style={{
                        backgroundImage: g.via
                          ? `linear-gradient(${g.angle}deg, ${g.from}, ${g.via}, ${g.to})`
                          : `linear-gradient(${g.angle}deg, ${g.from}, ${g.to})`,
                      }}
                    >
                      <span className="text-[11px] font-medium text-white drop-shadow-sm relative z-10">
                        {g.name}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Angle Slider */}
                <div className="pt-2 border-t border-[#1e2230]">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-zinc-400">Gradient Angle</span>
                    <span className="text-zinc-300 font-mono text-[11px]">{config.background.gradientAngle}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={config.background.gradientAngle}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        background: { ...p.background, gradientAngle: Number(e.target.value) },
                      }))
                    }
                    className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                  />
                </div>

                <div className="pt-2 border-t border-[#1e2230] space-y-2">
                  <span className="text-[11px] font-medium text-zinc-400 block">Custom Gradient Colors (HEX)</span>
                  <div className="grid grid-cols-1 gap-1.5">
                    <input
                      key={`grad-from-${config.background.gradientFrom}`}
                      type="text"
                      defaultValue={config.background.gradientFrom}
                      onBlur={(e) =>
                        commitHexValue(e.target.value, (hex) =>
                          updateConfig((p) => ({
                            ...p,
                            background: { ...p.background, gradientFrom: hex },
                          }))
                        )
                      }
                      onKeyDown={(e) => {
                        if (e.key !== 'Enter') return;
                        commitHexValue((e.target as HTMLInputElement).value, (hex) =>
                          updateConfig((p) => ({
                            ...p,
                            background: { ...p.background, gradientFrom: hex },
                          }))
                        );
                      }}
                      placeholder="#1e40af"
                      className="w-full px-3 py-1.5 rounded-lg bg-[#0a0c11] border border-[#1e2230] text-xs font-mono text-zinc-200 uppercase"
                    />
                    <input
                      key={`grad-via-${config.background.gradientVia || 'empty'}`}
                      type="text"
                      defaultValue={config.background.gradientVia || ''}
                      onBlur={(e) => {
                        const value = e.target.value.trim();
                        if (value === '') {
                          updateConfig((p) => ({
                            ...p,
                            background: { ...p.background, gradientVia: undefined },
                          }));
                          return;
                        }
                        commitHexValue(value, (hex) =>
                          updateConfig((p) => ({
                            ...p,
                            background: { ...p.background, gradientVia: hex },
                          }))
                        );
                      }}
                      onKeyDown={(e) => {
                        if (e.key !== 'Enter') return;
                        const value = (e.target as HTMLInputElement).value.trim();
                        if (value === '') {
                          updateConfig((p) => ({
                            ...p,
                            background: { ...p.background, gradientVia: undefined },
                          }));
                          return;
                        }
                        commitHexValue(value, (hex) =>
                          updateConfig((p) => ({
                            ...p,
                            background: { ...p.background, gradientVia: hex },
                          }))
                        );
                      }}
                      placeholder="#2563eb (optional)"
                      className="w-full px-3 py-1.5 rounded-lg bg-[#0a0c11] border border-[#1e2230] text-xs font-mono text-zinc-200 uppercase"
                    />
                    <input
                      key={`grad-to-${config.background.gradientTo}`}
                      type="text"
                      defaultValue={config.background.gradientTo}
                      onBlur={(e) =>
                        commitHexValue(e.target.value, (hex) =>
                          updateConfig((p) => ({
                            ...p,
                            background: { ...p.background, gradientTo: hex },
                          }))
                        )
                      }
                      onKeyDown={(e) => {
                        if (e.key !== 'Enter') return;
                        commitHexValue((e.target as HTMLInputElement).value, (hex) =>
                          updateConfig((p) => ({
                            ...p,
                            background: { ...p.background, gradientTo: hex },
                          }))
                        );
                      }}
                      placeholder="#38bdf8"
                      className="w-full px-3 py-1.5 rounded-lg bg-[#0a0c11] border border-[#1e2230] text-xs font-mono text-zinc-200 uppercase"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Mesh Presets */}
            {config.background.type === 'mesh' && (
              <div className="space-y-2.5 p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
                <span className="text-[11px] font-medium text-zinc-400 block">Mesh Aura Presets</span>
                <div className="grid grid-cols-2 gap-2">
                  {MESH_PRESETS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() =>
                        updateConfig((p) => ({
                          ...p,
                          background: { ...p.background, meshPreset: m.id },
                        }))
                      }
                      className={`h-14 rounded-lg border p-2 flex items-end justify-start text-left relative overflow-hidden transition-colors ${
                        config.background.meshPreset === m.id
                          ? 'border-zinc-400 ring-1 ring-zinc-400'
                          : 'border-[#1e2230] hover:border-zinc-600'
                      }`}
                      style={{ background: m.css }}
                    >
                      <span className="text-xs font-semibold text-white drop-shadow-sm z-10">{m.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Pattern Overlays */}
            <div className="space-y-2">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 block">
                Pattern Overlay
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {[
                  { id: 'none', name: 'None' },
                  { id: 'dots', name: 'Dots' },
                  { id: 'grid', name: 'Grid' },
                  { id: 'blueprint', name: 'Blue' },
                  { id: 'waves', name: 'Waves' },
                ].map((pat) => (
                  <button
                    key={pat.id}
                    onClick={() =>
                      updateConfig((p) => ({
                        ...p,
                        background: { ...p.background, patternType: pat.id as any },
                      }))
                    }
                    className={`py-1.5 px-1 rounded-lg border text-center text-xs transition-colors ${
                      config.background.patternType === pat.id
                        ? 'border-zinc-500 bg-zinc-800 text-white font-medium shadow-xs'
                        : 'border-[#1e2230] bg-[#12141c] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    {pat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Canvas Padding & Radius */}
            <div className="space-y-3 p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400">Canvas Inset Padding</span>
                  <span className="text-zinc-300 font-mono text-[11px]">{config.padding}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="120"
                  value={config.padding}
                  onChange={(e) =>
                    updateConfig((p) => ({ ...p, padding: Number(e.target.value) }))
                  }
                  className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400">Canvas Corner Radius</span>
                  <span className="text-zinc-300 font-mono text-[11px]">{config.canvasRadius}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="40"
                  value={config.canvasRadius}
                  onChange={(e) =>
                    updateConfig((p) => ({ ...p, canvasRadius: Number(e.target.value) }))
                  }
                  className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: SHADOWS & LIGHTING */}
        {/* ========================================================================= */}
        {activeTab === 'shadow' && (
          <div className="space-y-5">
            <ShadowControlSection
              config={config}
              updateConfig={updateConfig}
            />
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: SCREENSHOTS & IMAGE FRAMING */}
        {/* ========================================================================= */}
        {activeTab === 'images' && (
          <div className="space-y-5">
            {/* Slot Switcher (Primary / Secondary) */}
            <div className="flex p-1 bg-[#0a0c11] rounded-lg border border-[#1e2230]">
              <button
                id="slot-primary-btn"
                onClick={() => setActiveImageSlot('primary')}
                className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  activeImageSlot === 'primary'
                    ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Screen 1 {config.layout === 'dual-overlap' && '(Dark)'}
              </button>
              <button
                id="slot-secondary-btn"
                onClick={() => setActiveImageSlot('secondary')}
                className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  activeImageSlot === 'secondary'
                    ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Screen 2 {config.layout === 'dual-overlap' && '(Light)'}
              </button>
            </div>

            {/* Image Upload Trigger */}
            <div className="space-y-2">
              <input
                ref={primaryInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileUpload(e, 'primary')}
              />
              <input
                ref={secondaryInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileUpload(e, 'secondary')}
              />

              <div
                onClick={() => {
                  if (activeImageSlot === 'primary') {
                    primaryInputRef.current?.click();
                  } else {
                    secondaryInputRef.current?.click();
                  }
                }}
                className="border border-dashed border-[#24293a] hover:border-zinc-500 rounded-xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-[#12141c] hover:bg-[#161824] group"
              >
                <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-300 flex items-center justify-center mb-2.5 transition-transform">
                  <Upload className="w-4 h-4" />
                </div>
                <div className="text-xs font-semibold text-zinc-200">
                  Upload {activeImageSlot === 'primary' ? 'Screen 1' : 'Screen 2'}
                </div>
                <div className="text-[11px] text-zinc-500 mt-0.5">
                  PNG, JPG, WebP, SVG from device
                </div>
              </div>
            </div>

            {/* Preset Samples Selector */}
            {config.layout === 'multi-screen-grid' && (
              <div className="space-y-2.5 p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-300">Multi-Screen Slots</span>
                  <button
                    type="button"
                    disabled={(config.images.screens?.length ?? 0) >= 8}
                    onClick={() =>
                      updateConfig((p) => ({
                        ...p,
                        images: {
                          ...p.images,
                          screens: [
                            ...ensureMultiScreens(p.images.screens),
                            p.images.primary,
                          ].slice(0, 8),
                        },
                      }))
                    }
                    className="px-2 py-1 rounded-md bg-zinc-800 text-[10px] font-semibold text-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Add screen
                  </button>
                </div>
                <div className="text-[10px] text-zinc-500">{config.images.screens?.length ?? 0} / 8 screens</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {Array.from({ length: 8 }, (_, index) => {
                    const screen = config.images.screens?.[index];
                    const canDeleteScreen = (config.images.screens?.length ?? 0) > 1 && index < (config.images.screens?.length ?? 0);
                    return (
                      <button
                        key={`multi-slot-${index}`}
                        type="button"
                        onClick={() => multiScreenInputRefs.current[index]?.click()}
                        className="relative min-w-0 p-1.5 rounded-lg border border-[#1e2230] bg-[#0a0c11] hover:border-zinc-600 text-left transition-colors"
                      >
                        <input
                          ref={(element) => {
                            multiScreenInputRefs.current[index] = element;
                          }}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              const result = event.target?.result as string;
                              updateConfig((p) => {
                                const fallback = p.images.screens?.[index] || (index % 2 === 0 ? p.images.primary : p.images.secondary);
                                const screens = ensureMultiScreens(p.images.screens);
                                screens[index] = { ...fallback, url: result, name: file.name };
                                return { ...p, images: { ...p.images, screens } };
                              });
                            };
                            reader.readAsDataURL(file);
                            e.currentTarget.value = '';
                          }}
                        />
                        <div className="h-12 rounded-md overflow-hidden border border-white/5 bg-[#141722]">
                          {screen ? (
                            <img src={screen.url} alt={`Screen ${index + 1}`} className="w-full h-full object-cover" />
                          ) : (
                            <div className="h-full flex items-center justify-center text-zinc-600 text-[10px]">Empty</div>
                          )}
                        </div>
                        {screen && (
                          <button
                            type="button"
                            disabled={!canDeleteScreen}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              updateConfig((p) => {
                                const currentScreens = p.images.screens ?? [];
                                if (currentScreens.length <= 1 || index >= currentScreens.length) return p;
                                const nextScreens = currentScreens.filter((_, slotIndex) => slotIndex !== index);
                                return {
                                  ...p,
                                  images: {
                                    ...p.images,
                                    screens: nextScreens,
                                  },
                                };
                              });
                            }}
                            className="absolute top-2 right-2 z-20 w-5 h-5 rounded-md bg-black/60 border border-white/20 flex items-center justify-center text-zinc-200 hover:text-white hover:bg-black/80 disabled:opacity-30 disabled:cursor-not-allowed"
                            title="Delete screen"
                            aria-label={`Delete screen ${index + 1}`}
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                        <span className="block mt-1 text-[10px] text-zinc-400 truncate">Screen {index + 1}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Preset Samples Selector */}
            <div className="space-y-2">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 block">
                Sample Screenshots
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {SAMPLE_PRESETS.map((sample) => (
                  <button
                    key={sample.id}
                    onClick={() => {
                      updateConfig((p) => ({
                        ...p,
                        images: {
                          ...p.images,
                          [activeImageSlot]: {
                            ...p.images[activeImageSlot],
                            url: sample.url,
                            name: sample.name,
                          },
                        },
                      }));
                    }}
                    className="p-1.5 rounded-lg border border-[#1e2230] bg-[#12141c] hover:border-zinc-600 text-left transition-colors group"
                  >
                    <div className="h-12 rounded-md overflow-hidden bg-[#0a0c11] border border-white/5 mb-1.5">
                      <img src={sample.url} alt={sample.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="text-xs font-medium text-zinc-300 group-hover:text-white truncate">
                      {sample.name}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Image Positioning, Scale & Object Fit */}
            {(() => {
              const currentSlot = config.images[activeImageSlot];
              const updateSlot = (slotUpdater: (s: ImageSlot) => ImageSlot) => {
                updateConfig((p) => ({
                  ...p,
                  images: {
                    ...p.images,
                    [activeImageSlot]: slotUpdater(p.images[activeImageSlot]),
                  },
                }));
              };

              return (
                <div className="space-y-3 p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-300">Screen Framing & Scale</span>
                    <button
                      onClick={() =>
                        updateSlot((s) => ({
                          ...s,
                          scale: 1,
                          offsetX: 0,
                          offsetY: 0,
                        }))
                      }
                      className="text-[10px] text-zinc-500 hover:text-zinc-300"
                    >
                      Reset
                    </button>
                  </div>

                  {/* Object fit */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-400">Fit Mode</span>
                    <div className="flex gap-1">
                      {(['cover', 'contain', 'fill'] as const).map((fit) => (
                        <button
                          key={fit}
                          onClick={() => updateSlot((s) => ({ ...s, objectFit: fit }))}
                          className={`px-2 py-0.5 rounded text-[11px] capitalize transition-colors ${
                            currentSlot.objectFit === fit
                              ? 'bg-zinc-800 text-white font-semibold border border-zinc-600'
                              : 'bg-[#0a0c11] text-zinc-400 hover:bg-zinc-800 border border-[#1e2230]'
                          }`}
                        >
                          {fit}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Scale */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-zinc-400">Zoom / Scale</span>
                      <span className="text-zinc-300 font-mono text-[11px]">{Math.round(currentSlot.scale * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="2"
                      step="0.05"
                      value={currentSlot.scale}
                      onChange={(e) =>
                        updateSlot((s) => ({
                          ...s,
                          scale: Number(e.target.value),
                        }))
                      }
                      className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                    />
                  </div>

                  {/* Offset X & Y */}
                  <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#1e2230]">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-zinc-400">Pan X</span>
                        <span className="text-zinc-300 font-mono text-[11px]">{currentSlot.offsetX}px</span>
                      </div>
                      <input
                        type="range"
                        min="-100"
                        max="100"
                        value={currentSlot.offsetX}
                        onChange={(e) =>
                          updateSlot((s) => ({
                            ...s,
                            offsetX: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-zinc-400">Pan Y</span>
                        <span className="text-zinc-300 font-mono text-[11px]">{currentSlot.offsetY}px</span>
                      </div>
                      <input
                        type="range"
                        min="-100"
                        max="100"
                        value={currentSlot.offsetY}
                        onChange={(e) =>
                          updateSlot((s) => ({
                            ...s,
                            offsetY: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 6: DEDICATED COLOR FILTERS */}
        {/* ========================================================================= */}
        {activeTab === 'filters' && (
          <div className="space-y-5">
            <ColorFilterSection
              config={config}
              activeImageSlot={activeImageSlot}
              setActiveImageSlot={setActiveImageSlot}
              updateConfig={updateConfig}
            />
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 7: TEXT & HEADINGS */}
        {/* ========================================================================= */}
        {activeTab === 'text' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
              <div>
                <span className="text-xs font-semibold text-zinc-200 block">Text Header Banner</span>
                <span className="text-[11px] text-zinc-500">Show title & tag badge on mockup</span>
              </div>
              <input
                type="checkbox"
                checked={config.textOverlay.enabled}
                onChange={(e) =>
                  updateConfig((p) => ({
                    ...p,
                    textOverlay: { ...p.textOverlay, enabled: e.target.checked },
                  }))
                }
                className="w-4 h-4 accent-zinc-200 rounded cursor-pointer"
              />
            </div>

            {config.textOverlay.enabled && (
              <div className="space-y-3 p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
                {/* Badge Tag */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-medium text-zinc-400 block">Tag / Badge</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={config.textOverlay.badgeText}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          textOverlay: { ...p.textOverlay, badgeText: e.target.value },
                        }))
                      }
                      placeholder="PRODUCT LAUNCH"
                      className="flex-1 px-3 py-1.5 rounded-lg bg-[#0a0c11] border border-[#1e2230] text-xs text-zinc-200 focus:outline-hidden focus:border-zinc-500"
                    />
                    <input
                      type="color"
                      value={config.textOverlay.badgeColor}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          textOverlay: { ...p.textOverlay, badgeColor: e.target.value },
                        }))
                      }
                      className="w-7 h-7 rounded cursor-pointer bg-transparent border-0"
                    />
                  </div>
                </div>

                {/* Title */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-medium text-zinc-400 block">Main Headline</span>
                  <input
                    type="text"
                    value={config.textOverlay.title}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        textOverlay: { ...p.textOverlay, title: e.target.value },
                      }))
                    }
                    placeholder="Showcase your design effortlessly"
                    className="w-full px-3 py-1.5 rounded-lg bg-[#0a0c11] border border-[#1e2230] text-xs text-zinc-200 focus:outline-hidden focus:border-zinc-500 font-semibold"
                  />
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-zinc-400">Size</span>
                    <div className="flex gap-1">
                      {(['sm', 'md', 'lg', 'xl'] as const).map((sz) => (
                        <button
                          key={sz}
                          onClick={() =>
                            updateConfig((p) => ({
                              ...p,
                              textOverlay: { ...p.textOverlay, titleSize: sz },
                            }))
                          }
                          className={`px-2 py-0.5 rounded text-[10px] uppercase font-medium ${
                            config.textOverlay.titleSize === sz
                              ? 'bg-zinc-800 text-white font-semibold border border-zinc-600'
                              : 'bg-[#0a0c11] text-zinc-400 border border-[#1e2230]'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Subtitle */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-medium text-zinc-400 block">Description</span>
                  <textarea
                    value={config.textOverlay.subtitle}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        textOverlay: { ...p.textOverlay, subtitle: e.target.value },
                      }))
                    }
                    rows={2}
                    placeholder="Capture attention with clean presentation..."
                    className="w-full px-3 py-1.5 rounded-lg bg-[#0a0c11] border border-[#1e2230] text-xs text-zinc-200 focus:outline-hidden focus:border-zinc-500 resize-none"
                  />
                </div>

                {/* Alignment */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-zinc-400">Align</span>
                  <div className="flex gap-1">
                    {(['left', 'center', 'right'] as const).map((align) => (
                      <button
                        key={align}
                        onClick={() =>
                          updateConfig((p) => ({
                            ...p,
                            textOverlay: { ...p.textOverlay, alignment: align },
                          }))
                        }
                        className={`px-2 py-0.5 rounded text-xs capitalize ${
                          config.textOverlay.alignment === align
                            ? 'bg-zinc-800 text-white font-semibold border border-zinc-600'
                            : 'bg-[#0a0c11] text-zinc-400 border border-[#1e2230]'
                        }`}
                      >
                        {align}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Watermark Section */}
            <div className="p-3 rounded-xl bg-[#12141c] border border-[#1e2230] space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-medium text-zinc-300 block">Watermark Tag</span>
                  <span className="text-[10px] text-zinc-500">Footer brand credit</span>
                </div>
                <input
                  type="checkbox"
                  checked={config.textOverlay.showWatermark}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      textOverlay: { ...p.textOverlay, showWatermark: e.target.checked },
                    }))
                  }
                  className="w-4 h-4 accent-zinc-200 rounded cursor-pointer"
                />
              </div>

              {config.textOverlay.showWatermark && (
                <input
                  type="text"
                  value={config.textOverlay.watermark}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      textOverlay: { ...p.textOverlay, watermark: e.target.value },
                    }))
                  }
                  placeholder="Made with Framely"
                  className="w-full px-3 py-1.5 rounded-lg bg-[#0a0c11] border border-[#1e2230] text-xs text-zinc-200 focus:outline-hidden focus:border-zinc-500"
                />
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 8: TEMPLATES GALLERY */}
        {/* ========================================================================= */}
        {activeTab === 'templates' && (
          <div className="space-y-3">
            <div className="text-xs text-zinc-400 leading-relaxed">
              Pilih template siap pakai untuk memulai dengan cepat.
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {TEMPLATE_PRESETS.map((tmpl) => (
                <button
                  key={tmpl.id}
                  id={`template-card-${tmpl.id}`}
                  onClick={() => onApplyTemplate(tmpl.id)}
                  className="p-2.5 rounded-xl border border-[#1e2230] bg-[#12141c] hover:border-zinc-600 text-left transition-colors group relative overflow-hidden"
                >
                  <div
                    className={`h-16 w-full rounded-lg mb-2 bg-linear-to-br ${tmpl.thumbnailGradient} flex items-center justify-center p-2 relative shadow-inner`}
                  >
                    {tmpl.badge && (
                      <span className="absolute top-1.5 right-1.5 bg-black/60 backdrop-blur-md px-1.5 py-0.5 rounded text-[9px] font-semibold text-white border border-white/10">
                        {tmpl.badge}
                      </span>
                    )}
                    <div className="w-12 h-8 bg-white/20 backdrop-blur-xs rounded border border-white/30 flex items-center justify-center">
                      <Sparkles className="w-3.5 h-3.5 text-white" />
                    </div>
                  </div>

                  <div className="font-semibold text-xs text-zinc-200 group-hover:text-white transition-colors">
                    {tmpl.name}
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-0.5 line-clamp-2">
                    {tmpl.description}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

