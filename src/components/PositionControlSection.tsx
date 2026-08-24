import React, { useState, useRef, useEffect } from 'react';
import { MockupConfig, LayoutType } from '../types';
import {
  Move,
  RotateCcw,
  Maximize2,
  Minimize2,
  Crosshair,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Layers,
  Sparkles,
  Compass,
  Sliders,
  Grid,
} from 'lucide-react';

interface PositionControlSectionProps {
  config: MockupConfig;
  updateConfig: (updater: (prev: MockupConfig) => MockupConfig) => void;
  activeTarget?: 'global' | 'primary' | 'secondary' | 'text';
  setActiveTarget?: (target: 'global' | 'primary' | 'secondary' | 'text') => void;
}

export const PositionControlSection: React.FC<PositionControlSectionProps> = ({
  config,
  updateConfig,
  activeTarget: externalTarget,
  setActiveTarget: externalSetTarget,
}) => {
  const [internalTarget, setInternalTarget] = useState<'global' | 'primary' | 'secondary' | 'text'>('global');
  const activeTarget = externalTarget ?? internalTarget;
  const setActiveTarget = externalSetTarget ?? setInternalTarget;

  const isDualLayout = config.layout !== 'single';
  const hasTextOverlay = config.textOverlay.enabled;

  // Coordinate Pad Ref for dragging 2D joystick
  const padRef = useRef<HTMLDivElement>(null);
  const [isPadDragging, setIsPadDragging] = useState<boolean>(false);

  // Get current X and Y based on activeTarget
  const getCurrentOffsets = () => {
    if (activeTarget === 'global') {
      return {
        x: config.transform.offsetX ?? 0,
        y: config.transform.offsetY ?? 0,
      };
    }
    if (activeTarget === 'primary') {
      return {
        x: config.images.primary.frameOffsetX ?? 0,
        y: config.images.primary.frameOffsetY ?? 0,
      };
    }
    if (activeTarget === 'secondary') {
      return {
        x: config.images.secondary.frameOffsetX ?? 0,
        y: config.images.secondary.frameOffsetY ?? 0,
      };
    }
    if (activeTarget === 'text') {
      return {
        x: config.textOverlay.offsetX ?? 0,
        y: config.textOverlay.offsetY ?? 0,
      };
    }
    return { x: 0, y: 0 };
  };

  const { x: currentX, y: currentY } = getCurrentOffsets();

  // Update X and Y for the selected target
  const updateOffset = (newX: number, newY: number) => {
    updateConfig((prev) => {
      if (activeTarget === 'global') {
        return {
          ...prev,
          transform: {
            ...prev.transform,
            offsetX: newX,
            offsetY: newY,
          },
        };
      }
      if (activeTarget === 'primary') {
        return {
          ...prev,
          images: {
            ...prev.images,
            primary: {
              ...prev.images.primary,
              frameOffsetX: newX,
              frameOffsetY: newY,
            },
          },
        };
      }
      if (activeTarget === 'secondary') {
        return {
          ...prev,
          images: {
            ...prev.images,
            secondary: {
              ...prev.images.secondary,
              frameOffsetX: newX,
              frameOffsetY: newY,
            },
          },
        };
      }
      if (activeTarget === 'text') {
        return {
          ...prev,
          textOverlay: {
            ...prev.textOverlay,
            offsetX: newX,
            offsetY: newY,
          },
        };
      }
      return prev;
    });
  };

  // Nudge by delta
  const handleNudge = (deltaX: number, deltaY: number) => {
    updateOffset(currentX + deltaX, currentY + deltaY);
  };

  // Reset target position
  const handleResetPosition = () => {
    updateOffset(0, 0);
  };

  // Reset ALL positions
  const handleResetAllPositions = () => {
    updateConfig((prev) => ({
      ...prev,
      transform: {
        ...prev.transform,
        offsetX: 0,
        offsetY: 0,
      },
      images: {
        ...prev.images,
        primary: {
          ...prev.images.primary,
          frameOffsetX: 0,
          frameOffsetY: 0,
        },
        secondary: {
          ...prev.images.secondary,
          frameOffsetX: 0,
          frameOffsetY: 0,
        },
      },
      textOverlay: {
        ...prev.textOverlay,
        offsetX: 0,
        offsetY: 0,
      },
    }));
  };

  // Preset alignment grid (e.g. Center, Top-Left, etc.)
  const handleSnapAlign = (align: 'center' | 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right') => {
    let nx = 0;
    let ny = 0;
    const distance = 40;

    switch (align) {
      case 'center':
        nx = 0; ny = 0; break;
      case 'top':
        nx = 0; ny = -distance; break;
      case 'bottom':
        nx = 0; ny = distance; break;
      case 'left':
        nx = -distance; ny = 0; break;
      case 'right':
        nx = distance; ny = 0; break;
      case 'top-left':
        nx = -distance; ny = -distance; break;
      case 'top-right':
        nx = distance; ny = -distance; break;
      case 'bottom-left':
        nx = -distance; ny = distance; break;
      case 'bottom-right':
        nx = distance; ny = distance; break;
    }
    updateOffset(nx, ny);
  };

  // 2D Joypad interaction
  const handlePadInteraction = (clientX: number, clientY: number) => {
    if (!padRef.current) return;
    const rect = padRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const maxRadius = rect.width / 2;

    const diffX = clientX - centerX;
    const diffY = clientY - centerY;

    // Map pad coordinate (-maxRadius to +maxRadius) to offset (-120 to +120)
    const scale = 120 / maxRadius;
    const targetX = Math.round(Math.max(-120, Math.min(120, diffX * scale)));
    const targetY = Math.round(Math.max(-120, Math.min(120, diffY * scale)));

    updateOffset(targetX, targetY);
  };

  const handlePadMouseDown = (e: React.MouseEvent) => {
    setIsPadDragging(true);
    handlePadInteraction(e.clientX, e.clientY);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isPadDragging) return;
      handlePadInteraction(e.clientX, e.clientY);
    };

    const handleMouseUp = () => {
      setIsPadDragging(false);
    };

    if (isPadDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isPadDragging]);

  return (
    <div id="canvas-position-section" className="space-y-4">
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
            <Move className="w-3.5 h-3.5 text-zinc-400" />
            <span>Placement & Nudge</span>
          </h3>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Adjust 2D coordinates and canvas alignment
          </p>
        </div>

        <button
          onClick={handleResetAllPositions}
          className="text-[11px] text-zinc-400 hover:text-white flex items-center gap-1 transition-colors px-2 py-1 rounded-md bg-zinc-900 border border-zinc-800 hover:bg-zinc-800"
          title="Reset all positions to default center"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Target Element Selector */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-medium text-zinc-400 block">
          Target Layer
        </label>
        <div className="grid grid-cols-2 gap-1 p-1 bg-[#0d0e13] rounded-lg border border-[#1e2230]">
          <button
            onClick={() => setActiveTarget('global')}
            className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors flex items-center justify-center gap-1.5 ${
              activeTarget === 'global'
                ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Move className="w-3 h-3 text-zinc-400" />
            <span>Canvas</span>
          </button>

          <button
            onClick={() => setActiveTarget('primary')}
            className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors flex items-center justify-center gap-1.5 ${
              activeTarget === 'primary'
                ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Layers className="w-3 h-3 text-zinc-400" />
            <span>Screen 1</span>
          </button>

          {isDualLayout && (
            <button
              onClick={() => setActiveTarget('secondary')}
              className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors flex items-center justify-center gap-1.5 ${
                activeTarget === 'secondary'
                  ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Layers className="w-3 h-3 text-zinc-400" />
              <span>Screen 2</span>
            </button>
          )}

          {hasTextOverlay && (
            <button
              onClick={() => setActiveTarget('text')}
              className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors flex items-center justify-center gap-1.5 ${
                activeTarget === 'text'
                  ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Sparkles className="w-3 h-3 text-zinc-400" />
              <span>Text</span>
            </button>
          )}
        </div>
      </div>

      {/* 2D Interactive Trackpad & Nudge Pad */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
        {/* Interactive 2D Coordinate Pad */}
        <div className="flex flex-col items-center">
          <div className="flex items-center justify-between w-full text-xs text-zinc-400 mb-1.5">
            <span className="font-medium text-zinc-300">2D Coordinate Pad</span>
            <span className="font-mono text-[11px] text-zinc-300">
              {currentX > 0 ? `+${currentX}` : currentX}, {currentY > 0 ? `+${currentY}` : currentY}
            </span>
          </div>

          <div
            ref={padRef}
            onMouseDown={handlePadMouseDown}
            className="w-full h-28 rounded-lg bg-[#0a0c11] border border-[#1e2230] relative cursor-crosshair overflow-hidden shadow-inner flex items-center justify-center group"
          >
            {/* Grid crosshair lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e2230_1px,transparent_1px),linear-gradient(to_bottom,#1e2230_1px,transparent_1px)] bg-[size:14px_14px] opacity-40" />
            <div className="absolute w-full h-[1px] bg-[#262b3d]" />
            <div className="absolute h-full w-[1px] bg-[#262b3d]" />

            {/* Draggable position indicator thumb */}
            <div
              className="absolute w-4 h-4 -ml-2 -mt-2 rounded-full bg-white border border-zinc-900 shadow-md flex items-center justify-center pointer-events-none transition-transform"
              style={{
                left: `${50 + (currentX / 120) * 45}%`,
                top: `${50 + (currentY / 120) * 45}%`,
              }}
            >
              <div className="w-1 h-1 rounded-full bg-zinc-950" />
            </div>

            {/* Center snap point */}
            <div className="w-1.5 h-1.5 rounded-full bg-zinc-700 pointer-events-none" />
          </div>
          <span className="text-[10px] text-zinc-500 mt-1">
            Drag pointer to position
          </span>
        </div>

        {/* Nudge Direction Pad */}
        <div className="flex flex-col items-center justify-between">
          <div className="flex items-center justify-between w-full text-xs text-zinc-400 mb-1.5">
            <span className="font-medium text-zinc-300">Nudge Step (10px)</span>
            <button
              onClick={handleResetPosition}
              className="text-[10px] text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              Center (0,0)
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1 p-1.5 bg-[#0a0c11] rounded-lg border border-[#1e2230] w-full">
            <button
              onClick={() => handleSnapAlign('top-left')}
              className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-500 hover:text-zinc-200 text-center flex items-center justify-center transition-colors text-xs"
              title="Top Left"
            >
              ↖
            </button>
            <button
              onClick={() => handleNudge(0, -10)}
              className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-center flex items-center justify-center transition-colors text-xs"
              title="Nudge Up 10px"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => handleSnapAlign('top-right')}
              className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-500 hover:text-zinc-200 text-center flex items-center justify-center transition-colors text-xs"
              title="Top Right"
            >
              ↗
            </button>

            <button
              onClick={() => handleNudge(-10, 0)}
              className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-center flex items-center justify-center transition-colors text-xs"
              title="Nudge Left 10px"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleResetPosition}
              className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-center flex items-center justify-center transition-colors text-xs font-semibold"
              title="Center (0,0)"
            >
              <Crosshair className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => handleNudge(10, 0)}
              className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-center flex items-center justify-center transition-colors text-xs"
              title="Nudge Right 10px"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => handleSnapAlign('bottom-left')}
              className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-500 hover:text-zinc-200 text-center flex items-center justify-center transition-colors text-xs"
              title="Bottom Left"
            >
              ↙
            </button>
            <button
              onClick={() => handleNudge(0, 10)}
              className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-center flex items-center justify-center transition-colors text-xs"
              title="Nudge Down 10px"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => handleSnapAlign('bottom-right')}
              className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-500 hover:text-zinc-200 text-center flex items-center justify-center transition-colors text-xs"
              title="Bottom Right"
            >
              ↘
            </button>
          </div>
        </div>
      </div>

      {/* Numerical Sliders for Precision */}
      <div className="space-y-3 p-3 rounded-xl bg-[#12141c] border border-[#1e2230]">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 block">
          Offset Axes
        </span>

        {/* X Offset Slider */}
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-zinc-400">Horizontal (X)</span>
            <span className="text-zinc-300 font-mono text-[11px]">
              {currentX > 0 ? `+${currentX}` : currentX}px
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="-200"
              max="200"
              value={currentX}
              onChange={(e) => updateOffset(Number(e.target.value), currentY)}
              className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
            />
            <button
              onClick={() => updateOffset(0, currentY)}
              className="text-[10px] text-zinc-500 hover:text-zinc-300 px-1.5 py-0.5 rounded bg-zinc-800/80"
            >
              0
            </button>
          </div>
        </div>

        {/* Y Offset Slider */}
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-zinc-400">Vertical (Y)</span>
            <span className="text-zinc-300 font-mono text-[11px]">
              {currentY > 0 ? `+${currentY}` : currentY}px
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="-200"
              max="200"
              value={currentY}
              onChange={(e) => updateOffset(currentX, Number(e.target.value))}
              className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
            />
            <button
              onClick={() => updateOffset(currentX, 0)}
              className="text-[10px] text-zinc-500 hover:text-zinc-300 px-1.5 py-0.5 rounded bg-zinc-800/80"
            >
              0
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
