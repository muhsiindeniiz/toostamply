import type { QRState, GradientDirection } from '@/types/qrCode';
import type { Options } from 'qr-code-styling';

function gradientRotation(dir: GradientDirection): number {
  switch (dir) {
    case 'horizontal': return 0;
    case 'vertical': return Math.PI / 2;
    case 'diagonal': return Math.PI / 4;
    case 'radial': return 0;
  }
}

export function buildQROptions(
  state: QRState,
  data: string,
  size: number,
  instanceType: 'svg' | 'canvas'
): Options {
  const hasLogo = !!state.logoDataUrl;
  const ecl = hasLogo ? 'H' : 'M';

  const dotsOptions = {
    type: state.dotStyle,
  } as NonNullable<Options['dotsOptions']>;

  if (state.gradientEnabled) {
    dotsOptions.gradient = {
      type: state.gradientDirection === 'radial' ? 'radial' : 'linear',
      rotation: gradientRotation(state.gradientDirection),
      colorStops: [
        { offset: 0, color: state.dotColor },
        { offset: 1, color: state.gradientColor2 },
      ],
    };
  } else {
    dotsOptions.color = state.dotColor;
  }

  const backgroundOptions: Options['backgroundOptions'] = state.transparentBg
    ? { color: 'transparent' }
    : { color: state.bgColor };

  const imageOptions: Options['imageOptions'] = {
    hideBackgroundDots: hasLogo ? (state.logoWhiteBg || state.removeBgBehindLogo) : false,
    imageSize: hasLogo ? state.logoSize / 100 : 0.4,
    margin: hasLogo ? state.logoMargin : 0,
    crossOrigin: 'anonymous',
  };

  const options: Options = {
    width: size,
    height: size,
    type: instanceType,
    data,
    dotsOptions,
    cornersSquareOptions: {
      type: state.cornerSquareStyle,
      color: state.dotColor,
    },
    cornersDotOptions: {
      type: state.cornerDotStyle,
      color: state.dotColor,
    },
    backgroundOptions,
    imageOptions,
    qrOptions: {
      errorCorrectionLevel: ecl,
    },
  };

  if (hasLogo && !state.logoAsBackground) {
    options.image = state.logoDataUrl!;
  }

  return options;
}
