import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ImageSlot, MockupConfig, LayoutType } from '../types';
import { DeviceFrame } from './DeviceFrame';
import { MESH_PRESETS } from '../constants/backgrounds';
import {
  Sparkles,
  Move,
  RotateCcw,
  Crosshair,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Layers,
  Check,
  MousePointer,
  Lock,
  Unlock,
} from 'lucide-react';

interface CanvasStageProps {
  config: MockupConfig;
  stageRef: React.RefObject<HTMLDivElement | null>;
  onImageDrop?: (file: File, targetSlot: 'primary' | 'secondary') => void;
  zoomLevel: number;
  updateConfig?: (updater: (prev: MockupConfig) => MockupConfig) => void;
}

type DragTarget = 'global' | 'primary' | 'secondary' | 'text' | `screen-${number}`;

export const CanvasStage: React.FC<CanvasStageProps> = ({
  config,
  stageRef,
  onImageDrop,
  zoomLevel,
  updateConfig,
}) => {
  const {
    aspectRatio,
    padding,
    canvasRadius,
    layout,
    frame,
    background,
    shadow,
    transform,
    images,
    textOverlay,
  } = config;

  // Interactive Drag & Drop / Freeform Positioning State
  const [dragModeEnabled, setDragModeEnabled] = useState<boolean>(true);
  const [activeTarget, setActiveTarget] = useState<DragTarget>('global');
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hoveredTarget, setHoveredTarget] = useState<DragTarget | null>(null);
  const [showDpad, setShowDpad] = useState<boolean>(false);

  const dragStartRef = useRef<{
    startX: number;
    startY: number;
    initialOffsetX: number;
    initialOffsetY: number;
    target: DragTarget;
  } | null>(null);

  const isDualLayout = layout !== 'single';
  const hasTextOverlay = textOverlay.enabled;
  const multiScreenSlots = images.screens?.slice(0, 8) ?? [];

  // Helper to get target offsets
  const getTargetOffsets = (target: DragTarget): { x: number; y: number } => {
    switch (target) {
      case 'global':
        return {
          x: transform.offsetX ?? 0,
          y: transform.offsetY ?? 0,
        };
      case 'primary':
        return {
          x: images.primary.frameOffsetX ?? 0,
          y: images.primary.frameOffsetY ?? 0,
        };
      case 'secondary':
        return {
          x: images.secondary.frameOffsetX ?? 0,
          y: images.secondary.frameOffsetY ?? 0,
        };
      default:
        if (target.startsWith('screen-')) {
          const index = Number(target.replace('screen-', ''));
          const screen = images.screens?.[index];
          return {
            x: screen?.frameOffsetX ?? 0,
            y: screen?.frameOffsetY ?? 0,
          };
        }
        return { x: 0, y: 0 };
      case 'text':
        return {
          x: textOverlay.offsetX ?? 0,
          y: textOverlay.offsetY ?? 0,
        };
    }
  };

  // Helper to update offset for specific target
  const setTargetOffset = useCallback(
    (target: DragTarget, newX: number, newY: number) => {
      if (!updateConfig) return;
      updateConfig((prev) => {
        if (target === 'global') {
          return {
            ...prev,
            transform: {
              ...prev.transform,
              offsetX: newX,
              offsetY: newY,
            },
          };
        }
        if (target === 'primary') {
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
        if (target === 'secondary') {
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
        if (target.startsWith('screen-')) {
          const index = Number(target.replace('screen-', ''));
          const screens = [...(prev.images.screens ?? [])];
          if (!screens[index]) return prev;
          screens[index] = {
            ...screens[index],
            frameOffsetX: newX,
            frameOffsetY: newY,
          };
          return {
            ...prev,
            images: { ...prev.images, screens },
          };
        }
        if (target === 'text') {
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
    },
    [updateConfig]
  );

  // Nudge by delta
  const handleNudge = (deltaX: number, deltaY: number) => {
    const cur = getTargetOffsets(activeTarget);
    setTargetOffset(activeTarget, cur.x + deltaX, cur.y + deltaY);
  };

  // Reset active target offset
  const handleResetActiveOffset = () => {
    setTargetOffset(activeTarget, 0, 0);
  };

  // Reset all offsets to center
  const handleResetAllOffsets = () => {
    if (!updateConfig) return;
    updateConfig((prev) => ({
      ...prev,
      transform: { ...prev.transform, offsetX: 0, offsetY: 0 },
      images: {
        ...prev.images,
        primary: { ...prev.images.primary, frameOffsetX: 0, frameOffsetY: 0 },
        secondary: { ...prev.images.secondary, frameOffsetX: 0, frameOffsetY: 0 },
      },
      textOverlay: { ...prev.textOverlay, offsetX: 0, offsetY: 0 },
    }));
  };

  // Start drag handler for elements
  const handleStartDrag = (e: React.MouseEvent | React.TouchEvent, target: DragTarget) => {
    if (!dragModeEnabled || !updateConfig) return;
    e.stopPropagation();

    // Prevent default touch scrolling
    if ('touches' in e && e.cancelable) {
      // touch event
    }

    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;

    const initial = getTargetOffsets(target);
    setActiveTarget(target);
    setIsDragging(true);

    dragStartRef.current = {
      startX: clientX,
      startY: clientY,
      initialOffsetX: initial.x,
      initialOffsetY: initial.y,
      target,
    };
  };

  // Global window mousemove & mouseup listeners during active drag
  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging || !dragStartRef.current || !updateConfig) return;

      const clientX = 'touches' in e ? (e as TouchEvent).touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? (e as TouchEvent).touches[0].clientY : (e as MouseEvent).clientY;

      const deltaX = (clientX - dragStartRef.current.startX) / (zoomLevel || 1);
      const deltaY = (clientY - dragStartRef.current.startY) / (zoomLevel || 1);

      const target = dragStartRef.current.target;
      const newX = Math.round(dragStartRef.current.initialOffsetX + deltaX);
      const newY = Math.round(dragStartRef.current.initialOffsetY + deltaY);

      setTargetOffset(target, newX, newY);
    };

    const handleEnd = () => {
      if (isDragging) {
        setIsDragging(false);
        dragStartRef.current = null;
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMove, { passive: true });
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchmove', handleMove, { passive: true });
      window.addEventListener('touchend', handleEnd);
      window.addEventListener('touchcancel', handleEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleEnd);
      window.removeEventListener('touchcancel', handleEnd);
    };
  }, [isDragging, zoomLevel, updateConfig, setTargetOffset]);

  // Aspect ratio classes and dimensions
  const getAspectRatioStyle = (): React.CSSProperties => {
    switch (aspectRatio) {
      case '16:9':
        return { aspectRatio: '16 / 9', width: '100%', maxWidth: '1080px' };
      case '4:3':
        return { aspectRatio: '4 / 3', width: '100%', maxWidth: '960px' };
      case '1:1':
        return { aspectRatio: '1 / 1', width: '100%', maxWidth: '820px' };
      case '9:16':
        return { aspectRatio: '9 / 16', width: '100%', maxWidth: '540px' };
      case '3:2':
        return { aspectRatio: '3 / 2', width: '100%', maxWidth: '980px' };
      case '1.91:1':
        return { aspectRatio: '1.91 / 1', width: '100%', maxWidth: '1100px' };
      case 'auto':
      default:
        return { minHeight: '560px', width: '100%', maxWidth: '1080px' };
    }
  };

  // Generate Background CSS style
  const getBackgroundStyle = (): React.CSSProperties => {
    if (background.type === 'transparent') {
      return {
        backgroundImage: `
          linear-gradient(45deg, #27272a 25%, transparent 25%), 
          linear-gradient(-45deg, #27272a 25%, transparent 25%), 
          linear-gradient(45deg, transparent 75%, #27272a 75%), 
          linear-gradient(-45deg, transparent 75%, #27272a 75%)
        `,
        backgroundSize: '20px 20px',
        backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
        backgroundColor: '#18181b',
      };
    }

    if (background.type === 'solid') {
      return {
        backgroundColor: background.solidColor,
      };
    }

    if (background.type === 'gradient') {
      if (background.gradientVia) {
        return {
          backgroundImage: `linear-gradient(${background.gradientAngle}deg, ${background.gradientFrom}, ${background.gradientVia}, ${background.gradientTo})`,
        };
      }
      return {
        backgroundImage: `linear-gradient(${background.gradientAngle}deg, ${background.gradientFrom}, ${background.gradientTo})`,
      };
    }

    if (background.type === 'mesh') {
      const foundMesh = MESH_PRESETS.find((m) => m.id === background.meshPreset);
      if (foundMesh) {
        return {
          background: foundMesh.css,
        };
      }
      return {
        background: MESH_PRESETS[0].css,
      };
    }

    return { backgroundColor: background.solidColor };
  };

  // Generate Shadow Style with rich aesthetic multi-pass layers
  const getBoxShadow = () => {
    if (shadow.preset === 'none' || shadow.opacity === 0) return 'none';

    const alpha = (shadow.opacity / 100).toFixed(2);
    const color = shadow.color || '#000000';
    const xOff = shadow.xOffset ?? 0;
    const yOff = shadow.yOffset ?? 20;
    const blur = shadow.blur ?? 30;
    const spread = shadow.spread ?? 0;

    let r = 0, g = 0, b = 0;
    if (color.startsWith('#')) {
      const hex = color.replace('#', '');
      const num = parseInt(hex.length === 3 ? hex.split('').map((x) => x + x).join('') : hex, 16);
      r = (num >> 16) & 255;
      g = (num >> 8) & 255;
      b = num & 255;
    }

    if (shadow.preset === 'hard' || shadow.preset === 'hard-retro') {
      const hardX = xOff !== 0 ? xOff : 10;
      const hardY = yOff !== 0 ? yOff : 10;
      return `${hardX}px ${hardY}px ${blur > 0 ? blur : 0}px ${spread}px rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    if (shadow.preset === 'neon' || shadow.preset === 'colored-glow') {
      const glowR = r || 59;
      const glowG = g || 130;
      const glowB = b || 246;
      return `
        0 0 ${Math.round(blur * 0.8)}px ${spread + 3}px rgba(${glowR}, ${glowG}, ${glowB}, ${alpha}),
        0 0 ${Math.round(blur * 1.8)}px ${spread + 8}px rgba(${glowR}, ${glowG}, ${glowB}, ${(Number(alpha) * 0.45).toFixed(2)}),
        ${xOff}px ${yOff}px ${Math.round(blur * 1.2)}px rgba(0, 0, 0, 0.45)
      `;
    }

    if (shadow.preset === 'floating' || shadow.preset === 'floating-3d') {
      return `
        ${xOff}px ${yOff}px ${blur}px ${spread}px rgba(${r}, ${g}, ${b}, ${alpha}),
        ${Math.round(xOff * 0.4)}px ${Math.round(yOff * 0.35)}px ${Math.round(blur * 0.4)}px -2px rgba(${r}, ${g}, ${b}, ${(Number(alpha) * 0.6).toFixed(2)}),
        0 0 0 1px rgba(255, 255, 255, 0.08)
      `;
    }

    if (shadow.preset === 'soft') {
      return `
        ${xOff}px ${Math.round(yOff * 0.75)}px ${Math.max(20, blur)}px ${spread - 2}px rgba(${r}, ${g}, ${b}, ${(Number(alpha) * 0.8).toFixed(2)}),
        ${Math.round(xOff * 0.3)}px ${Math.round(yOff * 0.25)}px 8px -3px rgba(${r}, ${g}, ${b}, ${(Number(alpha) * 0.4).toFixed(2)})
      `;
    }

    if (shadow.preset === 'deep') {
      return `
        ${xOff}px ${Math.round(yOff * 1.3)}px ${Math.round(blur * 1.3)}px ${spread}px rgba(${r}, ${g}, ${b}, ${alpha}),
        ${Math.round(xOff * 0.5)}px ${Math.round(yOff * 0.5)}px ${Math.round(blur * 0.6)}px rgba(0, 0, 0, 0.3)
      `;
    }

    return `${xOff}px ${yOff}px ${blur}px ${spread}px rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  // Overall 3D Transform style with Global Pan (offsetX & offsetY)
  const getTransformStyle = (): React.CSSProperties => {
    const globalX = transform.offsetX || 0;
    const globalY = transform.offsetY || 0;

    let transformParts: string[] = [];
    if (globalX !== 0 || globalY !== 0) {
      transformParts.push(`translate3d(${globalX}px, ${globalY}px, 0)`);
    }

    if (transform.perspective) {
      transformParts.push(`perspective(${transform.perspective}px)`);
    }
    if (transform.rotateX) transformParts.push(`rotateX(${transform.rotateX}deg)`);
    if (transform.rotateY) transformParts.push(`rotateY(${transform.rotateY}deg)`);
    if (transform.rotateZ) transformParts.push(`rotateZ(${transform.rotateZ}deg)`);
    if (transform.scale && transform.scale !== 1) transformParts.push(`scale(${transform.scale})`);

    if (transformParts.length === 0) return {};

    return {
      transform: transformParts.join(' '),
      transformStyle: 'preserve-3d',
      transition: isDragging ? 'none' : 'transform 0.15s ease-out',
    };
  };

  // Element-level offset styles
  const getPrimaryFrameStyle = (): React.CSSProperties => {
    const px = images.primary.frameOffsetX || 0;
    const py = images.primary.frameOffsetY || 0;
    const scale = images.primary.frameScale || 1;
    const rot = images.primary.frameRotate || 0;

    let transforms = [];
    if (px !== 0 || py !== 0) transforms.push(`translate(${px}px, ${py}px)`);
    if (scale !== 1) transforms.push(`scale(${scale})`);
    if (rot !== 0) transforms.push(`rotate(${rot}deg)`);

    return {
      transform: transforms.length > 0 ? transforms.join(' ') : undefined,
      transition: isDragging && activeTarget === 'primary' ? 'none' : 'transform 0.15s ease-out',
    };
  };

  const getSecondaryFrameStyle = (): React.CSSProperties => {
    const sx = images.secondary.frameOffsetX || 0;
    const sy = images.secondary.frameOffsetY || 0;
    const scale = images.secondary.frameScale || 1;
    const rot = images.secondary.frameRotate || 0;

    let transforms = [];
    if (sx !== 0 || sy !== 0) transforms.push(`translate(${sx}px, ${sy}px)`);
    if (scale !== 1) transforms.push(`scale(${scale})`);
    if (rot !== 0) transforms.push(`rotate(${rot}deg)`);

    return {
      transform: transforms.length > 0 ? transforms.join(' ') : undefined,
      transition: isDragging && activeTarget === 'secondary' ? 'none' : 'transform 0.15s ease-out',
    };
  };

  const getMultiScreenStyle = (screen: ImageSlot, index: number): React.CSSProperties => {
    const px = screen.frameOffsetX || 0;
    const py = screen.frameOffsetY || 0;
    const scale = screen.frameScale || 1;
    const rotation = screen.frameRotate ?? (index % 2 === 0 ? -2 : 2);
    const column = index % 4;
    const row = Math.floor(index / 4);

    return {
      left: `${column * 25 + 1}%`,
      top: `${row * 50 + 3}%`,
      width: `${screen.frameWidth ?? 22}%`,
      height: `${screen.frameHeight ?? 42}%`,
      transform: `translate(${px}px, ${py}px) rotate(${rotation}deg) scale(${scale})`,
      transformOrigin: 'center',
      transition: isDragging && activeTarget === `screen-${index}` ? 'none' : 'transform 0.15s ease-out',
    };
  };

  const getTextOverlayStyle = (): React.CSSProperties => {
    const tx = textOverlay.offsetX || 0;
    const ty = textOverlay.offsetY || 0;
    return {
      transform: tx !== 0 || ty !== 0 ? `translate(${tx}px, ${ty}px)` : undefined,
      transition: isDragging && activeTarget === 'text' ? 'none' : 'transform 0.15s ease-out',
    };
  };

  // Drag and drop image onto canvas handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onImageDrop?.(file, 'primary');
      }
    }
  };

  const activeOffsets = getTargetOffsets(activeTarget);

  return (
    <div
      id="canvas-stage-wrapper"
      className="relative flex-1 flex flex-col items-center justify-center p-4 md:p-8 overflow-auto bg-[#090a0e] min-h-[500px]"
      style={{
        backgroundImage: 'radial-gradient(circle, #1a1d28 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* FLOATING INTERACTIVE CANVAS POSITION & DRAG TOOLBAR */}
      <div
        id="canvas-floating-drag-toolbar"
        className="absolute top-4 z-40 flex items-center gap-1.5 p-1 rounded-xl bg-[#12141c]/90 border border-[#232736] shadow-xl backdrop-blur-md text-xs select-none transition-all"
      >
        {/* Toggle Free Drag Mode */}
        <button
          onClick={() => setDragModeEnabled(!dragModeEnabled)}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-medium transition-colors ${
            dragModeEnabled
              ? 'bg-zinc-800 text-white shadow-xs font-semibold'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
          }`}
          title={dragModeEnabled ? 'Interactive Canvas Drag ON (Click to lock)' : 'Canvas Drag is Locked (Click to enable)'}
        >
          {dragModeEnabled ? <Move className="w-3.5 h-3.5 text-blue-400" /> : <Lock className="w-3.5 h-3.5 text-zinc-500" />}
          <span>{dragModeEnabled ? 'Pan Mode' : 'Locked'}</span>
        </button>

        {dragModeEnabled && (
          <>
            <div className="h-3.5 w-px bg-zinc-800 mx-0.5" />

            {/* Target Selectors */}
            <div className="flex items-center gap-0.5 bg-[#0a0c11] p-0.5 rounded-lg border border-[#1e2230]">
              <button
                onClick={() => setActiveTarget('global')}
                className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors ${
                  activeTarget === 'global'
                    ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Move entire mockup canvas"
              >
                Canvas
              </button>

              <button
                onClick={() => setActiveTarget('primary')}
                className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors ${
                  activeTarget === 'primary'
                    ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Move primary screen frame"
              >
                Screen 1
              </button>

              {isDualLayout && (
                <button
                  onClick={() => setActiveTarget('secondary')}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors ${
                    activeTarget === 'secondary'
                      ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                  title="Move secondary screen frame"
                >
                  Screen 2
                </button>
              )}

              {hasTextOverlay && (
                <button
                  onClick={() => setActiveTarget('text')}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors ${
                    activeTarget === 'text'
                      ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                  title="Move text overlay header"
                >
                  Text
                </button>
              )}
            </div>

            {/* Active Position Coordinates Pill */}
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-[#0a0c11] text-[11px] font-mono text-zinc-400 border border-[#1e2230]">
              <span className="text-zinc-500">X:</span>
              <span className={activeOffsets.x !== 0 ? 'text-zinc-200 font-semibold' : 'text-zinc-400'}>
                {activeOffsets.x > 0 ? `+${activeOffsets.x}` : activeOffsets.x}
              </span>
              <span className="text-zinc-500 ml-1">Y:</span>
              <span className={activeOffsets.y !== 0 ? 'text-zinc-200 font-semibold' : 'text-zinc-400'}>
                {activeOffsets.y > 0 ? `+${activeOffsets.y}` : activeOffsets.y}
              </span>
            </div>

            {/* D-Pad Toggle */}
            <button
              onClick={() => setShowDpad(!showDpad)}
              className={`w-6 h-6 flex items-center justify-center rounded-lg transition-colors ${
                showDpad ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
              }`}
              title="Toggle Precision Arrow Keys"
            >
              <Crosshair className="w-3.5 h-3.5" />
            </button>

            {/* Reset Target Position */}
            {(activeOffsets.x !== 0 || activeOffsets.y !== 0) && (
              <button
                onClick={handleResetActiveOffset}
                className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-[11px] font-medium transition-colors"
                title="Reset active element position to center (0,0)"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </>
        )}
      </div>

      {/* FLOATING MINI D-PAD CONTROL OVERLAY */}
      {dragModeEnabled && showDpad && (
        <div
          id="floating-canvas-dpad"
          className="absolute top-16 right-6 z-40 p-2 rounded-xl bg-[#12141c]/95 border border-[#232736] shadow-2xl backdrop-blur-md select-none space-y-1.5"
        >
          <div className="flex items-center justify-between text-[11px] text-zinc-400 font-medium px-1">
            <span>Nudge: <strong className="text-zinc-200 capitalize">{activeTarget}</strong></span>
            <button onClick={() => setShowDpad(false)} className="text-zinc-400 hover:text-zinc-200">✕</button>
          </div>

          <div className="grid grid-cols-3 gap-1 bg-[#0a0c11] p-1 rounded-lg border border-[#1e2230]">
            <button onClick={() => handleNudge(-10, -10)} className="w-7 h-7 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white text-xs">↖</button>
            <button onClick={() => handleNudge(0, -10)} className="w-7 h-7 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white flex items-center justify-center">
              <ArrowUp className="w-3 h-3" />
            </button>
            <button onClick={() => handleNudge(10, -10)} className="w-7 h-7 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white text-xs">↗</button>

            <button onClick={() => handleNudge(-10, 0)} className="w-7 h-7 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white flex items-center justify-center">
              <ArrowLeft className="w-3 h-3" />
            </button>
            <button onClick={handleResetActiveOffset} className="w-7 h-7 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center font-bold text-xs" title="Center (0,0)">
              ●
            </button>
            <button onClick={() => handleNudge(10, 0)} className="w-7 h-7 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white flex items-center justify-center">
              <ArrowRight className="w-3 h-3" />
            </button>

            <button onClick={() => handleNudge(-10, 10)} className="w-7 h-7 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white text-xs">↙</button>
            <button onClick={() => handleNudge(0, 10)} className="p-1.5 rounded bg-zinc-900 hover:bg-blue-600 text-zinc-300 hover:text-white flex items-center justify-center">
              <ArrowDown className="w-3 h-3" />
            </button>
            <button onClick={() => handleNudge(10, 10)} className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white text-xs">↘</button>
          </div>
        </div>
      )}

      {/* Zoom Scale container */}
      <div
        className="transition-transform duration-200 ease-out origin-center flex items-center justify-center w-full"
        style={{ transform: `scale(${zoomLevel})` }}
      >
        {/* Main Renderable Artboard */}
        <div
          id="mockup-canvas-artboard"
          ref={stageRef}
          className="relative overflow-hidden flex flex-col justify-between select-none shadow-2xl transition-all"
          style={{
            ...getAspectRatioStyle(),
            ...getBackgroundStyle(),
            padding: `${padding}px`,
            borderRadius: `${canvasRadius}px`,
          }}
          onMouseDown={(e) => {
            // If clicking directly on the canvas background, drag the global mockup
            if (e.target === e.currentTarget && dragModeEnabled) {
              handleStartDrag(e, 'global');
            }
          }}
        >
          {/* Pattern Overlay */}
          {background.patternType === 'dots' && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
                opacity: background.patternOpacity / 100,
              }}
            />
          )}

          {background.patternType === 'grid' && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
                opacity: background.patternOpacity / 100,
              }}
            />
          )}

          {background.patternType === 'blueprint' && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'linear-gradient(to right, rgba(56,189,248,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.3) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
                opacity: background.patternOpacity / 100,
              }}
            />
          )}

          {background.patternType === 'waves' && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.3) 100%)',
                opacity: background.patternOpacity / 100,
              }}
            />
          )}

          {/* Top Text Overlay (Draggable) */}
          {textOverlay.enabled && textOverlay.position === 'top' && (
            <div
              id="draggable-text-overlay"
              onMouseDown={(e) => handleStartDrag(e, 'text')}
              onTouchStart={(e) => handleStartDrag(e, 'text')}
              onMouseEnter={() => setHoveredTarget('text')}
              onMouseLeave={() => setHoveredTarget(null)}
              className={`relative z-20 mb-6 flex flex-col group transition-all ${
                dragModeEnabled ? 'cursor-grab active:cursor-grabbing hover:ring-1 hover:ring-blue-400/50 rounded-xl p-2 -m-2' : ''
              } ${
                activeTarget === 'text' && dragModeEnabled ? 'ring-2 ring-blue-500/80 rounded-xl' : ''
              } ${
                textOverlay.alignment === 'center'
                  ? 'items-center text-center'
                  : textOverlay.alignment === 'right'
                  ? 'items-end text-right'
                  : 'items-start text-left'
              }`}
              style={getTextOverlayStyle()}
            >
              {dragModeEnabled && hoveredTarget === 'text' && (
                <span className="absolute -top-3 left-2 px-1.5 py-0.5 rounded bg-blue-600 text-white text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-md pointer-events-none">
                  <Move className="w-2.5 h-2.5" />
                  <span>Seret Teks</span>
                </span>
              )}

              {textOverlay.badgeText && (
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-2 shadow-xs"
                  style={{
                    backgroundColor: textOverlay.badgeColor,
                    color: textOverlay.badgeTextColor,
                  }}
                >
                  <Sparkles className="w-3 h-3" />
                  {textOverlay.badgeText}
                </span>
              )}
              <h2
                className={`font-black tracking-tight leading-tight drop-shadow-xs ${
                  textOverlay.titleSize === 'xl'
                    ? 'text-4xl md:text-5xl'
                    : textOverlay.titleSize === 'lg'
                    ? 'text-3xl md:text-4xl'
                    : textOverlay.titleSize === 'md'
                    ? 'text-2xl md:text-3xl'
                    : 'text-xl'
                }`}
                style={{ color: textOverlay.titleColor }}
              >
                {textOverlay.title}
              </h2>
              {textOverlay.subtitle && (
                <p
                  className="mt-1.5 text-base md:text-lg max-w-2xl font-medium opacity-90 leading-relaxed"
                  style={{ color: textOverlay.subtitleColor }}
                >
                  {textOverlay.subtitle}
                </p>
              )}
            </div>
          )}

          {/* Main Mockup Viewport Canvas */}
          <div
            id="mockup-content-viewport"
            className="relative flex-1 flex items-center justify-center w-full z-10"
            style={getTransformStyle()}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget && dragModeEnabled) {
                handleStartDrag(e, 'global');
              }
            }}
          >
            {/* LAYOUT 1: SINGLE SCREEN */}
            {layout === 'single' && (
              <div
                id="draggable-frame-primary"
                onMouseDown={(e) => handleStartDrag(e, 'primary')}
                onTouchStart={(e) => handleStartDrag(e, 'primary')}
                onMouseEnter={() => setHoveredTarget('primary')}
                onMouseLeave={() => setHoveredTarget(null)}
                className={`w-full h-full flex items-center justify-center transition-all group relative ${
                  dragModeEnabled ? 'cursor-grab active:cursor-grabbing' : ''
                } ${
                  activeTarget === 'primary' && dragModeEnabled
                    ? 'ring-2 ring-blue-500/80 ring-offset-2 ring-offset-zinc-950'
                    : ''
                }`}
                style={{
                  ...getPrimaryFrameStyle(),
                  boxShadow: getBoxShadow(),
                  borderRadius: `${frame.cornerRadius}px`,
                }}
              >
                {dragModeEnabled && (hoveredTarget === 'primary' || activeTarget === 'primary') && (
                  <div className="absolute -top-3 left-3 z-30 px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-lg pointer-events-none">
                    <Move className="w-2.5 h-2.5" />
                    <span>Seret Layar</span>
                  </div>
                )}

                <DeviceFrame
                  frame={frame}
                  image={images.primary}
                  className="w-full h-full min-h-[300px]"
                />
              </div>
            )}

            {/* LAYOUT 2: DUAL OVERLAP (REFERENCE USER DESIGN) */}
            {layout === 'dual-overlap' && (
              <div className="relative w-full h-full min-h-[420px] flex items-center justify-center">
                {/* Background / Left-Top Frame (Primary Dark Mode) */}
                <div
                  id="draggable-frame-primary"
                  onMouseDown={(e) => handleStartDrag(e, 'primary')}
                  onTouchStart={(e) => handleStartDrag(e, 'primary')}
                  onMouseEnter={() => setHoveredTarget('primary')}
                  onMouseLeave={() => setHoveredTarget(null)}
                  className={`absolute left-0 top-0 w-[74%] h-[78%] z-10 transition-all duration-300 transform -translate-x-2 -translate-y-2 group ${
                    dragModeEnabled ? 'cursor-grab active:cursor-grabbing hover:scale-[1.01]' : ''
                  } ${
                    activeTarget === 'primary' && dragModeEnabled
                      ? 'ring-2 ring-blue-500/90 ring-offset-2 ring-offset-zinc-950'
                      : ''
                  }`}
                  style={{
                    ...getPrimaryFrameStyle(),
                    boxShadow: getBoxShadow(),
                    borderRadius: `${frame.cornerRadius}px`,
                  }}
                >
                  {dragModeEnabled && (hoveredTarget === 'primary' || activeTarget === 'primary') && (
                    <div className="absolute -top-3 left-3 z-30 px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold tracking-wider flex items-center gap-1 shadow-lg pointer-events-none">
                      <Move className="w-2.5 h-2.5" />
                      <span>Layar 1 (Seret)</span>
                    </div>
                  )}

                  <DeviceFrame
                    frame={{
                      ...frame,
                      darkModeFrame: true,
                      windowTitle: 'Beehive Dark Mode',
                    }}
                    image={images.primary}
                    className="w-full h-full"
                  />
                </div>

                {/* Foreground / Right-Bottom Frame (Secondary Light Mode) */}
                <div
                  id="draggable-frame-secondary"
                  onMouseDown={(e) => handleStartDrag(e, 'secondary')}
                  onTouchStart={(e) => handleStartDrag(e, 'secondary')}
                  onMouseEnter={() => setHoveredTarget('secondary')}
                  onMouseLeave={() => setHoveredTarget(null)}
                  className={`absolute right-0 bottom-0 w-[74%] h-[78%] z-20 transition-all duration-300 transform translate-x-2 translate-y-2 group ${
                    dragModeEnabled ? 'cursor-grab active:cursor-grabbing hover:scale-[1.01]' : ''
                  } ${
                    activeTarget === 'secondary' && dragModeEnabled
                      ? 'ring-2 ring-blue-500/90 ring-offset-2 ring-offset-zinc-950'
                      : ''
                  }`}
                  style={{
                    ...getSecondaryFrameStyle(),
                    boxShadow: `
                      0 32px 64px -12px rgba(0, 0, 0, 0.5),
                      0 16px 32px -8px rgba(0, 0, 0, 0.3),
                      0 0 0 1px rgba(255, 255, 255, 0.2)
                    `,
                    borderRadius: `${frame.cornerRadius}px`,
                  }}
                >
                  {dragModeEnabled && (hoveredTarget === 'secondary' || activeTarget === 'secondary') && (
                    <div className="absolute -top-3 right-3 z-30 px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold tracking-wider flex items-center gap-1 shadow-lg pointer-events-none">
                      <Move className="w-2.5 h-2.5" />
                      <span>Layar 2 (Seret)</span>
                    </div>
                  )}

                  <DeviceFrame
                    frame={{
                      ...frame,
                      darkModeFrame: false,
                      windowTitle: 'Beehive Light Mode',
                    }}
                    image={images.secondary}
                    className="w-full h-full"
                    isSecondary
                  />
                </div>
              </div>
            )}

            {/* LAYOUT 3: DUAL SIDE-BY-SIDE */}
            {layout === 'dual-side-by-side' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full h-full items-center">
                <div
                  id="draggable-frame-primary"
                  onMouseDown={(e) => handleStartDrag(e, 'primary')}
                  onTouchStart={(e) => handleStartDrag(e, 'primary')}
                  onMouseEnter={() => setHoveredTarget('primary')}
                  onMouseLeave={() => setHoveredTarget(null)}
                  className={`w-full h-full min-h-[260px] relative ${
                    dragModeEnabled ? 'cursor-grab active:cursor-grabbing' : ''
                  } ${
                    activeTarget === 'primary' && dragModeEnabled ? 'ring-2 ring-blue-500/80' : ''
                  }`}
                  style={{
                    ...getPrimaryFrameStyle(),
                    boxShadow: getBoxShadow(),
                    borderRadius: `${frame.cornerRadius}px`,
                  }}
                >
                  {dragModeEnabled && (hoveredTarget === 'primary' || activeTarget === 'primary') && (
                    <div className="absolute -top-3 left-3 z-30 px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center gap-1 shadow-lg pointer-events-none">
                      <Move className="w-2.5 h-2.5" />
                      <span>Layar 1</span>
                    </div>
                  )}
                  <DeviceFrame
                    frame={frame}
                    image={images.primary}
                    className="w-full h-full"
                  />
                </div>

                <div
                  id="draggable-frame-secondary"
                  onMouseDown={(e) => handleStartDrag(e, 'secondary')}
                  onTouchStart={(e) => handleStartDrag(e, 'secondary')}
                  onMouseEnter={() => setHoveredTarget('secondary')}
                  onMouseLeave={() => setHoveredTarget(null)}
                  className={`w-full h-full min-h-[260px] relative ${
                    dragModeEnabled ? 'cursor-grab active:cursor-grabbing' : ''
                  } ${
                    activeTarget === 'secondary' && dragModeEnabled ? 'ring-2 ring-blue-500/80' : ''
                  }`}
                  style={{
                    ...getSecondaryFrameStyle(),
                    boxShadow: getBoxShadow(),
                    borderRadius: `${frame.cornerRadius}px`,
                  }}
                >
                  {dragModeEnabled && (hoveredTarget === 'secondary' || activeTarget === 'secondary') && (
                    <div className="absolute -top-3 left-3 z-30 px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center gap-1 shadow-lg pointer-events-none">
                      <Move className="w-2.5 h-2.5" />
                      <span>Layar 2</span>
                    </div>
                  )}
                  <DeviceFrame
                    frame={{
                      ...frame,
                      darkModeFrame: !frame.darkModeFrame,
                    }}
                    image={images.secondary}
                    className="w-full h-full"
                    isSecondary
                  />
                </div>
              </div>
            )}

            {/* LAYOUT 4: STACKED 3D CARDS */}
            {layout === 'stacked-cards' && (
              <div className="relative w-full h-full min-h-[400px] flex items-center justify-center">
                {/* Back card */}
                <div
                  id="draggable-frame-secondary"
                  onMouseDown={(e) => handleStartDrag(e, 'secondary')}
                  onTouchStart={(e) => handleStartDrag(e, 'secondary')}
                  className={`absolute w-[80%] h-[75%] -top-4 scale-[0.92] opacity-70 filter blur-[0.5px] z-10 ${
                    dragModeEnabled ? 'cursor-grab active:cursor-grabbing' : ''
                  }`}
                  style={{
                    ...getSecondaryFrameStyle(),
                    boxShadow: getBoxShadow(),
                    borderRadius: `${frame.cornerRadius}px`,
                  }}
                >
                  <DeviceFrame
                    frame={frame}
                    image={images.secondary}
                    className="w-full h-full"
                    isSecondary
                  />
                </div>
                {/* Front card */}
                <div
                  id="draggable-frame-primary"
                  onMouseDown={(e) => handleStartDrag(e, 'primary')}
                  onTouchStart={(e) => handleStartDrag(e, 'primary')}
                  className={`relative w-[85%] h-[80%] z-20 ${
                    dragModeEnabled ? 'cursor-grab active:cursor-grabbing' : ''
                  }`}
                  style={{
                    ...getPrimaryFrameStyle(),
                    boxShadow: getBoxShadow(),
                    borderRadius: `${frame.cornerRadius}px`,
                  }}
                >
                  <DeviceFrame
                    frame={frame}
                    image={images.primary}
                    className="w-full h-full"
                  />
                </div>
              </div>
            )}

            {/* LAYOUT 5: MOBILE + DESKTOP DUO */}
            {layout === 'mobile-desktop' && (
              <div className="relative w-full h-full min-h-[420px] flex items-center justify-center">
                {/* Desktop Frame behind */}
                <div
                  id="draggable-frame-primary"
                  onMouseDown={(e) => handleStartDrag(e, 'primary')}
                  onTouchStart={(e) => handleStartDrag(e, 'primary')}
                  className={`w-[82%] h-[82%] z-10 mr-auto ${
                    dragModeEnabled ? 'cursor-grab active:cursor-grabbing' : ''
                  }`}
                  style={{
                    ...getPrimaryFrameStyle(),
                    boxShadow: getBoxShadow(),
                    borderRadius: `${frame.cornerRadius}px`,
                  }}
                >
                  <DeviceFrame
                    frame={{ ...frame, style: 'macos' }}
                    image={images.primary}
                    className="w-full h-full"
                  />
                </div>

                {/* iPhone Floating on right bottom */}
                <div
                  id="draggable-frame-secondary"
                  onMouseDown={(e) => handleStartDrag(e, 'secondary')}
                  onTouchStart={(e) => handleStartDrag(e, 'secondary')}
                  className={`absolute right-2 bottom-0 w-[30%] h-[92%] z-20 ${
                    dragModeEnabled ? 'cursor-grab active:cursor-grabbing' : ''
                  }`}
                  style={{
                    ...getSecondaryFrameStyle(),
                    boxShadow: `
                      0 28px 50px -10px rgba(0, 0, 0, 0.6),
                      0 10px 20px -5px rgba(0, 0, 0, 0.4)
                    `,
                  }}
                >
                  <DeviceFrame
                    frame={{ ...frame, style: 'iphone' }}
                    image={images.secondary}
                    className="w-full h-full"
                    isSecondary
                  />
                </div>
              </div>
            )}

            {/* LAYOUT 6: PHONE TRIO */}
            {layout === 'phone-trio' && (
              <div className="flex items-center justify-center gap-4 w-full h-full min-h-[440px]">
                <div
                  className="w-[28%] h-[85%] scale-90 opacity-85"
                  style={{
                    ...getSecondaryFrameStyle(),
                    boxShadow: getBoxShadow(),
                  }}
                  onMouseDown={(e) => handleStartDrag(e, 'secondary')}
                >
                  <DeviceFrame
                    frame={{ ...frame, style: 'iphone' }}
                    image={images.secondary}
                    className="w-full h-full"
                    isSecondary
                  />
                </div>
                <div
                  className="w-[32%] h-[95%] z-20"
                  style={{
                    ...getPrimaryFrameStyle(),
                    boxShadow: `
                      0 30px 60px -12px rgba(0, 0, 0, 0.6),
                      0 12px 24px -6px rgba(0, 0, 0, 0.4)
                    `,
                  }}
                  onMouseDown={(e) => handleStartDrag(e, 'primary')}
                >
                  <DeviceFrame
                    frame={{ ...frame, style: 'iphone' }}
                    image={images.primary}
                    className="w-full h-full"
                  />
                </div>
                <div
                  className="w-[28%] h-[85%] scale-90 opacity-85"
                  style={{
                    ...getSecondaryFrameStyle(),
                    boxShadow: getBoxShadow(),
                  }}
                  onMouseDown={(e) => handleStartDrag(e, 'secondary')}
                >
                  <DeviceFrame
                    frame={{ ...frame, style: 'iphone' }}
                    image={images.secondary}
                    className="w-full h-full"
                    isSecondary
                  />
                </div>
              </div>
            )}

            {/* LAYOUT 7: MULTI-SCREEN GRID (MAXIMUM 8 SCREENS) */}
            {layout === 'multi-screen-grid' && (
              <div className="relative w-full h-full min-h-[440px]">
                {multiScreenSlots.map((screen, index) => {
                  const screenTarget = `screen-${index}` as DragTarget;

                  return (
                    <div
                      key={`multi-screen-${index}`}
                      id={`draggable-frame-screen-${index + 1}`}
                      onMouseDown={(e) => handleStartDrag(e, screenTarget)}
                      onTouchStart={(e) => handleStartDrag(e, screenTarget)}
                      onMouseEnter={() => setHoveredTarget(screenTarget)}
                      onMouseLeave={() => setHoveredTarget(null)}
                      className={`absolute min-w-0 group ${dragModeEnabled ? 'cursor-grab active:cursor-grabbing' : ''} ${
                        activeTarget === screenTarget && dragModeEnabled ? 'ring-2 ring-blue-500/80' : ''
                      }`}
                      style={{ ...getMultiScreenStyle(screen, index), boxShadow: getBoxShadow(), borderRadius: `${frame.cornerRadius}px` }}
                    >
                      {dragModeEnabled && hoveredTarget === screenTarget && (
                        <span className="absolute -top-3 left-1 z-30 px-1.5 py-0.5 rounded bg-blue-600 text-white text-[9px] font-bold shadow-md pointer-events-none">
                          Screen {index + 1}
                        </span>
                      )}
                      <DeviceFrame
                        frame={{
                          ...frame,
                          windowTitle: `Screen ${index + 1}`,
                        }}
                        image={screen}
                        className="w-full h-full"
                        isSecondary={index > 0}
                      />
                      {dragModeEnabled && (
                        <button
                          type="button"
                          aria-label={`Resize screen ${index + 1}`}
                          onMouseDown={(e) => {
                            e.stopPropagation();
                            const canvas = e.currentTarget.parentElement?.parentElement;
                            const canvasRect = canvas?.getBoundingClientRect();
                            if (!canvasRect) return;
                            const startX = e.clientX;
                            const startY = e.clientY;
                            const startWidth = screen.frameWidth ?? 22;
                            const startHeight = screen.frameHeight ?? 42;
                            const handleMove = (moveEvent: MouseEvent) => {
                              const nextWidth = Math.max(8, Math.min(45, startWidth + ((moveEvent.clientX - startX) / canvasRect.width) * 100));
                              const nextHeight = Math.max(12, Math.min(80, startHeight + ((moveEvent.clientY - startY) / canvasRect.height) * 100));
                              updateConfig?.((prev) => {
                                const screens = [...(prev.images.screens ?? [])];
                                if (!screens[index]) return prev;
                                screens[index] = {
                                  ...screens[index],
                                  frameWidth: Number(nextWidth.toFixed(1)),
                                  frameHeight: Number(nextHeight.toFixed(1)),
                                };
                                return { ...prev, images: { ...prev.images, screens } };
                              });
                            };
                            const handleUp = () => {
                              window.removeEventListener('mousemove', handleMove);
                              window.removeEventListener('mouseup', handleUp);
                            };
                            window.addEventListener('mousemove', handleMove);
                            window.addEventListener('mouseup', handleUp);
                          }}
                          className="absolute bottom-1 right-1 z-30 w-4 h-4 rounded-sm bg-white/90 border border-zinc-400 cursor-se-resize shadow-sm"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* LAYOUT 8: ISOMETRIC 3D */}
            {layout === 'isometric-3d' && (
              <div
                id="draggable-frame-primary"
                onMouseDown={(e) => handleStartDrag(e, 'primary')}
                onTouchStart={(e) => handleStartDrag(e, 'primary')}
                className={`w-[85%] h-[85%] transition-all ${
                  dragModeEnabled ? 'cursor-grab active:cursor-grabbing' : ''
                }`}
                style={{
                  ...getPrimaryFrameStyle(),
                  boxShadow: getBoxShadow(),
                  borderRadius: `${frame.cornerRadius}px`,
                  transform: 'rotateX(25deg) rotateY(-20deg) rotateZ(10deg)',
                  transformStyle: 'preserve-3d',
                }}
              >
                <DeviceFrame
                  frame={frame}
                  image={images.primary}
                  className="w-full h-full"
                />
              </div>
            )}
          </div>

          {/* Bottom Text / Watermark (Draggable) */}
          {textOverlay.enabled && textOverlay.position === 'bottom' && (
            <div
              id="draggable-text-overlay-bottom"
              onMouseDown={(e) => handleStartDrag(e, 'text')}
              onTouchStart={(e) => handleStartDrag(e, 'text')}
              className={`relative z-20 mt-6 flex flex-col ${
                dragModeEnabled ? 'cursor-grab active:cursor-grabbing hover:ring-1 hover:ring-blue-400/50 rounded-xl p-2' : ''
              } ${
                textOverlay.alignment === 'center'
                  ? 'items-center text-center'
                  : textOverlay.alignment === 'right'
                  ? 'items-end text-right'
                  : 'items-start text-left'
              }`}
              style={getTextOverlayStyle()}
            >
              <h2
                className="font-black tracking-tight text-2xl md:text-3xl"
                style={{ color: textOverlay.titleColor }}
              >
                {textOverlay.title}
              </h2>
              {textOverlay.subtitle && (
                <p
                  className="mt-1 text-sm md:text-base font-medium opacity-90"
                  style={{ color: textOverlay.subtitleColor }}
                >
                  {textOverlay.subtitle}
                </p>
              )}
            </div>
          )}

          {/* Watermark branding */}
          {textOverlay.showWatermark && textOverlay.watermark && (
            <div
              className="absolute bottom-3 right-4 z-30 text-xs font-medium tracking-wide uppercase pointer-events-none opacity-80"
              style={{ color: textOverlay.watermarkColor }}
            >
              {textOverlay.watermark}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
