export type QRType =
  | 'website'
  | 'wifi'
  | 'vcard'
  | 'email'
  | 'sms'
  | 'whatsapp'
  | 'location'
  | 'text'
  | 'phone'
  | 'appstore'
  | 'bitcoin'
  | 'event';

export type DotStyle =
  | 'square'
  | 'rounded'
  | 'dots'
  | 'classy'
  | 'classy-rounded'
  | 'extra-rounded';

export type CornerSquareStyle = 'square' | 'extra-rounded' | 'dot';

export type CornerDotStyle = 'square' | 'extra-rounded' | 'dot';

export type GradientDirection = 'horizontal' | 'vertical' | 'diagonal' | 'radial';

export type FrameStyle =
  | 'none'
  | 'border'
  | 'banner'
  | 'badge'
  | 'market-bag'
  | 'ticket'
  | 'stamp'
  | 'ribbon'
  | 'circle'
  | 'chat-bubble'
  | 'arrow'
  | 'tag';

/** A shape preset combines dot + cornerSquare + cornerDot into one click */
export type ShapePreset =
  | 'classic'
  | 'modern'
  | 'bubble'
  | 'elegant'
  | 'luxury'
  | 'soft'
  | 'retro'
  | 'minimal'
  | 'bold'
  | 'tech';

export type ShapeBorderStyle =
  | 'solid'
  | 'dashed'
  | 'dotted'
  | 'double'
  | 'groove'
  | 'ridge'
  | 'shadow'
  | 'glow'
  | 'gradient-border'
  | 'none';

export type ShapeCenterStyle =
  | 'default'
  | 'circle'
  | 'rounded-square'
  | 'diamond'
  | 'hexagon'
  | 'star'
  | 'heart'
  | 'shield'
  | 'cloud'
  | 'cross';

export type ExportSize = 512 | 1024 | 2048;

export interface QRState {
  activeType: QRType;

  // Website
  url: string;

  // WiFi
  wifiSsid: string;
  wifiPassword: string;
  wifiEncryption: 'WPA' | 'WEP' | 'nopass';
  wifiHidden: boolean;

  // vCard
  vcardFirstName: string;
  vcardLastName: string;
  vcardPhoneMobile: string;
  vcardPhoneWork: string;
  vcardEmail: string;
  vcardCompany: string;
  vcardJobTitle: string;
  vcardWebsite: string;
  vcardAddress: string;

  // Email
  emailTo: string;
  emailSubject: string;
  emailBody: string;

  // SMS
  smsPhone: string;
  smsMessage: string;

  // WhatsApp
  whatsappPhone: string;
  whatsappMessage: string;

  // Location
  locationLat: string;
  locationLng: string;

  // Text
  textContent: string;

  // Phone
  phoneNumber: string;

  // App Store
  appStoreIos: string;
  appStoreAndroid: string;

  // Bitcoin
  bitcoinAddress: string;
  bitcoinAmount: string;
  bitcoinMessage: string;

  // Event
  eventName: string;
  eventLocation: string;
  eventStartDate: string;
  eventEndDate: string;
  eventDescription: string;

  // Design - Colors
  dotColor: string;
  bgColor: string;
  gradientEnabled: boolean;
  gradientColor2: string;
  gradientDirection: GradientDirection;
  transparentBg: boolean;

  // Design - Shape (dot + corner combo)
  dotStyle: DotStyle;
  cornerSquareStyle: CornerSquareStyle;
  cornerDotStyle: CornerDotStyle;
  activeShapePreset: ShapePreset | null;

  // Design - Shape Border
  shapeBorderStyle: ShapeBorderStyle;
  shapeBorderColor: string;
  shapeBorderWidth: number;

  // Design - Shape Center
  shapeCenterStyle: ShapeCenterStyle;

  // Design - Logo
  logoFile: File | null;
  logoDataUrl: string | null;
  logoSize: number;
  logoMargin: number;
  logoWhiteBg: boolean;
  logoAsBackground: boolean;
  logoBgOpacity: number;
  removeBgBehindLogo: boolean;

  // Frame
  frameEnabled: boolean;
  frameStyle: FrameStyle;
  frameCtaText: string;
  frameColor: string;
  frameCtaTextColor: string;
  frameCtaFont: string;

  // Template
  activeTemplate: number | null;

  // Export
  exportSize: ExportSize;

  // Batch
  batchText: string;
}

export const defaultQRState: QRState = {
  activeType: 'website',
  url: 'https://www.toostamply.com',

  wifiSsid: 'MyNetwork',
  wifiPassword: 'password123',
  wifiEncryption: 'WPA',
  wifiHidden: false,

  vcardFirstName: 'John',
  vcardLastName: 'Doe',
  vcardPhoneMobile: '+1 555 123 4567',
  vcardPhoneWork: '',
  vcardEmail: 'john@example.com',
  vcardCompany: 'Acme Inc.',
  vcardJobTitle: '',
  vcardWebsite: '',
  vcardAddress: '',

  emailTo: 'hello@example.com',
  emailSubject: 'Hello',
  emailBody: '',

  smsPhone: '+1 555 000 0000',
  smsMessage: 'Hi there!',

  whatsappPhone: '+1 555 000 0000',
  whatsappMessage: 'Hello!',

  locationLat: '37.7749',
  locationLng: '-122.4194',

  textContent: 'Hello World',

  phoneNumber: '+1 555 000 0000',

  appStoreIos: 'https://apps.apple.com/app/example/id123456789',
  appStoreAndroid: '',

  bitcoinAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
  bitcoinAmount: '0.001',
  bitcoinMessage: '',

  eventName: 'Meeting',
  eventLocation: 'Conference Room',
  eventStartDate: '',
  eventEndDate: '',
  eventDescription: '',

  dotColor: '#000000',
  bgColor: '#ffffff',
  gradientEnabled: false,
  gradientColor2: '#6366f1',
  gradientDirection: 'diagonal',
  transparentBg: false,

  dotStyle: 'rounded',
  cornerSquareStyle: 'extra-rounded',
  cornerDotStyle: 'dot',
  activeShapePreset: 'modern',

  shapeBorderStyle: 'none',
  shapeBorderColor: '#000000',
  shapeBorderWidth: 2,

  shapeCenterStyle: 'default',

  logoFile: null,
  logoDataUrl: null,
  logoSize: 30,
  logoMargin: 6,
  logoWhiteBg: true,
  logoAsBackground: false,
  logoBgOpacity: 25,
  removeBgBehindLogo: false,

  frameEnabled: false,
  frameStyle: 'banner',
  frameCtaText: 'SCAN ME',
  frameColor: '#000000',
  frameCtaTextColor: '#ffffff',
  frameCtaFont: 'Inter',

  activeTemplate: 1,

  exportSize: 1024,

  batchText: '',
};
