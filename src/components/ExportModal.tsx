import React, { useState } from 'react';
import { exportMockupImage, copyMockupToClipboard, ExportFormat } from '../utils/exportImage';
import { Download, Copy, Check, X, Sparkles, Image, ShieldCheck, Loader2 } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  stageRef: React.RefObject<HTMLDivElement | null>;
  canvasName: string;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  stageRef,
  canvasName,
}) => {
  const [format, setFormat] = useState<ExportFormat>('png');
  const [scale, setScale] = useState<1 | 2 | 3 | 4>(2);
  const [quality, setQuality] = useState<number>(0.95);
  const [fileName, setFileName] = useState<string>(canvasName || 'framely-mockup');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [isCopying, setIsCopying] = useState<boolean>(false);
  const [copySuccess, setCopySuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleDownload = async () => {
    if (!stageRef.current) return;
    try {
      setIsExporting(true);
      await exportMockupImage(stageRef.current, {
        format,
        scale,
        quality,
        fileName: fileName.trim() || 'framely-mockup',
      });
      setIsExporting(false);
      onClose();
    } catch (err) {
      console.error('Export failed:', err);
      setIsExporting(false);
      alert('Export failed. Please try again with 1x or 2x scale.');
    }
  };

  const handleCopyClipboard = async () => {
    if (!stageRef.current) return;
    try {
      setIsCopying(true);
      await copyMockupToClipboard(stageRef.current, scale);
      setIsCopying(false);
      setCopySuccess(true);
      setTimeout(() => {
        setCopySuccess(false);
        onClose();
      }, 1400);
    } catch (err) {
      console.error('Copy failed:', err);
      setIsCopying(false);
      alert('Could not copy image to clipboard in this browser.');
    }
  };

  return (
    <div
      id="export-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        id="export-modal-container"
        className="w-full max-w-md bg-[#12141c] border border-[#1e2230] rounded-xl shadow-2xl p-5 text-zinc-100 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1e2230] pb-3.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-200 flex items-center justify-center">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Export Mockup</h3>
              <p className="text-[11px] text-zinc-500">Render high-resolution asset</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Export Formats */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Format
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {[
              { id: 'png', name: 'PNG', desc: 'Lossless' },
              { id: 'jpeg', name: 'JPEG', desc: 'Compact' },
              { id: 'webp', name: 'WebP', desc: 'Web' },
              { id: 'svg', name: 'SVG', desc: 'Vector' },
            ].map((f) => (
              <button
                key={f.id}
                id={`export-format-${f.id}`}
                onClick={() => setFormat(f.id as ExportFormat)}
                className={`p-2 rounded-lg border text-center transition-colors ${
                  format === f.id
                    ? 'border-zinc-500 bg-zinc-800 text-white font-medium shadow-xs'
                    : 'border-[#1e2230] bg-[#0a0c11] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                <div className="text-xs font-semibold">{f.name}</div>
                <div className="text-[9px] text-zinc-500 mt-0.5">{f.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Resolution Scale */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Resolution Scale
            </label>
            <span className="text-[11px] text-zinc-400 font-mono">
              {scale === 1 && '1x (1080p)'}
              {scale === 2 && '2x (2K Retina)'}
              {scale === 3 && '3x (3K Sharp)'}
              {scale === 4 && '4x (4K UHD)'}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {([1, 2, 3, 4] as const).map((s) => (
              <button
                key={s}
                id={`export-scale-${s}x`}
                onClick={() => setScale(s)}
                className={`py-1.5 px-2 rounded-lg border text-xs font-medium transition-colors ${
                  scale === s
                    ? 'border-zinc-500 bg-zinc-800 text-white font-semibold shadow-xs'
                    : 'border-[#1e2230] bg-[#0a0c11] text-zinc-400 hover:bg-zinc-800'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>

        {/* Quality slider for JPEG */}
        {format === 'jpeg' && (
          <div className="space-y-1.5 p-2.5 rounded-lg bg-[#0a0c11] border border-[#1e2230]">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400">JPEG Quality</span>
              <span className="text-zinc-200 font-mono text-[11px]">{Math.round(quality * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.6"
              max="1"
              step="0.05"
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full accent-zinc-200 h-1 bg-zinc-800 rounded cursor-pointer"
            />
          </div>
        )}

        {/* File Name */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            File Name
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="framely-mockup"
              className="flex-1 px-3 py-1.5 rounded-lg bg-[#0a0c11] border border-[#1e2230] text-xs text-zinc-100 focus:outline-hidden focus:border-zinc-500 transition-colors"
            />
            <span className="text-xs font-mono text-zinc-500">.{format === 'jpeg' ? 'jpg' : format}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-[#1e2230] flex flex-col sm:flex-row gap-2">
          <button
            id="modal-copy-btn"
            onClick={handleCopyClipboard}
            disabled={isCopying || isExporting}
            className="flex-1 py-2 px-3 rounded-lg border border-[#1e2230] bg-zinc-900 hover:bg-zinc-800 text-xs font-medium text-zinc-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
          >
            {isCopying ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-zinc-400" />
            ) : copySuccess ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-medium">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-zinc-400" />
                <span>Copy Image</span>
              </>
            )}
          </button>

          <button
            id="modal-download-btn"
            onClick={handleDownload}
            disabled={isExporting || isCopying}
            className="flex-1 py-2 px-3 rounded-lg bg-white hover:bg-zinc-200 text-xs font-semibold text-zinc-950 flex items-center justify-center gap-1.5 transition-colors shadow-xs cursor-pointer disabled:opacity-50"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-zinc-950" />
                <span>Rendering...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
