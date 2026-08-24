import { toPng, toJpeg, toBlob, toSvg } from 'html-to-image';
import confetti from 'canvas-confetti';

export type ExportFormat = 'png' | 'jpeg' | 'webp' | 'svg';

export interface ExportOptions {
  format: ExportFormat;
  scale: 1 | 2 | 3 | 4;
  quality?: number; // 0.1 to 1 for jpeg/webp
  fileName?: string;
  transparentBg?: boolean;
}

export const exportMockupImage = async (
  element: HTMLElement,
  options: ExportOptions
): Promise<string> => {
  const {
    format = 'png',
    scale = 2,
    quality = 0.95,
    fileName = `mockup-${Date.now()}`,
    transparentBg = false,
  } = options;

  const htmlToImageOptions = {
    pixelRatio: scale,
    quality: format === 'jpeg' ? quality : undefined,
    cacheBust: true,
    backgroundColor: transparentBg ? 'transparent' : undefined,
    style: {
      transform: 'none',
      margin: '0',
    },
    filter: (node: HTMLElement) => {
      // Exclude resize handles or overlay edit toolbars if any
      if (node.classList && node.classList.contains('no-export')) {
        return false;
      }
      return true;
    },
  };

  let dataUrl = '';

  if (format === 'png') {
    dataUrl = await toPng(element, htmlToImageOptions);
  } else if (format === 'jpeg') {
    dataUrl = await toJpeg(element, htmlToImageOptions);
  } else if (format === 'svg') {
    dataUrl = await toSvg(element, htmlToImageOptions);
  } else if (format === 'webp') {
    // Canvas conversion for WebP
    const blob = await toBlob(element, { ...htmlToImageOptions, type: 'image/webp' });
    if (blob) {
      dataUrl = URL.createObjectURL(blob);
    } else {
      dataUrl = await toPng(element, htmlToImageOptions);
    }
  }

  // Trigger download
  const link = document.createElement('a');
  link.download = `${fileName}.${format === 'jpeg' ? 'jpg' : format}`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Trigger festive celebratory confetti
  triggerConfetti();

  return dataUrl;
};

export const copyMockupToClipboard = async (
  element: HTMLElement,
  scale: number = 2
): Promise<boolean> => {
  try {
    const blob = await toBlob(element, {
      pixelRatio: scale,
      cacheBust: true,
    });

    if (!blob) {
      throw new Error('Failed to generate image blob');
    }

    // Try modern Clipboard API
    if (navigator.clipboard && window.ClipboardItem) {
      await navigator.clipboard.write([
        new ClipboardItem({
          'image/png': blob,
        }),
      ]);
      triggerConfetti();
      return true;
    }
    return false;
  } catch (err) {
    console.error('Failed to copy to clipboard:', err);
    throw err;
  }
};

export const triggerConfetti = () => {
  try {
    confetti({
      particleCount: 75,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#2563eb', '#38bdf8', '#818cf8', '#ec4899', '#10b981'],
    });
  } catch (e) {
    console.log('Confetti trigger skipped', e);
  }
};
