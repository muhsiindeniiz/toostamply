import { useRef, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { HreflangTags } from '@/components/layout/HreflangTags';
import { ToolDiscoveryBanner } from '@/components/layout/ToolDiscoveryBanner';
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
  {
    q: 'How do I convert a link to a QR code?',
    a: 'Select the Website tab, paste your URL, customize the design with colors and your logo, then download as PNG or SVG. The QR code will open the link when scanned with any smartphone camera.',
  },
  {
    q: 'How do I create a WiFi QR code?',
    a: 'Select the WiFi tab, enter your network name (SSID), password, and encryption type (usually WPA/WPA2). When scanned, the phone automatically connects to your WiFi network without typing the password.',
  },
  {
    q: 'Can I create a QR code for a PDF?',
    a: 'Yes. Upload your PDF to Google Drive, Dropbox, or your website, get the public share link, then create a QR code for that URL. When scanned, the PDF opens in the browser.',
  },
  {
    q: 'How do I make a QR code for a Google Form?',
    a: 'Open your Google Form, click Send, copy the form URL, then paste it in the Website tab here. The QR code will open the form directly when scanned. Editing the form later does not change the URL.',
  },
  {
    q: 'What is the difference between static and dynamic QR codes?',
    a: 'Static QR codes encode data directly in the pattern — they are free, permanent, and work forever with unlimited scans. Dynamic QR codes route through a redirect server, allowing you to change the destination after printing, but they require a paid subscription and depend on the platform staying online.',
  },
  {
    q: 'Can I add my logo to the QR code for free?',
    a: 'Yes. Logo upload is completely free with no watermarks or premium tier. Upload any PNG, SVG, or JPG up to 2MB. The QR code automatically uses high error correction to compensate for the logo area.',
  },
  {
    q: 'How do I create a vCard QR code for my business card?',
    a: 'Select the vCard tab and fill in your contact details — name, phone, email, company, title, and website. When scanned, the phone offers to save all your details directly to contacts. No internet connection is needed.',
  },
  {
    q: 'Can I create a QR code for a restaurant menu?',
    a: 'Yes. Link your QR code to your online menu, PDF menu, or ordering page. Use the Website tab to paste the URL, add your restaurant logo, and choose a frame with text like "VIEW MENU". Print it on table tents or at the entrance.',
  },
  {
    q: 'Do I need an app to scan QR codes?',
    a: 'No. Every modern iPhone (iOS 11+) and Android phone (Android 9+) can scan QR codes using the built-in camera app. Just point your camera at the QR code and tap the notification.',
  },
  {
    q: 'Is this QR code generator really free?',
    a: 'Yes, 100% free with no premium tier, no signup, no email required, and no artificial limits. All features including logo upload, custom colors, shapes, frames, batch generation, and SVG export are free forever.',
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
      // ?type=wifi|vcard|... → maps to activeType
      if (key === 'type') {
        hasParams = true;
        (params as Record<string, unknown>)['activeType'] = value;
        return;
      }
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
    description: 'Free QR code generator with logo, custom colors, 10 shape presets, and 12 frame styles. Create QR codes for URL, WiFi, vCard, business cards, menus and more. Download PNG or SVG. No signup, no watermark.',
    url: 'https://www.toostamply.com/qr',
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
    image: 'https://www.toostamply.com/toostamply-og.png',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    featureList: [
      'Custom logo upload with auto error correction',
      '12 QR types: URL, WiFi, vCard, WhatsApp, Email, SMS, Phone, Text, Event, Location, App Store, Bitcoin',
      '10 dot shape presets',
      '12 frame styles',
      'Custom colors and gradients',
      'PNG export up to 2048px',
      'SVG export for print',
      'Batch QR code generation',
      'URL parameter sharing',
      'No signup required',
      'No watermark',
    ],
    provider: {
      '@type': 'Organization',
      name: 'TooStamply',
      url: 'https://www.toostamply.com',
    },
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
        <title>Free QR Code Generator — QR Code Maker with Logo | TooStamply</title>
        <meta
          name="description"
          content="Free QR code generator with logo, custom colors, 10 shape presets, and 12 frame styles. QR code maker for URL, WiFi, vCard, business cards, menus & more. Download PNG or SVG. No signup, no watermark."
        />
        <meta
          name="keywords"
          content="qr code generator, free qr code generator, qr code maker, qr code generator with logo, qr code creator, qr code generator free, custom qr code generator, qr code generator no signup"
        />
        <link rel="canonical" href="https://www.toostamply.com/qr" />
        <meta property="og:title" content="Free QR Code Generator & Creator — Custom Logo, Colors & Shapes | TooStamply" />
        <meta property="og:description" content="Create free custom QR codes with logo, colors, shapes & frames. QR maker for URL, WiFi, vCard. PNG & SVG export. No signup." />
        <meta property="og:url" content="https://www.toostamply.com/qr" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.toostamply.com/toostamply-og.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Free QR Code Generator & Creator — Custom Logo, Colors & Shapes | TooStamply" />
        <meta name="twitter:description" content="Create free custom QR codes with logo, colors, shapes & frames. QR maker for URL, WiFi, vCard. PNG & SVG export. No signup." />
        <meta name="twitter:image" content="https://www.toostamply.com/toostamply-og.png" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>
      <HreflangTags path="/qr" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Free QR Code Generator
          </h1>
          <p className="text-muted-foreground mt-1">
            Create custom QR codes with your logo, brand colors, and frames. Free QR code maker — no signup, no watermark.
          </p>
        </div>

        {/* Main layout */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left panel */}
          <div className="w-full lg:w-[480px] lg:shrink-0 min-w-0 space-y-4">
            <QRTypeTabs state={state} update={update} />
            <QRContentForm state={state} update={update} />
            <Separator />
            <TemplateGallery state={state} update={update} />
            <ColorSection state={state} update={update} />
            <DotStylePicker state={state} update={update} />
            <LogoSection state={state} update={update} />
            <Separator />
            <FrameSection state={state} update={update} />
          </div>

          {/* Right panel — sticky preview */}
          <div className="flex-1 min-w-0 lg:sticky lg:top-20 lg:self-start space-y-3">
            <QRPreviewCard state={state} previewRef={previewRef} />
            <ScannabilityBar state={state} />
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

          <section>
            <h2 className="text-lg font-bold mb-4">Popular QR Code Use Cases</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { to: '/qr-code-for/restaurant-menu', label: 'Restaurant Menu' },
                { to: '/qr-code-for/wifi', label: 'WiFi' },
                { to: '/qr-code-for/business-card', label: 'Business Card' },
                { to: '/qr-code-for/google-review', label: 'Google Reviews' },
                { to: '/qr-code-for/wedding', label: 'Wedding' },
                { to: '/qr-code-for/social-media', label: 'Social Media' },
                { to: '/qr-code-for/whatsapp', label: 'WhatsApp' },
                { to: '/qr-code-for/event', label: 'Events' },
              ].map((link) => (
                <Link key={link.to} to={link.to} className="rounded-lg border p-3 text-center hover:border-primary/40 hover:text-primary transition-colors text-sm font-medium">
                  {link.label}
                </Link>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-4">Related QR Tools & Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { to: '/qr-scanner', label: 'QR Code Scanner', desc: 'Scan QR codes from camera or image' },
                { to: '/qr-code-reader', label: 'QR Code Reader Online', desc: 'Read QR code from any image on your PC' },
                { to: '/wifi-qr-code-generator', label: 'WiFi QR Code Generator', desc: 'Dedicated WiFi QR generator with guide' },
                { to: '/qr-code-business-card', label: 'QR Code Business Card', desc: 'vCard QR codes for business cards' },
                { to: '/bulk-qr-code-generator', label: 'Bulk QR Code Generator', desc: 'Generate up to 50 QR codes at once' },
                { to: '/blog/free-qr-code-generator-with-logo', label: 'QR Code with Logo — Guide', desc: 'How to add your logo to a QR code' },
                { to: '/blog/dynamic-vs-static-qr-code-explained', label: 'Static vs Dynamic QR Codes', desc: 'Which type is right for your use case?' },
                { to: '/blog/bulk-qr-code-generator-free', label: 'Bulk QR Code Guide', desc: 'Step-by-step batch QR generation' },
              ].map((link) => (
                <Link key={link.to} to={link.to} className="rounded-lg border p-4 hover:shadow-md transition-shadow group">
                  <p className="text-sm font-medium group-hover:text-primary transition-colors">{link.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{link.desc}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>

      <ToolDiscoveryBanner currentPath="/qr" />
    </>
  );
}
