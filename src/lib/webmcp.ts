type WebMCPTool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
};

type NavigatorWithModelContext = Navigator & {
  modelContext?: {
    provideContext: (context: { tools: WebMCPTool[] }) => void;
  };
};

const navigate = (path: string) => {
  if (typeof window !== 'undefined') {
    window.location.assign(path);
  }
  return { ok: true, navigatedTo: path };
};

export const webMcpTools: WebMCPTool[] = [
  {
    name: 'open_qr_generator',
    description:
      'Open the TooStamply QR code generator. Supports 12 QR types (website URL, Wi-Fi, vCard, email, SMS, WhatsApp, location, text, phone, App Store, Bitcoin, calendar event) with logo, shapes and frames.',
    inputSchema: {
      type: 'object',
      properties: {
        qrType: {
          type: 'string',
          description: 'Optional QR type preset (url, vcard, wifi, email, phone, sms, text, etc.).'
        }
      },
      additionalProperties: false
    },
    execute: (input) => {
      const qrType = typeof input?.qrType === 'string' ? `?type=${encodeURIComponent(input.qrType)}` : '';
      return navigate(`/qr${qrType}`);
    }
  },
  {
    name: 'open_qr_scanner',
    description: 'Open the TooStamply QR code scanner to decode QR codes from image or camera.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    execute: () => navigate('/qr-scanner')
  },
  {
    name: 'open_email_signature_generator',
    description:
      'Open the email signature generator with 14 templates for Gmail, Outlook and Apple Mail.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    execute: () => navigate('/signatures')
  },
  {
    name: 'open_color_palette_generator',
    description:
      'Open the color palette generator. Extracts palettes from images and exports to Tailwind, SCSS, CSS variables or Bootstrap.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    execute: () => navigate('/colors')
  },
  {
    name: 'open_invoice_generator',
    description:
      'Open the invoice generator with 12 templates, 50+ currencies and PDF export.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    execute: () => navigate('/invoice')
  },
  {
    name: 'open_css_gradient_generator',
    description:
      'Open the CSS gradient generator. Supports linear, radial, conic, mesh and animated gradients with CSS export.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    execute: () => navigate('/gradients')
  }
];

export function registerWebMCP(): void {
  if (typeof window === 'undefined') return;
  const nav = window.navigator as NavigatorWithModelContext;
  if (!nav?.modelContext?.provideContext) return;
  try {
    nav.modelContext.provideContext({ tools: webMcpTools });
  } catch {
    // ignore — WebMCP is experimental and failures must not affect the app
  }
}
