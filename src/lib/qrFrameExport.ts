import type { QRState, FrameStyle } from '@/types/qrCode';
import QRCodeStyling from 'qr-code-styling';
import { buildQROptions } from './qrBuilder';
import { buildQRData } from './qrDataBuilder';

interface FrameDimensions {
  totalWidth: number;
  totalHeight: number;
  qrX: number;
  qrY: number;
  qrSize: number;
  ctaY: number;
  ctaHeight: number;
}

function getFrameDimensions(frameStyle: FrameStyle, exportSize: number): FrameDimensions {
  const scale = exportSize / 1024;
  switch (frameStyle) {
    case 'border': {
      const pad = Math.round(24 * scale);
      return {
        totalWidth: exportSize + pad * 2,
        totalHeight: exportSize + pad * 2,
        qrX: pad,
        qrY: pad,
        qrSize: exportSize,
        ctaY: 0,
        ctaHeight: 0,
      };
    }
    case 'banner': {
      const pad = Math.round(16 * scale);
      const bannerH = Math.round(80 * scale);
      return {
        totalWidth: exportSize + pad * 2,
        totalHeight: exportSize + pad * 2 + bannerH,
        qrX: pad,
        qrY: pad,
        qrSize: exportSize,
        ctaY: exportSize + pad * 2,
        ctaHeight: bannerH,
      };
    }
    case 'badge': {
      const padX = Math.round(40 * scale);
      const padTop = Math.round(40 * scale);
      const padBottom = Math.round(80 * scale);
      return {
        totalWidth: exportSize + padX * 2,
        totalHeight: exportSize + padTop + padBottom,
        qrX: padX,
        qrY: padTop,
        qrSize: exportSize,
        ctaY: exportSize + padTop,
        ctaHeight: padBottom,
      };
    }
    default:
      return {
        totalWidth: exportSize,
        totalHeight: exportSize,
        qrX: 0,
        qrY: 0,
        qrSize: exportSize,
        ctaY: 0,
        ctaHeight: 0,
      };
  }
}

export async function exportWithFrame(state: QRState): Promise<Blob> {
  const data = buildQRData(state);
  const dims = getFrameDimensions(state.frameStyle, state.exportSize);

  const canvas = document.createElement('canvas');
  canvas.width = dims.totalWidth;
  canvas.height = dims.totalHeight;
  const ctx = canvas.getContext('2d')!;

  // Fill frame background
  ctx.fillStyle = state.frameColor;
  ctx.fillRect(0, 0, dims.totalWidth, dims.totalHeight);

  // Draw white QR background area
  if (state.frameStyle !== 'none') {
    ctx.fillStyle = state.transparentBg ? 'transparent' : state.bgColor;
    ctx.fillRect(dims.qrX, dims.qrY, dims.qrSize, dims.qrSize);
  }

  // Generate QR on a temp canvas
  const qrOptions = buildQROptions(state, data, dims.qrSize, 'canvas');
  const tempDiv = document.createElement('div');
  tempDiv.style.position = 'fixed';
  tempDiv.style.left = '-9999px';
  document.body.appendChild(tempDiv);

  const qrInstance = new QRCodeStyling(qrOptions);
  qrInstance.append(tempDiv);

  // Wait for render
  await new Promise((r) => setTimeout(r, 200));

  const qrCanvas = tempDiv.querySelector('canvas');
  if (qrCanvas) {
    ctx.drawImage(qrCanvas, dims.qrX, dims.qrY, dims.qrSize, dims.qrSize);
  }

  document.body.removeChild(tempDiv);

  // Draw CTA text
  if (state.frameStyle !== 'none' && dims.ctaHeight > 0 && state.frameCtaText) {
    const fontSize = Math.round(dims.ctaHeight * 0.35);
    ctx.fillStyle = state.frameCtaTextColor;
    ctx.font = `bold ${fontSize}px ${state.frameCtaFont}, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      state.frameCtaText,
      dims.totalWidth / 2,
      dims.ctaY + dims.ctaHeight / 2
    );
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Canvas toBlob failed'))),
      'image/png'
    );
  });
}
