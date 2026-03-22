import { useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import QRCodeStyling from 'qr-code-styling';
import {
  Globe, Wifi, Contact, Mail, MessageSquare, MessageCircle,
  MapPin, Type, Phone, Smartphone, Bitcoin, Calendar, Download,
} from 'lucide-react';
import { useQRState } from '@/hooks/useQRState';
import { buildQRData } from '@/lib/qrDataBuilder';
import { buildQROptions } from '@/lib/qrBuilder';
import { QRTypeTabs } from '@/components/qr/QRTypeTabs';
import { QRContentForm } from '@/components/qr/QRContentForm';
import { ColorSection } from '@/components/qr/design/ColorSection';
import { DotStylePicker } from '@/components/qr/design/DotStylePicker';
import { CornerStylePicker } from '@/components/qr/design/CornerStylePicker';
import { LogoSection } from '@/components/qr/design/LogoSection';
import { QRPreviewCard } from '@/components/qr/preview/QRPreviewCard';
import { TemplateGallery } from '@/components/qr/preview/TemplateGallery';
import { ScannabilityBar } from '@/components/qr/preview/ScannabilityBar';
import { FrameSection } from '@/components/qr/preview/FrameSection';
import { ExportButtons } from '@/components/qr/preview/ExportButtons';
import { SizeSelector } from '@/components/qr/preview/SizeSelector';
import { BatchGenerator } from '@/components/qr/batch/BatchGenerator';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { QRState } from '@/types/qrCode';

const faqItems = [
  {
    q: 'Do these QR codes expire?',
    a: 'No. Static QR codes never expire. The data is encoded directly in the pattern so there is no server involved and nothing to shut down.',
  },
  {
    q: 'Is there a scan limit?',
    a: 'No. Static QR codes can be scanned unlimited times by anyone with a QR reader. There are no daily or monthly caps.',
  },
  {
    q: 'Can I use these commercially?',
    a: 'Yes. QR codes generated here are yours to use for any purpose including commercial products, marketing materials, and packaging.',
  },
  {
    q: 'Are the downloads watermarked?',
    a: 'No. All downloads, including PNG and SVG, are completely clean with no watermarks, logos, or branding from this tool.',
  },
  {
    q: 'How big should a QR code be for print?',
    a: 'The minimum recommended print size is 2 x 2 cm (about 0.8 x 0.8 inches). For large format printing like banners, use the 2048px PNG or SVG export.',
  },
  {
    q: 'Can I change the QR code after printing?',
    a: 'No. Static QR codes cannot be changed once printed because the data is baked into the pattern. Dynamic QR codes, which route through a redirect server, support editing after print but are not covered by this tool.',
  },
];

const typeCards = [
  { icon: Globe, name: 'Website', desc: 'Link to any URL. Perfect for business cards, flyers, and product packaging.' },
  { icon: Wifi, name: 'WiFi', desc: 'Let guests connect to your network instantly without typing the password.' },
  { icon: Contact, name: 'vCard', desc: 'Share contact details as a digital business card that saves directly to the phone.' },
  { icon: Mail, name: 'Email', desc: 'Pre-fill the recipient, subject, and body so users send an email with one scan.' },
  { icon: MessageSquare, name: 'SMS', desc: 'Open the messaging app with a pre-filled phone number and message.' },
  { icon: MessageCircle, name: 'WhatsApp', desc: 'Start a WhatsApp conversation with a pre-filled message to any number.' },
  { icon: MapPin, name: 'Location', desc: 'Open a map to exact GPS coordinates. Great for event venues and meetup points.' },
  { icon: Type, name: 'Text', desc: 'Encode any plain text up to 500 characters directly into the QR pattern.' },
  { icon: Phone, name: 'Phone', desc: 'Trigger a phone call to any number with a single scan.' },
  { icon: Smartphone, name: 'App Store', desc: 'Link to your app on iOS App Store or Google Play for quick installs.' },
  { icon: Bitcoin, name: 'Bitcoin', desc: 'Create a Bitcoin payment request with address, amount, and message.' },
  { icon: Calendar, name: 'Event', desc: 'Add a calendar event with name, location, dates, and description.' },
];

export default function QRPage() {
  const { state, update } = useQRState();
  const previewRef = useRef<QRCodeStyling | null>(null);
  const [searchParams] = useSearchParams();

  // Apply URL params on mount
  useEffect(() => {
    const params: Partial<QRState> = {};
    let hasParams = false;
    searchParams.forEach((value, key) => {
      if (key in state) {
        hasParams = true;
        if (value === 'true') (params as Record<string, unknown>)[key] = true;
        else if (value === 'false') (params as Record<string, unknown>)[key] = false;
        else if (!isNaN(Number(value)) && key !== 'dotColor' && key !== 'bgColor' && key !== 'gradientColor2' && key !== 'frameColor' && key !== 'frameCtaTextColor')
          (params as Record<string, unknown>)[key] = Number(value);
        else (params as Record<string, unknown>)[key] = value;
      }
    });
    if (hasParams) update(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleMobileDownload = async () => {
    const data = buildQRData(state);
    const options = buildQROptions(state, data, state.exportSize, 'canvas');
    const tempDiv = document.createElement('div');
    tempDiv.style.position = 'fixed';
    tempDiv.style.left = '-9999px';
    document.body.appendChild(tempDiv);
    const instance = new QRCodeStyling(options);
    instance.append(tempDiv);
    await new Promise((r) => setTimeout(r, 200));
    instance.download({ name: 'qr-toostamply', extension: 'png' });
    setTimeout(() => document.body.removeChild(tempDiv), 500);
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'TooStamply QR Code Generator',
    url: 'https://toostamply.com/qr',
    applicationCategory: 'UtilityApplication',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <>
      <Helmet>
        <title>Free QR Code Generator with Logo — Custom Colors, SVG Export | TooStamply</title>
        <meta
          name="description"
          content="Create custom QR codes with your logo, brand colors, dot styles, and frames. Download as PNG or SVG. Free forever, no signup, no watermark, no expiry. URL, WiFi, vCard, WhatsApp, Email, SMS and more."
        />
        <link rel="canonical" href="https://toostamply.com/qr" />
        <meta property="og:title" content="Free QR Code Generator with Logo | TooStamply" />
        <meta property="og:description" content="Create custom QR codes with your logo and brand colors. Free forever." />
        <meta property="og:url" content="https://toostamply.com/qr" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 overflow-hidden">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            QR Code Generator
          </h1>
          <p className="text-muted-foreground mt-1">
            Create custom QR codes with logos, colors, and frames. Free forever.
          </p>
        </div>

        {/* Main layout */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left panel */}
          <div className="w-full lg:w-[480px] lg:shrink-0 min-w-0 space-y-4">
            <QRTypeTabs state={state} update={update} />
            <QRContentForm state={state} update={update} />
            <Separator />
            <ColorSection state={state} update={update} />
            <DotStylePicker state={state} update={update} />
            <CornerStylePicker state={state} update={update} />
            <LogoSection state={state} update={update} />
          </div>

          {/* Right panel */}
          <div className="flex-1 min-w-0 lg:sticky lg:top-20 lg:self-start space-y-4">
            <TemplateGallery state={state} update={update} />
            <QRPreviewCard state={state} previewRef={previewRef} />
            <ScannabilityBar state={state} />
            <Separator />
            <FrameSection state={state} update={update} />
            <Separator />
            <SizeSelector state={state} update={update} />
            <ExportButtons state={state} previewRef={previewRef} />
          </div>
        </div>

        {/* Batch section — below the two-column layout so sticky ends above */}
        <div className="mt-6 max-w-[480px]">
          <BatchGenerator state={state} update={update} />
        </div>

        {/* Mobile sticky download bar */}
        <div className="fixed bottom-0 left-0 right-0 lg:hidden z-30 bg-background border-t p-3">
          <Button className="w-full" onClick={handleMobileDownload}>
            <Download className="h-4 w-4 mr-2" />
            Download PNG
          </Button>
        </div>

        {/* SEO Content */}
        <div className="mt-16 space-y-12 pb-20 lg:pb-0">
          <section>
            <h2 className="text-xl font-bold mb-3">How to Create a QR Code with Your Logo for Free</h2>
            <p className="text-muted-foreground leading-relaxed">
              Most QR code generators lock logo upload behind a $10 to $60 monthly subscription, even though the technology is entirely client-side. This tool does everything in your browser — no server processing, no account creation, and no artificial limits. Upload your logo, customize colors and dot styles, add a frame with a call-to-action, and download as PNG or SVG. Your data never leaves your device.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4">Supported QR Code Types</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {typeCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.name} className="border rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">{card.name}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">What Makes a QR Code Scannable?</h2>
            <p className="text-muted-foreground leading-relaxed">
              Three factors determine how reliably a QR code scans. First, contrast ratio: dark dots on a light background always outperform light dots on a dark background because most camera algorithms expect this orientation. Second, error correction level: the H level allows up to 30% of the code to be obscured, which is why logo QR codes work — the error correction data compensates for the area blocked by the logo. Third, dot size relative to the printed area: if the code is printed too small, individual dots blur together and become unreadable. The minimum recommended print size is 2 x 2 cm.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">QR Code Dot Styles Explained</h2>
            <p className="text-muted-foreground leading-relaxed">
              Modern QR readers can decode any dot shape as long as the three corner finder patterns remain intact. Square dots give a classic, technical look. Rounded dots feel softer and more modern, making them popular for consumer brands. Circular dots create a distinctive pattern that stands out on printed materials. Classy and classy-rounded styles add angular sophistication suited for luxury brands. Extra-rounded dots push the softness even further, creating an approachable, friendly feel.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">PNG vs SVG — Which Format to Download?</h2>
            <p className="text-muted-foreground leading-relaxed">
              PNG is a raster format ideal for digital use including email, websites, presentations, and social media. Choose 1024px for screen use and 2048px for print. SVG is a vector format that scales infinitely without losing quality, making it perfect for print, large-format banners, business cards, and anywhere you need the code to remain sharp at any size. Always choose 2048px PNG for print if SVG is not an option.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqItems.map((item, i) => (
                <div key={i}>
                  <h3 className="font-semibold mb-1">{item.q}</h3>
                  <p className="text-sm text-muted-foreground">{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
