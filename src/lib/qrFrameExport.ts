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
    case 'market-bag': {
      const padX = Math.round(32 * scale);
      const padTop = Math.round(100 * scale);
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
    case 'ticket': {
      const padX = Math.round(32 * scale);
      const padTop = Math.round(24 * scale);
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
    case 'stamp': {
      const pad = Math.round(36 * scale);
      const padBottom = Math.round(72 * scale);
      return {
        totalWidth: exportSize + pad * 2,
        totalHeight: exportSize + pad + padBottom,
        qrX: pad,
        qrY: pad,
        qrSize: exportSize,
        ctaY: exportSize + pad,
        ctaHeight: padBottom,
      };
    }
    case 'ribbon': {
      const pad = Math.round(24 * scale);
      const ribbonH = Math.round(72 * scale);
      return {
        totalWidth: exportSize + pad * 2 + Math.round(20 * scale),
        totalHeight: exportSize + pad * 2 + ribbonH,
        qrX: pad + Math.round(10 * scale),
        qrY: pad,
        qrSize: exportSize,
        ctaY: exportSize + pad * 2,
        ctaHeight: ribbonH,
      };
    }
    case 'circle': {
      const diameter = Math.round(exportSize * 1.45);
      const pad = Math.round((diameter - exportSize) / 2);
      return {
        totalWidth: diameter,
        totalHeight: diameter,
        qrX: pad,
        qrY: pad - Math.round(16 * scale),
        qrSize: exportSize,
        ctaY: pad + exportSize - Math.round(16 * scale),
        ctaHeight: Math.round(60 * scale),
      };
    }
    case 'chat-bubble': {
      const pad = Math.round(24 * scale);
      const tailH = Math.round(40 * scale);
      const padBottom = Math.round(60 * scale);
      return {
        totalWidth: exportSize + pad * 2,
        totalHeight: exportSize + pad * 2 + tailH + padBottom,
        qrX: pad,
        qrY: pad,
        qrSize: exportSize,
        ctaY: exportSize + pad,
        ctaHeight: padBottom,
      };
    }
    case 'arrow': {
      const pad = Math.round(24 * scale);
      const arrowH = Math.round(48 * scale);
      const ctaH = Math.round(64 * scale);
      return {
        totalWidth: exportSize + pad * 2,
        totalHeight: exportSize + pad * 2 + arrowH + ctaH,
        qrX: pad,
        qrY: pad,
        qrSize: exportSize,
        ctaY: exportSize + pad,
        ctaHeight: ctaH,
      };
    }
    case 'tag': {
      const padX = Math.round(32 * scale);
      const padTop = Math.round(48 * scale);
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

function drawFrameShape(ctx: CanvasRenderingContext2D, state: QRState, dims: FrameDimensions) {
  const { totalWidth, totalHeight } = dims;
  const scale = state.exportSize / 1024;

  ctx.fillStyle = state.frameColor;

  switch (state.frameStyle) {
    case 'border':
    case 'banner':
    case 'badge':
      ctx.fillRect(0, 0, totalWidth, totalHeight);
      break;

    case 'market-bag': {
      const r = Math.round(24 * scale);
      const handleW = Math.round(160 * scale);
      const handleH = Math.round(70 * scale);
      const cx = totalWidth / 2;

      // Bag body
      ctx.beginPath();
      ctx.moveTo(0, dims.qrY - Math.round(10 * scale));
      ctx.lineTo(0, totalHeight - r);
      ctx.quadraticCurveTo(0, totalHeight, r, totalHeight);
      ctx.lineTo(totalWidth - r, totalHeight);
      ctx.quadraticCurveTo(totalWidth, totalHeight, totalWidth, totalHeight - r);
      ctx.lineTo(totalWidth, dims.qrY - Math.round(10 * scale));
      ctx.closePath();
      ctx.fill();

      // Handles
      ctx.strokeStyle = state.frameColor;
      ctx.lineWidth = Math.round(8 * scale);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - handleW / 2, dims.qrY - Math.round(10 * scale));
      ctx.quadraticCurveTo(cx - handleW / 2, dims.qrY - handleH - Math.round(10 * scale), cx, dims.qrY - handleH - Math.round(10 * scale));
      ctx.quadraticCurveTo(cx + handleW / 2, dims.qrY - handleH - Math.round(10 * scale), cx + handleW / 2, dims.qrY - Math.round(10 * scale));
      ctx.stroke();
      break;
    }

    case 'ticket': {
      const notchR = Math.round(16 * scale);
      const notchY = dims.ctaY;

      ctx.fillRect(0, 0, totalWidth, totalHeight);

      // Cut out notches
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(0, notchY, notchR, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(totalWidth, notchY, notchR, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';

      // Perforated line
      ctx.strokeStyle = state.frameCtaTextColor;
      ctx.setLineDash([Math.round(6 * scale), Math.round(6 * scale)]);
      ctx.lineWidth = Math.round(2 * scale);
      ctx.beginPath();
      ctx.moveTo(notchR + Math.round(4 * scale), notchY);
      ctx.lineTo(totalWidth - notchR - Math.round(4 * scale), notchY);
      ctx.stroke();
      ctx.setLineDash([]);
      break;
    }

    case 'stamp': {
      const dotR = Math.round(6 * scale);
      const dotSpacing = Math.round(18 * scale);

      ctx.fillRect(0, 0, totalWidth, totalHeight);

      // Cut out stamp perforations
      ctx.globalCompositeOperation = 'destination-out';
      for (let x = dotR; x < totalWidth; x += dotSpacing) {
        ctx.beginPath();
        ctx.arc(x, 0, dotR, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, totalHeight, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let y = dotR; y < totalHeight; y += dotSpacing) {
        ctx.beginPath();
        ctx.arc(0, y, dotR, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(totalWidth, y, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
      break;
    }

    case 'ribbon': {
      const tailW = Math.round(10 * scale);
      const r = Math.round(8 * scale);

      // Main box
      ctx.beginPath();
      ctx.roundRect(tailW, 0, totalWidth - tailW * 2, dims.ctaY, r);
      ctx.fill();

      // Ribbon banner
      const ry = dims.ctaY;
      const rh = dims.ctaHeight;
      ctx.beginPath();
      ctx.moveTo(0, ry);
      ctx.lineTo(totalWidth, ry);
      ctx.lineTo(totalWidth, ry + rh);
      ctx.lineTo(totalWidth - tailW, ry + rh - Math.round(12 * scale));
      ctx.lineTo(tailW, ry + rh - Math.round(12 * scale));
      ctx.lineTo(0, ry + rh);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'circle': {
      const cx = totalWidth / 2;
      const cy = totalHeight / 2;
      const r = Math.min(totalWidth, totalHeight) / 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'chat-bubble': {
      const r = Math.round(16 * scale);
      const tailH = Math.round(40 * scale);
      const bodyH = totalHeight - tailH;
      const cx = totalWidth / 2;

      ctx.beginPath();
      ctx.roundRect(0, 0, totalWidth, bodyH, r);
      ctx.fill();

      // Tail
      ctx.beginPath();
      ctx.moveTo(cx - Math.round(24 * scale), bodyH - 1);
      ctx.lineTo(cx, bodyH + tailH);
      ctx.lineTo(cx + Math.round(24 * scale), bodyH - 1);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'arrow': {
      const r = Math.round(8 * scale);
      const arrowH = Math.round(48 * scale);
      const boxH = totalHeight - arrowH;
      const cx = totalWidth / 2;

      ctx.beginPath();
      ctx.roundRect(0, 0, totalWidth, boxH, r);
      ctx.fill();

      // Arrow
      ctx.beginPath();
      ctx.moveTo(cx - Math.round(60 * scale), boxH - 1);
      ctx.lineTo(cx, boxH + arrowH);
      ctx.lineTo(cx + Math.round(60 * scale), boxH - 1);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'tag': {
      const r = Math.round(8 * scale);
      const cx = totalWidth / 2;
      const holeR = Math.round(14 * scale);

      // Tag body with pointed bottom
      ctx.beginPath();
      ctx.moveTo(r, 0);
      ctx.lineTo(totalWidth - r, 0);
      ctx.quadraticCurveTo(totalWidth, 0, totalWidth, r);
      ctx.lineTo(totalWidth, totalHeight - Math.round(40 * scale));
      ctx.lineTo(cx, totalHeight);
      ctx.lineTo(0, totalHeight - Math.round(40 * scale));
      ctx.lineTo(0, r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.closePath();
      ctx.fill();

      // Hole
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(cx, Math.round(28 * scale), holeR, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';

      // Hole ring
      ctx.strokeStyle = state.frameCtaTextColor;
      ctx.lineWidth = Math.round(2 * scale);
      ctx.beginPath();
      ctx.arc(cx, Math.round(28 * scale), holeR, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    default:
      ctx.fillRect(0, 0, totalWidth, totalHeight);
  }
}

function applyClipPath(
  ctx: CanvasRenderingContext2D,
  style: QRState['shapeCenterStyle'],
  x: number, y: number, size: number
) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  const r = size / 2;

  ctx.beginPath();
  switch (style) {
    case 'circle':
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      break;
    case 'rounded-square': {
      const rr = size * 0.12;
      ctx.roundRect(x, y, size, size, rr);
      break;
    }
    case 'diamond':
      ctx.moveTo(cx, y);
      ctx.lineTo(x + size, cy);
      ctx.lineTo(cx, y + size);
      ctx.lineTo(x, cy);
      ctx.closePath();
      break;
    case 'hexagon':
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 2;
        const px = cx + r * Math.cos(a);
        const py = cy + r * Math.sin(a);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      break;
    case 'star':
      for (let i = 0; i < 10; i++) {
        const sr = i % 2 === 0 ? r : r * 0.5;
        const a = (Math.PI / 5) * i - Math.PI / 2;
        const px = cx + sr * Math.cos(a);
        const py = cy + sr * Math.sin(a);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      break;
    case 'shield':
      ctx.moveTo(cx, y);
      ctx.lineTo(x + size, y + size * 0.15);
      ctx.lineTo(x + size, y + size * 0.6);
      ctx.quadraticCurveTo(x + size, y + size * 0.85, cx, y + size);
      ctx.quadraticCurveTo(x, y + size * 0.85, x, y + size * 0.6);
      ctx.lineTo(x, y + size * 0.15);
      ctx.closePath();
      break;
    case 'cross':
      ctx.moveTo(x + size * 0.33, y);
      ctx.lineTo(x + size * 0.67, y);
      ctx.lineTo(x + size * 0.67, y + size * 0.33);
      ctx.lineTo(x + size, y + size * 0.33);
      ctx.lineTo(x + size, y + size * 0.67);
      ctx.lineTo(x + size * 0.67, y + size * 0.67);
      ctx.lineTo(x + size * 0.67, y + size);
      ctx.lineTo(x + size * 0.33, y + size);
      ctx.lineTo(x + size * 0.33, y + size * 0.67);
      ctx.lineTo(x, y + size * 0.67);
      ctx.lineTo(x, y + size * 0.33);
      ctx.lineTo(x + size * 0.33, y + size * 0.33);
      ctx.closePath();
      break;
    default:
      // heart, cloud, default: use rectangular clip
      ctx.rect(x, y, size, size);
      break;
  }
}

function drawShapeBorder(
  ctx: CanvasRenderingContext2D,
  state: QRState,
  dims: FrameDimensions
) {
  const { qrX, qrY, qrSize } = dims;
  const bw = state.shapeBorderWidth * (state.exportSize / 1024);
  ctx.strokeStyle = state.shapeBorderColor;
  ctx.lineWidth = bw;

  switch (state.shapeBorderStyle) {
    case 'dashed':
      ctx.setLineDash([bw * 4, bw * 2]);
      ctx.strokeRect(qrX, qrY, qrSize, qrSize);
      ctx.setLineDash([]);
      break;
    case 'dotted':
      ctx.setLineDash([bw, bw * 2]);
      ctx.lineCap = 'round';
      ctx.strokeRect(qrX, qrY, qrSize, qrSize);
      ctx.setLineDash([]);
      break;
    case 'double':
      ctx.lineWidth = bw * 0.5;
      ctx.strokeRect(qrX - bw, qrY - bw, qrSize + bw * 2, qrSize + bw * 2);
      ctx.strokeRect(qrX + bw, qrY + bw, qrSize - bw * 2, qrSize - bw * 2);
      break;
    case 'shadow':
      ctx.fillStyle = state.shapeBorderColor + '40';
      ctx.fillRect(qrX + bw * 2, qrY + bw * 2, qrSize, qrSize);
      ctx.strokeRect(qrX, qrY, qrSize, qrSize);
      break;
    case 'glow': {
      ctx.shadowColor = state.shapeBorderColor;
      ctx.shadowBlur = bw * 4;
      ctx.strokeRect(qrX, qrY, qrSize, qrSize);
      ctx.shadowBlur = 0;
      break;
    }
    default:
      // solid, groove, ridge, gradient-border
      ctx.strokeRect(qrX, qrY, qrSize, qrSize);
      break;
  }
}

export async function exportWithFrame(state: QRState): Promise<Blob> {
  const data = buildQRData(state);
  const dims = getFrameDimensions(state.frameStyle, state.exportSize);

  const canvas = document.createElement('canvas');
  canvas.width = dims.totalWidth;
  canvas.height = dims.totalHeight;
  const ctx = canvas.getContext('2d')!;

  // Draw frame shape
  drawFrameShape(ctx, state, dims);

  // Draw QR background area
  if (state.frameStyle !== 'none') {
    ctx.fillStyle = state.transparentBg ? 'transparent' : state.bgColor;
    if (state.frameStyle === 'circle') {
      // For circle frame, clip QR area to not overflow
      ctx.fillRect(dims.qrX, dims.qrY, dims.qrSize, dims.qrSize);
    } else {
      ctx.fillRect(dims.qrX, dims.qrY, dims.qrSize, dims.qrSize);
    }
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
    // Apply center style clipping if needed
    const clip = state.shapeCenterStyle !== 'default';
    if (clip) {
      ctx.save();
      applyClipPath(ctx, state.shapeCenterStyle, dims.qrX, dims.qrY, dims.qrSize);
      ctx.clip();
    }
    ctx.drawImage(qrCanvas, dims.qrX, dims.qrY, dims.qrSize, dims.qrSize);
    if (clip) ctx.restore();

    // Draw shape border
    if (state.shapeBorderStyle !== 'none') {
      drawShapeBorder(ctx, state, dims);
    }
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
