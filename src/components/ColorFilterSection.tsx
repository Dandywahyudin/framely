import React, { useState } from 'react';
import { MockupConfig, ImageSlot, ImageFilters, ColorFilterPreset } from '../types';
import { COLOR_FILTER_PRESETS, FilterPresetItem } from '../constants/colorFilters';
import {
  Wand2,
  Sliders,
  RotateCcw,
  Check,
  Sparkles,
  Sun,
  Contrast,
  Palette,
  Eye,
  Flame,
  Copy,
  ChevronRight,
  Layers,
} from 'lucide-react';

interface ColorFilterSectionProps {
  config: MockupConfig;
  activeImageSlot: 'primary' | 'secondary';
  setActiveImageSlot: (slot: 'primary' | 'secondary') => void;
  updateConfig: (updater: (prev: MockupConfig) => MockupConfig) => void;
}

export const ColorFilterSection: React.FC<ColorFilterSectionProps> = ({
  config,
  activeImageSlot,
  setActiveImageSlot,
  updateConfig,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [applyToBoth, setApplyToBoth] = useState<boolean>(false);
  const [showAdvancedSliders, setShowAdvancedSliders] = useState<boolean>(true);

  const isDualLayout = config.layout !== 'single';
  const currentSlot = config.images[activeImageSlot];
  const currentFilters = currentSlot.filters;

  // Helper to update filters for active slot or both slots
  const updateFilters = (filterUpdater: (prevFilters: ImageFilters) => ImageFilters) => {
    updateConfig((prev) => {
      if (applyToBoth) {
        return {
          ...prev,
          images: {
            ...prev.images,
            primary: {
              ...prev.images.primary,
              filters: filterUpdater(prev.images.primary.filters),
            },
            secondary: {
              ...prev.images.secondary,
              filters: filterUpdater(prev.images.secondary.filters),
            },
          },
        };
      } else {
        return {
          ...prev,
          images: {
            ...prev.images,
            [activeImageSlot]: {
              ...prev.images[activeImageSlot],
              filters: filterUpdater(prev.images[activeImageSlot].filters),
            },
          },
        };
      }
    });
  };

  // Apply a preset directly
  const handleApplyPreset = (presetItem: FilterPresetItem) => {
    updateFilters((prev) => ({
      ...prev,
      preset: presetItem.id,
      brightness: presetItem.filters.brightness ?? 100,
      contrast: presetItem.filters.contrast ?? 100,
      saturation: presetItem.filters.saturation ?? 100,
      sepia: presetItem.filters.sepia ?? 0,
      blur: presetItem.filters.blur ?? 0,
      hueRotate: presetItem.filters.hueRotate ?? 0,
      grayscale: presetItem.filters.grayscale ?? false,
      invert: presetItem.filters.invert ?? false,
    }));
  };

  // Reset filter to original
  const handleResetFilters = () => {
    updateFilters(() => ({
      preset: 'none',
      brightness: 100,
      contrast: 100,
      saturation: 100,
      sepia: 0,
      blur: 0,
      hueRotate: 0,
      grayscale: false,
      invert: false,
    }));
  };

  // Copy filter from active slot to the other slot
  const handleCopyFilterToOther = () => {
    const targetSlot = activeImageSlot === 'primary' ? 'secondary' : 'primary';
    updateConfig((prev) => ({
      ...prev,
      images: {
        ...prev.images,
        [targetSlot]: {
          ...prev.images[targetSlot],
          filters: { ...prev.images[activeImageSlot].filters },
        },
      },
    }));
  };

  // Categories list
  const categories = ['All', 'Popular', 'Stylized', 'Color Grade', 'Special FX'];
  const filteredPresets = selectedCategory === 'All'
    ? COLOR_FILTER_PRESETS
    : COLOR_FILTER_PRESETS.filter((p) => p.category === selectedCategory);

  return (
    <div id="color-filter-section-container" className="space-y-5">
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
            <Wand2 className="w-3.5 h-3.5 text-zinc-400" />
            <span>Image Color Grading</span>
          </h3>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Adjust visual tones, contrast, and color balance
          </p>
        </div>

        <button
          onClick={handleResetFilters}
          className="text-[11px] text-zinc-400 hover:text-white flex items-center gap-1 transition-colors px-2 py-1 rounded-md bg-zinc-900 border border-zinc-800 hover:bg-zinc-800"
          title="Reset to Original Colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Target Screen Selector & Dual Sync */}
      {isDualLayout && (
        <div className="p-3 rounded-xl bg-[#12141c] border border-[#1e2230] space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-400 font-medium">Target Screen:</span>
            <label className="flex items-center gap-1.5 cursor-pointer select-none text-[11px] text-zinc-400 hover:text-zinc-200">
              <input
                type="checkbox"
                checked={applyToBoth}
                onChange={(e) => setApplyToBoth(e.target.checked)}
                className="w-3.5 h-3.5 accent-zinc-200 rounded cursor-pointer"
              />
              <span>Sync to both screens</span>
            </label>
          </div>

          <div className="flex p-1 bg-[#0a0c11] rounded-lg border border-[#1e2230]">
            <button
              onClick={() => setActiveImageSlot('primary')}
              className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${
                activeImageSlot === 'primary'
                  ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Primary Screen {config.layout === 'dual-overlap' && '(Dark)'}
            </button>
            <button
              onClick={() => setActiveImageSlot('secondary')}
              className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${
                activeImageSlot === 'secondary'
                  ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Secondary Screen {config.layout === 'dual-overlap' && '(Light)'}
            </button>
          </div>

          {!applyToBoth && (
            <div className="flex justify-end">
              <button
                onClick={handleCopyFilterToOther}
                className="text-[10px] text-zinc-500 hover:text-zinc-300 flex items-center gap-1 transition-colors"
              >
                <Copy className="w-3 h-3" />
                <span>Copy style to {activeImageSlot === 'primary' ? 'Secondary' : 'Primary'}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Category Pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-zinc-800 text-white font-semibold border border-zinc-700'
                : 'bg-[#12141c] text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 border border-[#1e2230]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filter Presets Grid */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span className="font-semibold uppercase tracking-wider text-[10px] text-zinc-500">Grading Presets</span>
          <span className="text-[11px] text-zinc-500 font-mono">{filteredPresets.length} presets</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {filteredPresets.map((preset) => {
            const isActive = currentFilters.preset === preset.id;
            return (
              <button
                key={preset.id}
                id={`filter-preset-${preset.id}`}
                onClick={() => handleApplyPreset(preset)}
                className={`p-2 rounded-xl border text-left transition-colors relative overflow-hidden group ${
                  isActive
                    ? 'border-zinc-500 bg-[#161922] ring-1 ring-zinc-500 text-white shadow-xs'
                    : 'border-[#1e2230] bg-[#12141c] text-zinc-300 hover:border-zinc-700 hover:bg-[#161823]'
                }`}
              >
                {/* Visual Thumbnail Bar */}
                <div
                  className="h-9 rounded-lg w-full mb-1.5 relative overflow-hidden border border-white/10 flex items-center justify-center"
                  style={{ background: preset.previewBg }}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                  
                  {preset.badge && (
                    <span className="absolute top-1 right-1 text-[8px] font-semibold uppercase tracking-wider bg-black/70 text-zinc-200 px-1 py-0.2 rounded">
                      {preset.badge}
                    </span>
                  )}

                  {isActive && (
                    <div className="w-5 h-5 rounded-full bg-white text-zinc-950 flex items-center justify-center shadow-xs relative z-10">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>

                {/* Preset Info */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-tight truncate group-hover:text-white transition-colors">
                    {preset.name}
                  </span>
                </div>
                <p className="text-[10px] text-zinc-500 line-clamp-1 mt-0.5">
                  {preset.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Filter One-Click Toggles */}
      <div className="p-3 rounded-xl bg-[#12141c] border border-[#1e2230] space-y-2">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 block">
          Quick Modes
        </span>

        <div className="grid grid-cols-2 gap-2">
          {/* Grayscale Toggle */}
          <button
            onClick={() =>
              updateFilters((prev) => ({
                ...prev,
                grayscale: !prev.grayscale,
                preset: !prev.grayscale ? 'grayscale' : 'none',
                saturation: !prev.grayscale ? 0 : 100,
              }))
            }
            className={`py-1.5 px-2.5 rounded-lg border text-xs font-medium flex items-center justify-between transition-colors ${
              currentFilters.grayscale
                ? 'border-zinc-500 bg-zinc-800 text-white shadow-xs'
                : 'border-[#1e2230] bg-[#0a0c11] text-zinc-400 hover:border-zinc-700'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-zinc-400" />
              <span>Monochrome</span>
            </div>
            {currentFilters.grayscale && <Check className="w-3 h-3 text-white" />}
          </button>

          {/* Invert Toggle */}
          <button
            onClick={() =>
              updateFilters((prev) => ({
                ...prev,
                invert: !prev.invert,
                preset: !prev.invert ? 'invert' : 'none',
              }))
            }
            className={`py-1.5 px-2.5 rounded-lg border text-xs font-medium flex items-center justify-between transition-colors ${
              currentFilters.invert
                ? 'border-zinc-500 bg-zinc-800 text-white shadow-xs'
                : 'border-[#1e2230] bg-[#0a0c11] text-zinc-400 hover:border-zinc-700'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-zinc-300" />
              <span>Invert</span>
            </div>
            {currentFilters.invert && <Check className="w-3 h-3 text-white" />}
          </button>
        </div>
      </div>

      {/* Advanced Fine-Tuning Sliders Accordion */}
      <div className="space-y-3 p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-xs font-semibold text-zinc-200">Custom Sliders & Fine Tuning</span>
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
            {/* Sepia Tone Slider */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-zinc-400">Sepia Warmth</span>
                <span className="text-zinc-300 font-mono text-[11px]">{currentFilters.sepia ?? 0}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={currentFilters.sepia ?? 0}
                onChange={(e) =>
                  updateFilters((prev) => ({
                    ...prev,
                    sepia: Number(e.target.value),
                    preset: undefined,
                  }))
                }
                className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
              />
            </div>

            {/* High Contrast Slider (50% to 200%) */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-zinc-400">Contrast</span>
                <span className="text-zinc-300 font-mono text-[11px]">{currentFilters.contrast}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="200"
                value={currentFilters.contrast}
                onChange={(e) =>
                  updateFilters((prev) => ({
                    ...prev,
                    contrast: Number(e.target.value),
                    preset: undefined,
                  }))
                }
                className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
              />
            </div>

            {/* Brightness */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-zinc-400">Brightness</span>
                <span className="text-zinc-300 font-mono text-[11px]">{currentFilters.brightness}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="150"
                value={currentFilters.brightness}
                onChange={(e) =>
                  updateFilters((prev) => ({
                    ...prev,
                    brightness: Number(e.target.value),
                    preset: undefined,
                  }))
                }
                className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
              />
            </div>

            {/* Saturation */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-zinc-400">Saturation</span>
                <span className="text-zinc-300 font-mono text-[11px]">{currentFilters.saturation}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="200"
                value={currentFilters.saturation}
                onChange={(e) =>
                  updateFilters((prev) => ({
                    ...prev,
                    saturation: Number(e.target.value),
                    grayscale: Number(e.target.value) === 0 ? true : prev.grayscale,
                    preset: undefined,
                  }))
                }
                className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
              />
            </div>

            {/* Hue Shift / Tint */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-zinc-400">Hue Shift</span>
                <span className="text-zinc-300 font-mono text-[11px]">{currentFilters.hueRotate}°</span>
              </div>
              <input
                type="range"
                min="-180"
                max="180"
                value={currentFilters.hueRotate}
                onChange={(e) =>
                  updateFilters((prev) => ({
                    ...prev,
                    hueRotate: Number(e.target.value),
                    preset: undefined,
                  }))
                }
                className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
              />
            </div>

            {/* Blur */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-zinc-400">Soft Focus Blur</span>
                <span className="text-zinc-300 font-mono text-[11px]">{currentFilters.blur}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="15"
                value={currentFilters.blur}
                onChange={(e) =>
                  updateFilters((prev) => ({
                    ...prev,
                    blur: Number(e.target.value),
                    preset: undefined,
                  }))
                }
                className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
