import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MockupConfig } from './types';
import { DEFAULT_CONFIG, TEMPLATE_PRESETS } from './constants/templates';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { CanvasStage } from './components/CanvasStage';
import { ExportModal } from './components/ExportModal';

export default function App() {
  const [config, setConfig] = useState<MockupConfig>(DEFAULT_CONFIG);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  // Handle template selection
  const handleApplyTemplate = (templateId: string) => {
    const foundTemplate = TEMPLATE_PRESETS.find((t) => t.id === templateId);
    if (!foundTemplate) return;

    setConfig((prev) => ({
      ...prev,
      ...foundTemplate.config,
      // Retain custom user images if present
      images: {
        primary: {
          ...prev.images.primary,
          ...(foundTemplate.config.images?.primary || {}),
        },
        secondary: {
          ...prev.images.secondary,
          ...(foundTemplate.config.images?.secondary || {}),
        },
        screens: foundTemplate.config.layout === 'multi-screen-grid'
          ? Array.from({ length: 8 }, (_, index) => ({
              ...(prev.images.screens?.[index] || (index % 2 === 0 ? prev.images.primary : prev.images.secondary)),
              ...(foundTemplate.config.images?.screens?.[index] || {}),
            }))
          : prev.images.screens,
      },
    }));

    showToast(`Applied "${foundTemplate.name}" template`);
  };

  // Reset to default
  const handleReset = () => {
    setConfig(DEFAULT_CONFIG);
    showToast('Reset to default template');
  };

  // Handle drag and drop image onto canvas
  const handleImageDrop = (file: File, targetSlot: 'primary' | 'secondary' = 'primary') => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setConfig((prev) => ({
        ...prev,
        images: {
          ...prev.images,
          [targetSlot]: {
            ...prev.images[targetSlot],
            url: result,
            name: file.name,
          },
        },
      }));
      showToast(`Uploaded ${file.name} to ${targetSlot} frame`);
    };
    reader.readAsDataURL(file);
  };

  // Listen for Clipboard Paste (Ctrl+V / Cmd+V anywhere on window)
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          if (file) {
            handleImageDrop(file, 'primary');
            e.preventDefault();
            break;
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [showToast]);

  return (
    <div
      id="framely-app-root"
      className="flex flex-col h-screen w-screen bg-[#090a0f] text-zinc-100 overflow-hidden font-sans antialiased selection:bg-zinc-700 selection:text-white"
    >
      {/* Top Navbar */}
      <Navbar
        config={config}
        onChange={setConfig}
        onReset={handleReset}
        onOpenExport={() => setIsExportModalOpen(true)}
        stageRef={stageRef}
        zoomLevel={zoomLevel}
        setZoomLevel={setZoomLevel}
      />

      {/* Main Studio Body: Canvas + Controls Sidebar */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {/* Central Canvas Workspace */}
        <CanvasStage
          config={config}
          stageRef={stageRef}
          onImageDrop={handleImageDrop}
          zoomLevel={zoomLevel}
          updateConfig={setConfig}
        />

        {/* Right Settings & Customization Sidebar */}
        <Sidebar
          config={config}
          onChange={setConfig}
          onApplyTemplate={handleApplyTemplate}
        />
      </div>

      {/* Export High-Res Dialog Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        stageRef={stageRef}
        canvasName={config.name}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div
          id="framely-toast"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-3.5 py-2 rounded-lg bg-[#141722] text-zinc-200 text-xs font-medium shadow-xl border border-[#24283b] flex items-center gap-2 backdrop-blur-md transition-opacity"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
