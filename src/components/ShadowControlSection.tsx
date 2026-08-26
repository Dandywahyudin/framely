import React, { useState } from 'react';
import { MockupConfig, ShadowPreset } from '../types';
import { SHADOW_PRESET_ITEMS, SHADOW_COLOR_SWATCHES, ShadowPresetItem } from '../constants/shadowPresets';
import {
  Sun,
  Moon,
  Sparkles,
  Sliders,
  RotateCcw,
  Check,
  Zap,
  Layers,
  Flame,
  Maximize2,
  Minimize2,
  Compass,
  Palette,
} from 'lucide-react';

const HEX_COLOR_REGEX = /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/;

interface ShadowControlSectionProps {
  config: MockupConfig;
  updateConfig: (updater: (prev: MockupConfig) => MockupConfig) => void;
}

export const ShadowControlSection: React.FC<ShadowControlSectionProps> = ({
  config,
  updateConfig,
}) => {
  const [showAdvancedSliders, setShowAdvancedSliders] = useState<boolean>(true);
  const [customColor, setCustomColor] = useState<string>(config.shadow.color || '#000000');

  const currentShadow = config.shadow;

  // Normalized current preset key
  const normalizedPreset: ShadowPreset = 
    currentShadow.preset === 'floating-3d' ? 'floating' :
    currentShadow.preset === 'colored-glow' ? 'neon' :
    currentShadow.preset === 'hard-retro' ? 'hard' :
    currentShadow.preset;

  const handleSelectPreset = (presetItem: ShadowPresetItem) => {
    updateConfig((prev) => ({
      ...prev,
      shadow: {
        ...prev.shadow,
        preset: presetItem.id,
        color: presetItem.values.color,
        opacity: presetItem.values.opacity,
        blur: presetItem.values.blur,
        spread: presetItem.values.spread,
        yOffset: presetItem.values.yOffset,
        xOffset: presetItem.values.xOffset ?? 0,
        glowColor: presetItem.values.glowColor,
      },
    }));
    setCustomColor(presetItem.values.color);
  };

  const handleColorChange = (newColor: string) => {
    setCustomColor(newColor);
    updateConfig((prev) => ({
      ...prev,
      shadow: {
        ...prev.shadow,
        color: newColor,
        glowColor: newColor,
      },
    }));
  };

  const handleResetShadow = () => {
    updateConfig((prev) => ({
      ...prev,
      shadow: {
        preset: 'floating',
        color: '#000000',
        opacity: 50,
        blur: 44,
        spread: -8,
        yOffset: 26,
        xOffset: 0,
      },
    }));
    setCustomColor('#000000');
  };

  // Directional lighting quick presets
  const handleLightDirection = (dir: 'center' | 'top-down' | 'bottom-right' | 'bottom-left') => {
    updateConfig((prev) => {
      let x = 0;
      let y = prev.shadow.yOffset || 20;

      if (dir === 'center') {
        x = 0;
        y = 0;
      } else if (dir === 'top-down') {
        x = 0;
        y = Math.abs(y) || 20;
      } else if (dir === 'bottom-right') {
        x = 16;
        y = 16;
      } else if (dir === 'bottom-left') {
        x = -16;
        y = 16;
      }

      return {
        ...prev,
        shadow: {
          ...prev.shadow,
          xOffset: x,
          yOffset: y,
        },
      };
    });
  };

  // Highlighted core 4 presets explicitly requested: Soft, Hard, Neon, Floating
  const corePresetIds: ShadowPreset[] = ['soft', 'hard', 'neon', 'floating'];
  const corePresets = SHADOW_PRESET_ITEMS.filter((item) => corePresetIds.includes(item.id));
  const otherPresets = SHADOW_PRESET_ITEMS.filter((item) => !corePresetIds.includes(item.id));

  return (
    <div id="shadow-controls-container" className="space-y-5">
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5 text-blue-400" />
            <span>Screenshot Shadow & Elevation</span>
          </h3>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Toggle preset lighting styles or fine-tune realistic 3D elevation
          </p>
        </div>

        <button
          onClick={handleResetShadow}
          className="text-[11px] text-zinc-400 hover:text-white flex items-center gap-1 transition-colors px-2 py-1 rounded bg-zinc-800/60 hover:bg-zinc-800"
          title="Reset Shadow to Floating 3D"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Featured Core Preset Styles (Soft, Hard, Neon, Floating) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span className="font-semibold uppercase tracking-wider text-[10px] text-zinc-400">
            Presets
          </span>
          <span className="text-[11px] text-zinc-500 font-mono">1-Click</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {corePresets.map((item) => {
            const isSelected = normalizedPreset === item.id;
            return (
              <button
                key={item.id}
                id={`shadow-preset-btn-${item.id}`}
                onClick={() => handleSelectPreset(item)}
                className={`p-2.5 rounded-xl border text-left transition-colors relative overflow-hidden group ${
                  isSelected
                    ? 'border-zinc-500 bg-[#161922] ring-1 ring-zinc-500 text-white shadow-xs'
                    : 'border-[#1e2230] bg-[#12141c] text-zinc-300 hover:border-zinc-700 hover:bg-[#161823]'
                }`}
              >
                {/* Visual Mini Frame with simulated shadow */}
                <div className="h-10 w-full rounded-lg bg-[#0a0c11] border border-white/5 flex items-center justify-center p-2 mb-2 relative overflow-hidden">
                  {/* Simulated Inner Card */}
                  <div
                    className="w-14 h-6 rounded-sm bg-zinc-800 border border-zinc-700/60 transition-transform group-hover:scale-105"
                    style={{
                      boxShadow: item.previewBoxShadow,
                    }}
                  />

                  {/* Badge */}
                  {item.badge && (
                    <span className="absolute top-1 right-1 text-[8px] font-semibold uppercase tracking-wider bg-zinc-900 text-zinc-400 border border-zinc-800 px-1 py-0.2 rounded">
                      {item.badge}
                    </span>
                  )}

                  {/* Active Check */}
                  {isSelected && (
                    <div className="absolute top-1 left-1 w-3.5 h-3.5 rounded-full bg-white text-zinc-950 flex items-center justify-center shadow-xs">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                  )}
                </div>

                {/* Name & Tagline */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-200 group-hover:text-white transition-colors">
                    {item.name}
                  </span>
                </div>
                <p className="text-[10px] text-zinc-500 line-clamp-1 mt-0.5">
                  {item.tagline}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Additional Presets (Medium, Deep Studio, None) */}
      <div className="space-y-1.5">
        <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 block">
          More Elevation Styles
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {otherPresets.map((item) => {
            const isSelected = normalizedPreset === item.id;
            return (
              <button
                key={item.id}
                id={`shadow-preset-btn-${item.id}`}
                onClick={() => handleSelectPreset(item)}
                className={`py-1.5 px-2 rounded-lg border text-center transition-colors ${
                  isSelected
                    ? 'border-zinc-500 bg-zinc-800 text-white font-medium shadow-xs'
                    : 'border-[#1e2230] bg-[#12141c] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                <div className="text-xs font-medium">{item.name}</div>
                {item.badge && <div className="text-[9px] text-zinc-500 mt-0.5">{item.badge}</div>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Lighting & Glow Color Palette */}
      {currentShadow.preset !== 'none' && (
        <div className="space-y-2 p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-zinc-400" />
              <span className="text-xs font-medium text-zinc-300">Shadow Tint Color</span>
            </div>
            <span className="text-[11px] font-mono text-zinc-500 uppercase">{currentShadow.color}</span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {SHADOW_COLOR_SWATCHES.map((swatch) => (
              <button
                key={swatch.hex}
                onClick={() => handleColorChange(swatch.hex)}
                className={`w-6 h-6 rounded-md border transition-transform hover:scale-105 relative ${
                  currentShadow.color.toLowerCase() === swatch.hex.toLowerCase()
                    ? 'ring-2 ring-white border-zinc-950'
                    : 'border-zinc-800'
                }`}
                style={{ backgroundColor: swatch.hex }}
                title={swatch.name}
              >
                {currentShadow.color.toLowerCase() === swatch.hex.toLowerCase() && (
                  <Check className="w-3 h-3 text-white absolute inset-0 m-auto stroke-[3] drop-shadow-sm" />
                )}
              </button>
            ))}

            {/* Custom Color Input */}
            <label className="w-6 h-6 rounded-md border border-zinc-800 overflow-hidden cursor-pointer flex items-center justify-center bg-zinc-900 hover:border-zinc-600 transition-colors" title="Pick Custom Color">
              <input
                type="color"
                value={currentShadow.color}
                onChange={(e) => handleColorChange(e.target.value)}
                className="opacity-0 absolute w-0 h-0 cursor-pointer"
              />
              <span className="text-[10px] font-bold text-zinc-400">+</span>
            </label>
          </div>

          <input
            key={`shadow-${currentShadow.color}`}
            type="text"
            defaultValue={currentShadow.color}
            placeholder="#000000"
            onBlur={(e) => {
              const value = e.target.value.trim();
              const normalized = value.startsWith('#') ? value : `#${value}`;
              if (HEX_COLOR_REGEX.test(normalized)) {
                handleColorChange(normalized);
              }
            }}
            onKeyDown={(e) => {
              if (e.key !== 'Enter') return;
              const value = (e.target as HTMLInputElement).value.trim();
              const normalized = value.startsWith('#') ? value : `#${value}`;
              if (HEX_COLOR_REGEX.test(normalized)) {
                handleColorChange(normalized);
              }
            }}
            className="w-full px-3 py-1.5 rounded-lg bg-[#0a0c11] border border-[#1e2230] text-xs font-mono text-zinc-200 uppercase"
          />
        </div>
      )}

      {/* Directional Lighting Angle Buttons */}
      {currentShadow.preset !== 'none' && (
        <div className="p-3 rounded-xl bg-[#12141c] border border-[#1e2230] space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-400 font-medium flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-zinc-400" />
              <span>Light Angle</span>
            </span>
            <span className="text-[10px] text-zinc-500">Direction</span>
          </div>

          <div className="grid grid-cols-4 gap-1">
            {[
              { id: 'top-down', label: 'Top', desc: 'Overhead' },
              { id: 'bottom-right', label: 'Right', desc: '45°' },
              { id: 'bottom-left', label: 'Left', desc: '-45°' },
              { id: 'center', label: 'Center', desc: 'Omni' },
            ].map((dir) => (
              <button
                key={dir.id}
                onClick={() => handleLightDirection(dir.id as any)}
                className="py-1.5 px-2 rounded-lg bg-[#0a0c11] border border-[#1e2230] hover:border-zinc-700 text-zinc-300 hover:text-white text-center transition-colors text-xs"
              >
                <div className="font-medium text-[11px]">{dir.label}</div>
                <div className="text-[9px] text-zinc-500">{dir.desc}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Advanced Fine-Tuning Sliders Accordion */}
      {currentShadow.preset !== 'none' && (
        <div className="space-y-3 p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-zinc-400" />
              <span className="text-xs font-semibold text-zinc-200">Shadow Precision Sliders</span>
            </div>

            <button
              onClick={() => setShowAdvancedSliders(!showAdvancedSliders)}
              className="text-[11px] text-zinc-400 hover:text-white font-medium"
            >
              {showAdvancedSliders ? 'Hide' : 'Expand'}
            </button>
          </div>

          {showAdvancedSliders && (
            <div className="space-y-3 pt-2 border-t border-[#1e2230]">
              {/* Opacity */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400">Opacity</span>
                  <span className="text-zinc-300 font-mono text-[11px]">{currentShadow.opacity}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={currentShadow.opacity}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      shadow: { ...prev.shadow, opacity: Number(e.target.value) },
                    }))
                  }
                  className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                />
              </div>

              {/* Blur Radius */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400">Blur Softness</span>
                  <span className="text-zinc-300 font-mono text-[11px]">{currentShadow.blur}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="90"
                  value={currentShadow.blur}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      shadow: { ...prev.shadow, blur: Number(e.target.value) },
                    }))
                  }
                  className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                />
              </div>

              {/* Elevation / Y-Offset */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400">Elevation (Y Axis)</span>
                  <span className="text-zinc-300 font-mono text-[11px]">{currentShadow.yOffset}px</span>
                </div>
                <input
                  type="range"
                  min="-30"
                  max="80"
                  value={currentShadow.yOffset}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      shadow: { ...prev.shadow, yOffset: Number(e.target.value) },
                    }))
                  }
                  className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                />
              </div>

              {/* Spread Radius */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400">Spread</span>
                  <span className="text-zinc-300 font-mono text-[11px]">{currentShadow.spread}px</span>
                </div>
                <input
                  type="range"
                  min="-20"
                  max="40"
                  value={currentShadow.spread}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      shadow: { ...prev.shadow, spread: Number(e.target.value) },
                    }))
                  }
                  className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
