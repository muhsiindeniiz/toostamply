import { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Wifi, QrCode, Shield, Smartphone, Lock, Eye } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { HreflangTags } from '@/components/layout/HreflangTags';

const faqItems = [
  { q: 'Does a WiFi QR code expire?', a: 'No. A static WiFi QR code never expires. The network credentials are encoded directly into the QR pattern with no server or subscription involved. It works forever as long as your WiFi password stays the same.' },
  { q: 'Is it safe to share a WiFi QR code?', a: 'Share it only with people you intend to give access to. The QR code contains your WiFi password in encoded form. Anyone who scans it gets the password. For guests, consider creating a separate guest network.' },
  { q: 'How does a WiFi QR code work?', a: 'When someone scans the QR code with their phone camera, the phone automatically reads the network name, password, and encryption type from the code and offers to connect — without the user having to type anything.' },
  { q: 'What phones support WiFi QR codes?', a: 'All modern smartphones. iPhone supports it from iOS 11+ via the native camera app. Android supports it from Android 10+ natively, and most Android phones from Android 9+ through third-party camera apps.' },
  { q: 'Can I change the WiFi password after creating the QR code?', a: 'No. If you change your WiFi password, the old QR code becomes invalid. You will need to create a new QR code with the updated password.' },
  { q: 'What encryption type should I choose?', a: 'Choose WPA/WPA2 for most modern routers — this is the standard for home and office networks. Use WPA3 if your router specifically supports it. Only choose WEP or None if your router is very old.' },
];

export default function WiFiQRGeneratorPage() {
  const qrContainerRef = useRef<HTMLDivElement>(null);
  const qrRef = useRef<unknown>(null);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      const [{ default: QRCodeStyling }] = await Promise.all([import('qr-code-styling')]);
      if (cancelled || !qrContainerRef.current) return;

      const instance = new QRCodeStyling({
        width: 220,
        height: 220,
        data: 'WIFI:T:WPA;S:MyNetwork;P:MyPassword;;',
        dotsOptions: { color: '#000000', type: 'rounded' },
        cornersSquareOptions: { type: 'extra-rounded' },
        backgroundOptions: { color: '#ffffff' },
        qrOptions: { errorCorrectionLevel: 'M' },
      });

      qrContainerRef.current.innerHTML = '';
      instance.append(qrContainerRef.current);
      qrRef.current = instance;
    }

    init();
    return () => { cancelled = true; };
  }, []);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'WiFi QR Code Generator — TooStamply',
    url: 'https://www.toostamply.com/wifi-qr-code-generator',
    applicationCategory: 'UtilityApplication',
    description: 'Free WiFi QR code generator. Create a QR code for your WiFi network so guests can connect without typing the password. No signup, no watermark.',
    operatingSystem: 'Any',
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

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Create a WiFi QR Code',
    description: 'Step-by-step guide to creating a WiFi QR code so guests can connect to your network instantly.',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Open the QR Generator', text: 'Go to the TooStamply QR Code Generator and select the WiFi tab.' },
      { '@type': 'HowToStep', position: 2, name: 'Enter WiFi details', text: 'Type your network name (SSID), password, and select the encryption type (WPA/WPA2 for most routers).' },
      { '@type': 'HowToStep', position: 3, name: 'Customize the design', text: 'Change colors, add your logo or brand name, and select a frame style.' },
      { '@type': 'HowToStep', position: 4, name: 'Download and share', text: 'Download as PNG or SVG and print it or display it digitally for guests to scan.' },
    ],
  };

  return (
    <>
      <Helmet>
        <title>WiFi QR Code Generator — Free, Instant, No App Needed (2026) | TooStamply</title>
        <meta
          name="description"
          content="Create a WiFi QR code in 10 seconds. Guests scan to connect automatically — no password typing. Free WiFi QR generator for restaurants, hotels, Airbnb, offices. No signup, no watermark. Works on iPhone and Android."
        />
        <meta
          name="keywords"
          content="wifi qr code generator, wifi qr code, wifi qr code generator free, free wifi qr code generator, qr code for wifi, wifi password qr code, wifi qr generator online, wifi qr code maker, fast wifi qr generator, qr wifi generator, generate wifi qr code, professional wifi qr generator"
        />
        <link rel="canonical" href="https://www.toostamply.com/wifi-qr-code-generator" />
        <meta property="og:title" content="WiFi QR Code Generator — Free, No Signup | TooStamply" />
        <meta property="og:description" content="Create a WiFi QR code so guests connect instantly. Free, custom design, no watermark." />
        <meta property="og:url" content="https://www.toostamply.com/wifi-qr-code-generator" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(howToJsonLd)}</script>
      </Helmet>
      <HreflangTags path="/wifi-qr-code-generator" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">

        <Breadcrumb items={[
          { label: 'QR Code Generator', href: '/qr' },
          { label: 'WiFi QR Code Generator', href: '/wifi-qr-code-generator' },
        ]} />

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            <Wifi className="h-4 w-4" />
            Free WiFi QR Code Generator
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            WiFi QR Code Generator
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-xl mx-auto">
            Create a WiFi QR code so guests connect to your network instantly — no password typing needed.
            Free, custom design, no signup, no watermark.
          </p>
        </div>

        {/* CTA → full QR generator */}
        <div className="rounded-2xl border-2 border-primary/20 bg-primary/5 p-8 mb-12 flex flex-col sm:flex-row items-center gap-6">
          <div ref={qrContainerRef} className="rounded-xl overflow-hidden shrink-0 shadow-sm" />
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-xl font-bold mb-2">Create Your WiFi QR Code Now</h2>
            <p className="text-muted-foreground text-sm mb-4">
              Open the full QR generator and select the <strong>WiFi tab</strong>. Enter your network name, password, and encryption type.
              Customize with your logo or brand colors, then download as PNG or SVG.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center sm:justify-start">
              <Link
                to="/qr?type=wifi"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <Wifi className="h-4 w-4" />
                Generate WiFi QR Code
              </Link>
              <Link
                to="/qr"
                className="inline-flex items-center justify-center gap-2 rounded-full border px-6 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
              >
                <QrCode className="h-4 w-4" />
                All QR types
              </Link>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-6 text-center">Why Create a WiFi QR Code?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { icon: Smartphone, title: 'Instant connection', desc: 'Guests scan and connect in one tap. No password typing, no mistakes, no waiting.' },
              { icon: Shield, title: 'Keep your password private', desc: 'Share access without revealing your actual password — guests scan and connect without seeing it.' },
              { icon: Lock, title: 'Perfect for hospitality', desc: 'Ideal for cafes, hotels, Airbnb, offices, and events. Print it on a card or frame for display.' },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border p-5 text-center">
                <div className="mx-auto w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <p className="font-semibold mb-1">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How to */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-2">How to Create a WiFi QR Code</h2>
          <p className="text-muted-foreground text-sm mb-6">Four simple steps — takes less than a minute.</p>
          <ol className="space-y-4">
            {[
              { n: '1', title: 'Open the QR Code Generator', desc: 'Click the button above or go to /qr. No account or download needed.' },
              { n: '2', title: 'Select the WiFi tab', desc: 'Click the WiFi icon in the type selector at the top of the generator.' },
              { n: '3', title: 'Enter your network details', desc: 'Type your WiFi name (SSID), password, and choose WPA/WPA2 as encryption (standard for most routers).' },
              { n: '4', title: 'Customize, then download', desc: 'Optionally add your logo or change colors. Download as PNG for print or SVG for scaling to any size.' },
            ].map((step) => (
              <li key={step.n} className="flex gap-4 rounded-xl border p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {step.n}
                </span>
                <div>
                  <p className="font-semibold">{step.title}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Phone compatibility */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-4">Which Phones Can Scan a WiFi QR Code?</h2>
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold">Device</th>
                  <th className="text-left px-4 py-3 font-semibold">How to scan</th>
                  <th className="text-left px-4 py-3 font-semibold">Works natively?</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { device: 'iPhone (iOS 11+)', how: 'Open Camera app, point at QR code', native: '✓ Yes' },
                  { device: 'Android 10+', how: 'Open Camera app, point at QR code', native: '✓ Yes' },
                  { device: 'Android 9 (Pie)', how: 'Use Google Lens or Samsung Camera', native: '⚠ Via app' },
                  { device: 'Samsung Galaxy', how: 'Samsung Camera app (any version)', native: '✓ Yes' },
                  { device: 'Xiaomi / MIUI', how: 'MIUI Camera app', native: '✓ Yes' },
                  { device: 'Older Android (<9)', how: 'Scan with Google Lens or QR scanner app', native: '⚠ Via app' },
                ].map((row) => (
                  <tr key={row.device} className="border-t">
                    <td className="px-4 py-3 font-medium">{row.device}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.how}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.native}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Use cases */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-6">WiFi QR Code Use Cases</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { emoji: '☕', title: 'Cafes & Restaurants', desc: 'Print on table tents or menu cards. Customers connect without asking staff for the password.' },
              { emoji: '🏨', title: 'Hotels & Airbnb', desc: 'Include in your welcome pack or frame it on the desk. Guests connect instantly on arrival.' },
              { emoji: '🏢', title: 'Offices & Co-working', desc: 'Put a QR code in meeting rooms for guests and contractors who need temporary WiFi access.' },
              { emoji: '🎉', title: 'Events & Venues', desc: 'Display on screens or printouts. Attendees connect quickly without queuing at registration.' },
              { emoji: '🏪', title: 'Retail Shops', desc: 'Offer in-store WiFi without giving staff the task of typing passwords for every customer.' },
              { emoji: '🏠', title: 'Home / Family', desc: 'Share with guests and family visiting. Stick it on your router or fridge for easy access.' },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border p-5 flex gap-3">
                <span className="text-2xl shrink-0">{item.emoji}</span>
                <div>
                  <p className="font-semibold mb-1">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Encryption guide */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-4">Which Encryption Type Should I Choose?</h2>
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold">Type</th>
                  <th className="text-left px-4 py-3 font-semibold">When to use</th>
                  <th className="text-left px-4 py-3 font-semibold">Security</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { type: 'WPA/WPA2', when: 'Most home and office routers (2006–present)', sec: 'Strong — recommended' },
                  { type: 'WPA3', when: 'Modern routers (2018+) with WPA3 support', sec: 'Strongest available' },
                  { type: 'WEP', when: 'Very old routers only', sec: 'Weak — avoid if possible' },
                  { type: 'None', when: 'Open networks with no password', sec: 'No security' },
                ].map((row) => (
                  <tr key={row.type} className="border-t">
                    <td className="px-4 py-3 font-medium">{row.type}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.when}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.sec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Security tip */}
        <section className="mb-16 rounded-2xl bg-amber-50 border border-amber-200 p-6">
          <div className="flex gap-3">
            <Eye className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-amber-900 mb-1">Security tip</h2>
              <p className="text-sm text-amber-800">
                Your WiFi password is encoded in the QR code. Anyone who scans it will get access.
                For public areas like cafes, consider creating a dedicated <strong>guest network</strong> with limited access,
                and generate a WiFi QR code for that network instead of your main one.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="rounded-xl border p-5">
                <h3 className="font-semibold mb-2">{item.q}</h3>
                <p className="text-sm text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        <section>
          <h2 className="text-lg font-bold mb-4">Related QR Tools & Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { to: '/qr', label: 'QR Code Generator', desc: 'Create any type of QR code with logo & custom design' },
              { to: '/qr-code-reader', label: 'QR Code Reader', desc: 'Read QR codes from image or camera' },
              { to: '/blog/wifi-qr-code-generator-free', label: 'WiFi QR Code Guide', desc: 'Complete guide to WiFi QR codes' },
              { to: '/blog/dynamic-vs-static-qr-code-explained', label: 'Static vs Dynamic QR Codes', desc: 'Which type is right for you?' },
            ].map((link) => (
              <Link key={link.to} to={link.to} className="rounded-lg border p-4 hover:shadow-md transition-shadow group">
                <p className="text-sm font-medium group-hover:text-primary transition-colors">{link.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{link.desc}</p>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}

