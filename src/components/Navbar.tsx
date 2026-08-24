import React, { useState } from 'react';
import { AspectRatioType, MockupConfig } from '../types';
import { copyMockupToClipboard } from '../utils/exportImage';
import { SOLID_PRESETS, GRADIENT_PRESETS } from '../constants/backgrounds';
import {
  Download,
  Copy,
  Check,
  Dices,
  ZoomIn,
  ZoomOut,
  Sparkles,
} from 'lucide-react';

interface NavbarProps {
  config: MockupConfig;
  onChange: (updatedConfig: MockupConfig) => void;
  onReset: () => void;
  onOpenExport: () => void;
  stageRef: React.RefObject<HTMLDivElement | null>;
  zoomLevel: number;
  setZoomLevel: React.Dispatch<React.SetStateAction<number>>;
}

export const Navbar: React.FC<NavbarProps> = ({
  config,
  onChange,
  onReset,
  onOpenExport,
  stageRef,
  zoomLevel,
  setZoomLevel,
}) => {
  const [copied, setCopied] = useState(false);
  const [isCopying, setIsCopying] = useState(false);

  const handleQuickCopy = async () => {
    if (!stageRef.current) return;
    try {
      setIsCopying(true);
      await copyMockupToClipboard(stageRef.current, 2);
      setIsCopying(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      setIsCopying(false);
      alert('Quick copy not supported in this browser. Please use Export button.');
    }
  };

  const handleRandomizeBackground = () => {
    const isGradient = Math.random() > 0.4;
    if (isGradient) {
      const randomGradient = GRADIENT_PRESETS[Math.floor(Math.random() * GRADIENT_PRESETS.length)];
      onChange({
        ...config,
        background: {
          ...config.background,
          type: 'gradient',
          gradientFrom: randomGradient.from,
          gradientVia: randomGradient.via,
          gradientTo: randomGradient.to,
          gradientAngle: randomGradient.angle,
        },
      });
    } else {
      const randomSolid = SOLID_PRESETS[Math.floor(Math.random() * SOLID_PRESETS.length)];
      onChange({
        ...config,
        background: {
          ...config.background,
          type: 'solid',
          solidColor: randomSolid.color,
        },
      });
    }
  };

  const aspectRatios: { id: AspectRatioType; label: string }[] = [
    { id: '16:9', label: '16:9' },
    { id: '4:3', label: '4:3' },
    { id: '1:1', label: '1:1' },
    { id: '3:2', label: '3:2' },
    { id: '1.91:1', label: 'Twitter' },
    { id: '9:16', label: 'Story' },
    { id: 'auto', label: 'Auto' },
  ];

  return (
    <header
      id="framely-navbar"
      className="h-14 bg-[#0d0e12] border-b border-[#1c1f2b] px-4 flex items-center justify-between shrink-0 select-none text-zinc-100 z-40"
    >
      {/* Brand Logo & Name */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-700/80 flex items-center justify-center shadow-xs">
            <span className="text-sm font-black tracking-tight text-white">F</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-sm tracking-tight text-zinc-100">Framely</span>
            <span className="text-[11px] text-zinc-500 font-medium hidden sm:inline">Studio</span>
          </div>
        </div>
      </div>

      {/* Center Controls: Aspect Ratio Bar & Zoom */}
      <div className="hidden md:flex items-center gap-1.5 bg-[#14161f] p-1 rounded-lg border border-[#222634]">
        <div className="flex items-center gap-0.5">
          {aspectRatios.map((item) => (
            <button
              key={item.id}
              id={`aspect-btn-${item.id}`}
              onClick={() => onChange({ ...config, aspectRatio: item.id })}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                config.aspectRatio === item.id
                  ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="h-3.5 w-px bg-zinc-800 mx-1" />

        {/* Zoom Controls */}
        <div className="flex items-center gap-0.5">
          <button
            onClick={() => setZoomLevel((z) => Math.max(0.4, Number((z - 0.1).toFixed(1))))}
            className="w-6 h-6 flex items-center justify-center rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-mono text-zinc-400 w-10 text-center select-none">
            {Math.round(zoomLevel * 100)}%
          </span>
          <button
            onClick={() => setZoomLevel((z) => Math.min(1.5, Number((z + 0.1).toFixed(1))))}
            className="w-6 h-6 flex items-center justify-center rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          {zoomLevel !== 1 && (
            <button
              onClick={() => setZoomLevel(1)}
              className="text-[10px] text-zinc-500 hover:text-zinc-300 px-1 py-0.5 ml-0.5 rounded hover:bg-zinc-800"
              title="Reset Zoom to 100%"
            >
              1:1
            </button>
          )}
        </div>
      </div>

      {/* Right Actions: Randomize, Copy, Export */}
      <div className="flex items-center gap-2">
        <button
          id="btn-random-bg"
          onClick={handleRandomizeBackground}
          className="h-8 px-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white transition-colors text-xs font-medium flex items-center gap-1.5"
          title="Randomize Background Color"
        >
          <Dices className="w-3.5 h-3.5 text-zinc-400" />
          <span className="hidden xl:inline">Shuffle</span>
        </button>

        <button
          id="btn-quick-copy"
          onClick={handleQuickCopy}
          disabled={isCopying}
          className="h-8 px-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 hover:text-white transition-colors text-xs font-medium flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-50"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-zinc-400" />
              <span className="hidden sm:inline">Copy</span>
            </>
          )}
        </button>

        <button
          id="btn-open-export"
          onClick={onOpenExport}
          className="h-8 px-3.5 rounded-lg bg-white hover:bg-zinc-100 text-zinc-950 font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-zinc-950" />
          <span>Export HD</span>
        </button>
      </div>
    </header>
  );
};
