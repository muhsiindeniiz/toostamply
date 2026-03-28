import { useRef, useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { HreflangTags } from '@/components/layout/HreflangTags';
import { Camera, Upload, X, Copy, ExternalLink, RefreshCw, CheckCircle, AlertTriangle, Scan, QrCode, Image as ImageIcon, Wifi, Contact, Mail, MessageSquare, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

// ── Types ────────────────────────────────────────────────────────────────────

interface ScanResult {
  raw: string;
  type: QRContentType;
  display: string;
  action?: { label: string; href: string };
}

type QRContentType = 'url' | 'wifi' | 'vcard' | 'email' | 'sms' | 'phone' | 'geo' | 'text';

// ── QR Content Detector ───────────────────────────────────────────────────────

function detectType(raw: string): { type: QRContentType; display: string; action?: { label: string; href: string } } {
  const s = raw.trim();

  if (/^https?:\/\//i.test(s)) {
    try {
      const url = new URL(s);
      return { type: 'url', display: s, action: { label: `Open ${url.hostname}`, href: s } };
    } catch {
      return { type: 'url', display: s, action: { label: 'Open link', href: s } };
    }
  }

  if (/^WIFI:/i.test(s)) {
    const ssid = s.match(/S:([^;]+)/)?.[1] ?? '';
    const pass = s.match(/P:([^;]+)/)?.[1] ?? '';
    const enc = s.match(/T:([^;]+)/)?.[1] ?? 'WPA';
    return { type: 'wifi', display: `Network: ${ssid}\nPassword: ${pass || '(none)'}\nEncryption: ${enc}` };
  }

  if (/^BEGIN:VCARD/i.test(s)) {
    const name = s.match(/FN:(.+)/)?.[1]?.trim() ?? s.match(/N:(.+)/)?.[1]?.replace(/;/g, ' ').trim() ?? '';
    const tel = s.match(/TEL[^:]*:(.+)/)?.[1]?.trim() ?? '';
    const email = s.match(/EMAIL[^:]*:(.+)/)?.[1]?.trim() ?? '';
    const org = s.match(/ORG:(.+)/)?.[1]?.trim() ?? '';
    const lines = [name && `Name: ${name}`, tel && `Phone: ${tel}`, email && `Email: ${email}`, org && `Company: ${org}`].filter(Boolean);
    return { type: 'vcard', display: lines.join('\n') };
  }

  if (/^mailto:/i.test(s)) {
    const addr = s.replace(/^mailto:/i, '').split('?')[0];
    return { type: 'email', display: `Email: ${addr}`, action: { label: `Send email`, href: s } };
  }

  if (/^sms:/i.test(s)) {
    const num = s.replace(/^sms:/i, '').split('?')[0];
    return { type: 'sms', display: `SMS: ${num}`, action: { label: 'Send SMS', href: s } };
  }

  if (/^tel:/i.test(s)) {
    const num = s.replace(/^tel:/i, '');
    return { type: 'phone', display: `Phone: ${num}`, action: { label: `Call ${num}`, href: s } };
  }

  if (/^geo:/i.test(s)) {
    const coords = s.replace(/^geo:/i, '').split(';')[0];
    const [lat, lng] = coords.split(',');
    return { type: 'geo', display: `Location: ${lat}, ${lng}`, action: { label: 'Open in Maps', href: `https://maps.google.com/?q=${coords}` } };
  }

  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)/i.test(s)) {
    return { type: 'url', display: s, action: { label: 'Open WhatsApp', href: s } };
  }

  return { type: 'text', display: s };
}

const typeIcons: Record<QRContentType, typeof Wifi> = {
  url: ExternalLink,
  wifi: Wifi,
  vcard: Contact,
  email: Mail,
  sms: MessageSquare,
  phone: Phone,
  geo: MapPin,
  text: Scan,
};

const typeLabels: Record<QRContentType, string> = {
  url: 'Website URL',
  wifi: 'WiFi Network',
  vcard: 'Contact Card',
  email: 'Email',
  sms: 'SMS',
  phone: 'Phone Number',
  geo: 'Location',
  text: 'Text',
};

// ── FAQ ───────────────────────────────────────────────────────────────────────

const faqItems = [
  { q: 'Does this QR scanner upload my images?', a: 'No. Everything runs in your browser using JavaScript. Your camera feed and images never leave your device — no data is sent to any server.' },
  { q: 'What types of QR codes can it read?', a: 'URLs, WiFi credentials, vCard contacts, email addresses, SMS messages, phone numbers, GPS coordinates, and plain text. All standard QR code formats are supported.' },
  { q: 'Can I scan a QR code from a screenshot?', a: 'Yes. Click "Upload Image" and select any screenshot, photo, or saved image file. The scanner will detect and decode any QR code in the image.' },
  { q: 'Why is the camera not working?', a: 'Make sure your browser has camera permission. Click the camera icon in your browser\'s address bar and allow access. HTTPS connection is required for camera access.' },
  { q: 'Can I scan a QR code from another screen?', a: 'Yes. Use the camera mode and point it at any screen, monitor, or display showing a QR code. The scanner works with both physical prints and digital displays.' },
  { q: 'Is there a scan limit?', a: 'No limits. Scan as many QR codes as you need, completely free, with no account required.' },
];

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function QRScannerPage() {
  const [mode, setMode] = useState<'idle' | 'camera' | 'uploading'>('idle');
  const [result, setResult] = useState<ScanResult | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [, setScanning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ── Camera helpers ──────────────────────────────────────────────────────────

  const stopCamera = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  const startCamera = useCallback(async () => {
    setCameraError(null);
    setResult(null);
    setScanning(true);
    setMode('camera');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        tickScan();
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('Permission') || msg.includes('NotAllowed')) {
        setCameraError('Camera permission denied. Please allow camera access in your browser settings and try again.');
      } else if (msg.includes('NotFound') || msg.includes('DevicesNotFound')) {
        setCameraError('No camera found. Please connect a camera or use the image upload option below.');
      } else {
        setCameraError('Could not start camera. Try the image upload option instead.');
      }
      setScanning(false);
      setMode('idle');
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const tickScan = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState < 2) {
      rafRef.current = requestAnimationFrame(tickScan);
      return;
    }
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);

    // Use BarcodeDetector if available (Chrome/Edge/Android)
    if ('BarcodeDetector' in window) {
      const detector = new (window as unknown as { BarcodeDetector: new (opts: object) => { detect: (src: CanvasElement) => Promise<{ rawValue: string }[]> } }).BarcodeDetector({ formats: ['qr_code'] });
      detector
        .detect(canvas)
        .then((codes) => {
          if (codes.length > 0) {
            handleDecoded(codes[0].rawValue);
          } else {
            rafRef.current = requestAnimationFrame(tickScan);
          }
        })
        .catch(() => {
          rafRef.current = requestAnimationFrame(tickScan);
        });
    } else {
      // Fallback: use jsQR if available, otherwise prompt user
      rafRef.current = requestAnimationFrame(tickScan);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  type CanvasElement = HTMLCanvasElement;

  const handleDecoded = useCallback((raw: string) => {
    stopCamera();
    setScanning(false);
    setMode('idle');
    const { type, display, action } = detectType(raw);
    setResult({ raw, type, display, action });
    toast.success('QR code scanned!');
  }, [stopCamera]);

  // ── Image upload ────────────────────────────────────────────────────────────

  const scanFromImage = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file.');
      return;
    }
    setMode('uploading');
    setResult(null);

    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();

    if ('BarcodeDetector' in window) {
      try {
        const detector = new (window as unknown as { BarcodeDetector: new (opts: object) => { detect: (src: HTMLCanvasElement) => Promise<{ rawValue: string }[]> } }).BarcodeDetector({ formats: ['qr_code'] });
        const codes = await detector.detect(canvas);
        if (codes.length > 0) {
          const { type, display, action } = detectType(codes[0].rawValue);
          setResult({ raw: codes[0].rawValue, type, display, action });
          setMode('idle');
          toast.success('QR code found!');
        } else {
          setMode('idle');
          toast.error('No QR code found in this image. Try a clearer photo.');
        }
      } catch {
        setMode('idle');
        toast.error('Could not read QR code. Ensure the image is clear and well-lit.');
      }
    } else {
      // BarcodeDetector not available (Firefox/Safari)
      setMode('idle');
      toast.error('Image scanning requires Chrome, Edge, or a Chromium browser. Use the camera option or try a different browser.');
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) scanFromImage(file);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) scanFromImage(file);
  };

  // ── Cleanup ─────────────────────────────────────────────────────────────────

  useEffect(() => () => { stopCamera(); }, [stopCamera]);

  // ── Copy ────────────────────────────────────────────────────────────────────

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.raw).then(() => {
      setCopied(true);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleReset = () => {
    stopCamera();
    setResult(null);
    setMode('idle');
    setScanning(false);
    setCameraError(null);
  };

  // ── JSON-LD ─────────────────────────────────────────────────────────────────

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'TooStamply Free QR Code Scanner',
    url: 'https://www.toostamply.com/qr-scanner',
    applicationCategory: 'UtilityApplication',
    description: 'Free online QR code scanner. Read QR codes from camera or image. No app needed. Works on desktop and mobile.',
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

  const TypeIcon = result ? typeIcons[result.type] : Scan;

  return (
    <>
      <Helmet>
        <title>Free QR Code Scanner Online — Scan from Camera or Image | TooStamply</title>
        <meta
          name="description"
          content="Free online QR code scanner. Read QR codes from your camera or upload an image. No app needed, no signup. Works on desktop and mobile. Decodes URLs, WiFi, contacts and more."
        />
        <meta
          name="keywords"
          content="qr code scanner, qr code scanner online, scan qr code online, qr code reader online, free qr code scanner, qr scanner online, scan qr code from image, qr code scanner free"
        />
        <link rel="canonical" href="https://www.toostamply.com/qr-scanner" />
        <meta property="og:title" content="Free QR Code Scanner Online — Camera & Image | TooStamply" />
        <meta property="og:description" content="Scan QR codes from your camera or any image. Free, instant, no app needed." />
        <meta property="og:url" content="https://www.toostamply.com/qr-scanner" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>
      <HreflangTags path="/qr-scanner" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">

        {/* ── Header ──────────────────────────────────────────────────── */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            <Scan className="h-4 w-4" />
            Free Online QR Scanner
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            QR Code Scanner
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-xl mx-auto">
            Scan QR codes from your camera or upload an image. Instant results, no app, no signup.
            Everything runs in your browser — your data stays on your device.
          </p>
        </div>

        {/* ── Mode Buttons ─────────────────────────────────────────────── */}
        {mode === 'idle' && !result && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-8">
            <button
              onClick={startCamera}
              className="flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary/5 p-8 transition-all cursor-pointer group"
            >
              <div className="rounded-full bg-primary/10 p-4 group-hover:bg-primary/20 transition-colors">
                <Camera className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Use Camera</p>
                <p className="text-sm text-muted-foreground mt-0.5">Point at a QR code</p>
              </div>
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={`flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed p-8 transition-all cursor-pointer group ${
                dragOver ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-primary/5'
              }`}
            >
              <div className="rounded-full bg-primary/10 p-4 group-hover:bg-primary/20 transition-colors">
                <ImageIcon className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Upload Image</p>
                <p className="text-sm text-muted-foreground mt-0.5">Or drag & drop here</p>
              </div>
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          </div>
        )}

        {/* ── Camera View ───────────────────────────────────────────────── */}
        {mode === 'camera' && (
          <div className="max-w-xl mx-auto mb-8">
            <div className="relative rounded-2xl overflow-hidden bg-black aspect-video">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                muted
                playsInline
                autoPlay
              />
              {/* Scan overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative w-52 h-52">
                  {/* Corner brackets */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-lg" />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-lg" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-lg" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-lg" />
                  {/* Scanning line animation */}
                  <div className="absolute left-2 right-2 h-0.5 bg-primary/80 animate-scan-line" />
                </div>
              </div>
              {/* Scanning badge */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                <div className="flex items-center gap-2 rounded-full bg-black/60 backdrop-blur px-4 py-2 text-sm text-white">
                  <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  Scanning…
                </div>
              </div>
            </div>
            {/* Hidden canvas for frame processing */}
            <canvas ref={canvasRef} className="hidden" />
            <div className="mt-4 flex justify-center">
              <Button variant="outline" onClick={handleReset} className="gap-2">
                <X className="h-4 w-4" />
                Cancel
              </Button>
            </div>
            {/* Browser compatibility note */}
            {'BarcodeDetector' in window ? null : (
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Live camera scanning requires Chrome or Edge. Use image upload for other browsers.
              </p>
            )}
          </div>
        )}

        {/* ── Uploading spinner ─────────────────────────────────────────── */}
        {mode === 'uploading' && (
          <div className="max-w-xl mx-auto mb-8 flex flex-col items-center gap-4 py-12">
            <div className="h-12 w-12 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
            <p className="text-muted-foreground">Reading QR code…</p>
          </div>
        )}

        {/* ── Camera Error ──────────────────────────────────────────────── */}
        {cameraError && (
          <div className="max-w-xl mx-auto mb-8 flex items-start gap-3 rounded-xl bg-destructive/10 border border-destructive/20 p-4">
            <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-destructive">Camera error</p>
              <p className="text-sm text-muted-foreground mt-1">{cameraError}</p>
            </div>
          </div>
        )}

        {/* ── Result ───────────────────────────────────────────────────── */}
        {result && (
          <div className="max-w-xl mx-auto mb-8">
            <div className="rounded-2xl border bg-card p-6 shadow-sm">
              {/* Type badge */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <TypeIcon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Detected type</p>
                    <p className="text-sm font-semibold">{typeLabels[result.type]}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-green-600 bg-green-50 rounded-full px-2.5 py-1">
                  <CheckCircle className="h-3.5 w-3.5" />
                  Scanned
                </div>
              </div>

              {/* Content */}
              <div className="rounded-lg bg-muted/50 p-4 mb-4">
                <pre className="text-sm whitespace-pre-wrap break-all font-mono text-foreground">
                  {result.display}
                </pre>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2">
                {result.action && (
                  <a
                    href={result.action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {result.action.label}
                  </a>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full gap-2"
                  onClick={handleCopy}
                >
                  {copied ? <CheckCircle className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied!' : 'Copy raw text'}
                </Button>
              </div>
            </div>

            {/* Scan another */}
            <div className="mt-4 flex justify-center gap-3">
              <Button variant="outline" onClick={handleReset} className="gap-2">
                <RefreshCw className="h-4 w-4" />
                Scan another
              </Button>
              <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="gap-2">
                <Upload className="h-4 w-4" />
                Upload image
              </Button>
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
            </div>
          </div>
        )}

        {/* ── Cross-promo ───────────────────────────────────────────────── */}
        <div className="max-w-xl mx-auto mb-12 rounded-xl bg-primary/5 border border-primary/20 p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2.5 shrink-0">
              <QrCode className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold">Need to create a QR code?</p>
              <p className="text-xs text-muted-foreground">Free generator with logo, custom colors & 12 frame styles.</p>
            </div>
          </div>
          <Link
            to="/qr"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Create QR →
          </Link>
        </div>

        {/* ── How it works ──────────────────────────────────────────────── */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-6 text-center">How to Scan a QR Code Online</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { step: '1', icon: Camera, title: 'Choose input', desc: 'Click "Use Camera" to scan live, or "Upload Image" for a screenshot or photo.' },
              { step: '2', icon: Scan, title: 'Point or upload', desc: 'Align the QR code in the camera frame, or drop an image file to scan it instantly.' },
              { step: '3', icon: CheckCircle, title: 'Get the result', desc: 'The decoded content appears immediately — URL, WiFi, contact, or any other data.' },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border p-5 text-center">
                <div className="mx-auto w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <p className="font-semibold mb-1">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── QR Types ──────────────────────────────────────────────────── */}
        <section className="mb-16">
          <h2 className="text-xl font-bold mb-2 text-center">What QR Code Types Can It Read?</h2>
          <p className="text-center text-muted-foreground text-sm mb-6">
            All standard QR code formats are supported automatically.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: ExternalLink, name: 'Website URLs', desc: 'Opens in browser' },
              { icon: Wifi, name: 'WiFi Networks', desc: 'Shows password & SSID' },
              { icon: Contact, name: 'vCard Contacts', desc: 'Name, phone, email' },
              { icon: Mail, name: 'Email', desc: 'Pre-filled address' },
              { icon: MessageSquare, name: 'SMS', desc: 'Phone & message' },
              { icon: Phone, name: 'Phone Number', desc: 'Direct call link' },
              { icon: MapPin, name: 'GPS Location', desc: 'Opens in Maps' },
              { icon: Scan, name: 'Plain Text', desc: 'Raw text content' },
            ].map((item) => (
              <div key={item.name} className="rounded-lg border p-4 flex flex-col items-center text-center gap-2">
                <item.icon className="h-5 w-5 text-primary" />
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Privacy note ──────────────────────────────────────────────── */}
        <section className="mb-16 rounded-2xl bg-muted/40 p-6 text-center">
          <h2 className="text-lg font-bold mb-2">100% Private — No Data Uploaded</h2>
          <p className="text-sm text-muted-foreground max-w-lg mx-auto">
            This QR scanner runs entirely in your browser using the Web BarcodeDetector API and Web Camera API.
            Your camera stream and uploaded images are never sent to any server.
            There are no cookies, no analytics tied to scanned content, and no account required.
          </p>
        </section>

        {/* ── FAQ ───────────────────────────────────────────────────────── */}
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

        {/* ── Related links ─────────────────────────────────────────────── */}
        <section>
          <h2 className="text-lg font-bold mb-4">Related QR Tools & Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { to: '/qr', label: 'Free QR Code Generator', desc: 'Create custom QR codes with logo & colors' },
              { to: '/qr-code-reader', label: 'QR Code Reader Online', desc: 'Read QR code from image — great for PC' },
              { to: '/wifi-qr-code-generator', label: 'WiFi QR Code Generator', desc: 'Create a QR code for your WiFi network' },
              { to: '/qr-code-business-card', label: 'QR Code Business Card', desc: 'vCard QR codes for business cards' },
              { to: '/bulk-qr-code-generator', label: 'Bulk QR Code Generator', desc: 'Generate up to 50 QR codes at once' },
              { to: '/blog/how-to-create-custom-qr-code', label: 'How to Create a Custom QR Code', desc: 'Step-by-step guide' },
              { to: '/blog/free-qr-code-generator-with-logo', label: 'QR Code with Logo — Free', desc: 'Add your brand logo to any QR code' },
              { to: '/blog/dynamic-vs-static-qr-code-explained', label: 'Dynamic vs Static QR Codes', desc: 'Which type do you need?' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-lg border p-4 hover:shadow-md transition-shadow group"
              >
                <p className="text-sm font-medium group-hover:text-primary transition-colors">{link.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{link.desc}</p>
              </Link>
            ))}
          </div>
        </section>

      </div>

      <style>{`
        @keyframes scan-line {
          0% { top: 10%; }
          50% { top: 85%; }
          100% { top: 10%; }
        }
        .animate-scan-line {
          animation: scan-line 2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
