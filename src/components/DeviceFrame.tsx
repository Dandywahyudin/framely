import React from 'react';
import { FrameSettings, ImageSlot } from '../types';
import { Globe, Lock, Search, Smartphone, Tablet } from 'lucide-react';

interface DeviceFrameProps {
  frame: FrameSettings;
  image: ImageSlot;
  className?: string;
  isSecondary?: boolean;
  onReplaceImage?: () => void;
  style?: React.CSSProperties;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({
  frame,
  image,
  className = '',
  isSecondary = false,
  onReplaceImage,
  style = {},
}) => {
  const {
    style: frameStyle,
    controlsStyle,
    showUrlBar,
    urlText,
    windowTitle,
    headerScale,
    cornerRadius,
    borderWidth,
    borderColor,
    borderOpacity,
    darkModeFrame,
    glareEffect,
  } = frame;

  const safeHeaderScale = Math.max(0.6, Math.min(2, headerScale ?? 1));
  const headerPadX = `${(14 * safeHeaderScale).toFixed(1)}px`;
  const headerPadY = `${(10 * safeHeaderScale).toFixed(1)}px`;
  const headerGap = `${(8 * safeHeaderScale).toFixed(1)}px`;
  const dotSize = `${(12 * safeHeaderScale).toFixed(1)}px`;
  const headerFontSize = `${(12 * safeHeaderScale).toFixed(1)}px`;
  const headerIconSize = `${(14 * safeHeaderScale).toFixed(1)}px`;
  const rightSpacer = `${(40 * safeHeaderScale).toFixed(1)}px`;

  // Compute CSS filter string for the inner screenshot
  const filterStyle = [
    `brightness(${image.filters.brightness ?? 100}%)`,
    `contrast(${image.filters.contrast ?? 100}%)`,
    `saturate(${image.filters.saturation ?? 100}%)`,
    (image.filters.sepia && image.filters.sepia > 0) ? `sepia(${image.filters.sepia}%)` : '',
    (image.filters.blur && image.filters.blur > 0) ? `blur(${image.filters.blur}px)` : '',
    (image.filters.hueRotate && image.filters.hueRotate !== 0) ? `hue-rotate(${image.filters.hueRotate}deg)` : '',
    image.filters.grayscale ? 'grayscale(100%)' : '',
    image.filters.invert ? 'invert(100%)' : '',
  ]
    .filter(Boolean)
    .join(' ');

  // Compute border rgba
  const borderHexToRgba = (hex: string, opacity: number) => {
    let c = hex.replace('#', '');
    if (c.length === 3) c = c.split('').map(x => x + x).join('');
    const num = parseInt(c, 16);
    return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${opacity / 100})`;
  };

  const borderCss = borderWidth > 0 
    ? `${borderWidth}px solid ${borderHexToRgba(borderColor, borderOpacity)}` 
    : 'none';

  // Render iPhone / Mobile Frame
  if (frameStyle === 'iphone') {
    return (
      <div
        id={`frame-iphone-${isSecondary ? 'sec' : 'prim'}`}
        className={`relative overflow-hidden flex flex-col bg-zinc-950 text-white ${className}`}
        style={{
          borderRadius: Math.max(36, cornerRadius * 1.5),
          border: '10px solid #18181b',
          boxShadow: '0 0 0 1px rgba(255,255,255,0.1), inset 0 0 0 2px rgba(0,0,0,0.8)',
          ...style,
        }}
      >
        {/* Dynamic Island / Notch */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-20 flex items-center justify-between px-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[#050505] ring-1 ring-zinc-800" />
          <div className="w-2 h-2 rounded-full bg-emerald-500/80 animate-pulse" />
        </div>

        {/* Screen Content */}
        <div className="relative w-full h-full overflow-hidden bg-zinc-900">
          <img
            src={image.url}
            alt={image.name}
            className="w-full h-full"
            style={{
              objectFit: image.objectFit,
              filter: filterStyle,
              transform: `scale(${image.scale}) translate(${image.offsetX}px, ${image.offsetY}px)`,
            }}
          />
        </div>
        {/* Home Indicator bar */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/40 rounded-full z-20" />
      </div>
    );
  }

  // Render iPad Frame
  if (frameStyle === 'ipad') {
    return (
      <div
        id={`frame-ipad-${isSecondary ? 'sec' : 'prim'}`}
        className={`relative overflow-hidden flex flex-col bg-zinc-950 text-white ${className}`}
        style={{
          borderRadius: Math.max(24, cornerRadius * 1.2),
          border: '14px solid #18181b',
          boxShadow: '0 0 0 1px rgba(255,255,255,0.15)',
          ...style,
        }}
      >
        <div className="relative w-full h-full overflow-hidden bg-zinc-900">
          <img
            src={image.url}
            alt={image.name}
            className="w-full h-full"
            style={{
              objectFit: image.objectFit,
              filter: filterStyle,
              transform: `scale(${image.scale}) translate(${image.offsetX}px, ${image.offsetY}px)`,
            }}
          />
        </div>
      </div>
    );
  }

  // Render Pure Image / None
  if (frameStyle === 'none') {
    return (
      <div
        id={`frame-none-${isSecondary ? 'sec' : 'prim'}`}
        className={`relative overflow-hidden ${className}`}
        style={{
          borderRadius: `${cornerRadius}px`,
          border: borderCss,
          ...style,
        }}
      >
        <img
          src={image.url}
          alt={image.name}
          className="w-full h-full block"
          style={{
            objectFit: image.objectFit,
            filter: filterStyle,
            transform: `scale(${image.scale}) translate(${image.offsetX}px, ${image.offsetY}px)`,
          }}
        />
      </div>
    );
  }

  // Render Borderless Clean Card
  if (frameStyle === 'borderless') {
    return (
      <div
        id={`frame-borderless-${isSecondary ? 'sec' : 'prim'}`}
        className={`relative overflow-hidden ring-1 ring-white/10 ${className}`}
        style={{
          borderRadius: `${cornerRadius}px`,
          border: borderCss,
          ...style,
        }}
      >
        <img
          src={image.url}
          alt={image.name}
          className="w-full h-full block"
          style={{
            objectFit: image.objectFit,
            filter: filterStyle,
            transform: `scale(${image.scale}) translate(${image.offsetX}px, ${image.offsetY}px)`,
          }}
        />
      </div>
    );
  }

  // Window Frames: macOS, Safari, Windows, Glass
  const isDarkHeader = darkModeFrame;
  const headerBg = frameStyle === 'glass'
    ? isDarkHeader ? 'bg-zinc-900/60 backdrop-blur-md' : 'bg-white/60 backdrop-blur-md'
    : isDarkHeader ? 'bg-[#18181b]' : 'bg-[#f4f4f5]';

  const headerTextColor = isDarkHeader ? 'text-zinc-300' : 'text-zinc-700';

  return (
    <div
      id={`frame-window-${isSecondary ? 'sec' : 'prim'}`}
      className={`relative flex flex-col overflow-hidden select-none ${className}`}
      style={{
        borderRadius: `${cornerRadius}px`,
        border: borderCss,
        ...style,
      }}
    >
      {/* Window Header Bar */}
      <div
        className={`flex items-center justify-between border-b shrink-0 transition-colors ${headerBg} ${
          isDarkHeader ? 'border-zinc-800/80 text-zinc-300' : 'border-zinc-200/80 text-zinc-700'
        }`}
        style={{ padding: `${headerPadY} ${headerPadX}` }}
      >
        {/* Left Side: Traffic Light Dots or Windows icon */}
        <div className="flex items-center" style={{ gap: headerGap }}>
          {controlsStyle === 'classic' && (
            <div className="flex items-center" style={{ gap: `${(6 * safeHeaderScale).toFixed(1)}px` }}>
              <span className="rounded-full bg-[#ff5f56] border border-[#e0443e] inline-block shadow-sm" style={{ width: dotSize, height: dotSize }} />
              <span className="rounded-full bg-[#ffbd2e] border border-[#dea123] inline-block shadow-sm" style={{ width: dotSize, height: dotSize }} />
              <span className="rounded-full bg-[#27c93f] border border-[#1aab29] inline-block shadow-sm" style={{ width: dotSize, height: dotSize }} />
            </div>
          )}

          {controlsStyle === 'minimal' && (
            <div className="flex items-center" style={{ gap: `${(6 * safeHeaderScale).toFixed(1)}px` }}>
              <span className={`rounded-full border ${isDarkHeader ? 'border-zinc-500 bg-zinc-600/30' : 'border-zinc-400 bg-zinc-300/50'}`} style={{ width: `${(10 * safeHeaderScale).toFixed(1)}px`, height: `${(10 * safeHeaderScale).toFixed(1)}px` }} />
              <span className={`rounded-full border ${isDarkHeader ? 'border-zinc-500 bg-zinc-600/30' : 'border-zinc-400 bg-zinc-300/50'}`} style={{ width: `${(10 * safeHeaderScale).toFixed(1)}px`, height: `${(10 * safeHeaderScale).toFixed(1)}px` }} />
              <span className={`rounded-full border ${isDarkHeader ? 'border-zinc-500 bg-zinc-600/30' : 'border-zinc-400 bg-zinc-300/50'}`} style={{ width: `${(10 * safeHeaderScale).toFixed(1)}px`, height: `${(10 * safeHeaderScale).toFixed(1)}px` }} />
            </div>
          )}

          {controlsStyle === 'monochrome' && (
            <div className="flex items-center" style={{ gap: `${(6 * safeHeaderScale).toFixed(1)}px` }}>
              <span className="rounded-full bg-zinc-400/60 inline-block" style={{ width: `${(10 * safeHeaderScale).toFixed(1)}px`, height: `${(10 * safeHeaderScale).toFixed(1)}px` }} />
              <span className="rounded-full bg-zinc-400/60 inline-block" style={{ width: `${(10 * safeHeaderScale).toFixed(1)}px`, height: `${(10 * safeHeaderScale).toFixed(1)}px` }} />
              <span className="rounded-full bg-zinc-400/60 inline-block" style={{ width: `${(10 * safeHeaderScale).toFixed(1)}px`, height: `${(10 * safeHeaderScale).toFixed(1)}px` }} />
            </div>
          )}

          {frameStyle === 'windows' && controlsStyle !== 'none' && (
            <div className="flex items-center gap-1 text-[11px] font-medium opacity-60">
              <span className="w-3 h-3 flex items-center justify-center">🗖</span>
            </div>
          )}
        </div>

        {/* Center: Safari URL Bar or Title */}
        {showUrlBar || frameStyle === 'safari' ? (
          <div
            className={`flex items-center justify-center gap-1.5 px-4 py-1 rounded-md text-xs font-mono max-w-[55%] truncate shadow-xs transition-colors ${
              isDarkHeader
                ? 'bg-zinc-800/90 text-zinc-300 border border-zinc-700/60'
                : 'bg-white/90 text-zinc-700 border border-zinc-200'
            }`}
            style={{ fontSize: headerFontSize }}
          >
            <Lock className="text-zinc-400 shrink-0" style={{ width: headerIconSize, height: headerIconSize }} />
            <span className="truncate">{urlText || 'https://app.screenhance.com'}</span>
          </div>
        ) : (
          windowTitle && (
            <div className={`font-medium truncate max-w-[60%] ${headerTextColor}`} style={{ fontSize: headerFontSize }}>
              {windowTitle}
            </div>
          )
        )}

        {/* Right Side: Window icons or spacer */}
        <div className="flex items-center gap-2">
          {frameStyle === 'safari' && (
            <div className="flex items-center gap-1 text-zinc-400">
              <Search style={{ width: headerIconSize, height: headerIconSize }} />
            </div>
          )}
          {frameStyle === 'windows' && controlsStyle !== 'none' && (
            <div className="flex items-center gap-3 text-xs opacity-60">
              <span>─</span>
              <span>□</span>
              <span>✕</span>
            </div>
          )}
          {frameStyle !== 'safari' && frameStyle !== 'windows' && (
            <div style={{ width: rightSpacer }} />
          )}
        </div>
      </div>

      {/* Screen Viewport */}
      <div className="relative w-full h-full overflow-hidden bg-zinc-900 flex-1">
        <img
          src={image.url}
          alt={image.name}
          className="w-full h-full block object-cover"
          style={{
            objectFit: image.objectFit,
            filter: filterStyle,
            transform: `scale(${image.scale}) translate(${image.offsetX}px, ${image.offsetY}px)`,
          }}
        />

        {/* Optional Glass / Glare Sheen Overlay */}
        {glareEffect && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.03) 45%, transparent 60%)',
            }}
          />
        )}
      </div>
    </div>
  );
};
