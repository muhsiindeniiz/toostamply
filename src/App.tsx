import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Helmet } from 'react-helmet-async';
import { Toaster } from '@/components/ui/sonner';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

// Eagerly load landing page — it's the entry point and its LCP element
// must render without waiting for an extra chunk download.
import LandingPage from '@/pages/LandingPage';

// Lazy load all other pages for code splitting
const HomePage = lazy(() => import('@/pages/HomePage'));
const GmailGuidePage = lazy(() => import('@/pages/GmailGuidePage'));
const OutlookGuidePage = lazy(() => import('@/pages/OutlookGuidePage'));
const AppleMailGuidePage = lazy(() => import('@/pages/AppleMailGuidePage'));
const PalettePage = lazy(() => import('@/pages/PalettePage'));
const ColorFromImageGuidePage = lazy(() => import('@/pages/ColorFromImageGuidePage'));
const TailwindPaletteGuidePage = lazy(() => import('@/pages/TailwindPaletteGuidePage'));
const QRPage = lazy(() => import('@/pages/QRPage'));
const QRScannerPage = lazy(() => import('@/pages/QRScannerPage'));
const InvoicePage = lazy(() => import('@/pages/InvoicePage'));
const InvoiceGeneratorPage = lazy(() => import('@/pages/InvoiceGeneratorPage'));
const InvoiceTemplatePage = lazy(() => import('@/pages/InvoiceTemplatePage'));
const FreeInvoiceTemplatePage = lazy(() => import('@/pages/FreeInvoiceTemplatePage'));
const HowToMakeAnInvoicePage = lazy(() => import('@/pages/HowToMakeAnInvoicePage'));
const InvoiceGuideFreelancerPage = lazy(() => import('@/pages/InvoiceGuideFreelancerPage'));
const InvoiceGuideSmallBusinessPage = lazy(() => import('@/pages/InvoiceGuideSmallBusinessPage'));
const GradientPage = lazy(() => import('@/pages/GradientPage'));
const GradientGuideOKLCHPage = lazy(() => import('@/pages/GradientGuideOKLCHPage'));
const GradientGuideMeshPage = lazy(() => import('@/pages/GradientGuideMeshPage'));
const GradientGuideAnimatedPage = lazy(() => import('@/pages/GradientGuideAnimatedPage'));
const UIGradientsPage = lazy(() => import('@/pages/UIGradientsPage'));
const GrabientPage = lazy(() => import('@/pages/GrabientPage'));
const WebGradientsPage = lazy(() => import('@/pages/WebGradientsPage'));
const CoolHuePage = lazy(() => import('@/pages/CoolHuePage'));
const GradientButtonsPage = lazy(() => import('@/pages/GradientButtonsPage'));
const BlogPage = lazy(() => import('@/pages/BlogPage'));
const BlogPostPage = lazy(() => import('@/pages/BlogPostPage'));
const QRCodeReaderPage = lazy(() => import('@/pages/QRCodeReaderPage'));
const WiFiQRGeneratorPage = lazy(() => import('@/pages/WiFiQRGeneratorPage'));
const QRBusinessCardPage = lazy(() => import('@/pages/QRBusinessCardPage'));
const BulkQRGeneratorPage = lazy(() => import('@/pages/BulkQRGeneratorPage'));
const QRUseCasePage = lazy(() => import('@/pages/QRUseCasePage'));
const ColorPage = lazy(() => import('@/pages/ColorPage'));
const EmailSignatureGeneratorPage = lazy(() => import('@/pages/EmailSignatureGeneratorPage'));
const FreeEmailSignaturePage = lazy(() => import('@/pages/FreeEmailSignaturePage'));
const ProfessionalEmailSignatureExamplesPage = lazy(() => import('@/pages/ProfessionalEmailSignatureExamplesPage'));
const ColorPaletteGeneratorPage = lazy(() => import('@/pages/ColorPaletteGeneratorPage'));
const SoftAutumnColorPalettePage = lazy(() => import('@/pages/SoftAutumnColorPalettePage'));
const DeepAutumnColorPalettePage = lazy(() => import('@/pages/DeepAutumnColorPalettePage'));
const SoftSummerColorPalettePage = lazy(() => import('@/pages/SoftSummerColorPalettePage'));
const DeepWinterColorPalettePage = lazy(() => import('@/pages/DeepWinterColorPalettePage'));
const PastelColorPalettePage = lazy(() => import('@/pages/PastelColorPalettePage'));
const BlueColorPalettePage = lazy(() => import('@/pages/BlueColorPalettePage'));
const GreenColorPalettePage = lazy(() => import('@/pages/GreenColorPalettePage'));
const SpringColorPalettePage = lazy(() => import('@/pages/SpringColorPalettePage'));
const SummerColorPalettePage = lazy(() => import('@/pages/SummerColorPalettePage'));
const AutumnColorPalettePage = lazy(() => import('@/pages/AutumnColorPalettePage'));
const WinterColorPalettePage = lazy(() => import('@/pages/WinterColorPalettePage'));
const WarmAutumnColorPalettePage = lazy(() => import('@/pages/WarmAutumnColorPalettePage'));
const PinkColorPalettePage = lazy(() => import('@/pages/PinkColorPalettePage'));
const ColorWheelPage = lazy(() => import('@/pages/ColorWheelPage'));
const ColorSchemesPage = lazy(() => import('@/pages/ColorSchemesPage'));
const FbLoginPage = lazy(() => import('@/pages/FbLoginPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'));

/** Scrolls to top on every route change */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/** 404 page — returns valid HTML so Googlebot never sees a blank page */
function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | TooStamply</title>
        <meta name="description" content="The page you are looking for does not exist." />
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="mx-auto max-w-7xl px-4 py-24 text-center">
        <h1 className="text-6xl font-bold">404</h1>
        <p className="mt-4 text-lg text-muted-foreground">Page not found</p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </>
  );
}

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        {/* Default robots meta for all pages — individual pages can override */}
        <Helmet defaultTitle="TooStamply — Free Online Tools">
          <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        </Helmet>
        <div className="min-h-screen bg-background flex flex-col">
          <Header />
          <main className="flex-1">
            <Suspense fallback={<div className="flex-1 min-h-100 flex items-center justify-center" aria-hidden="true"><div className="h-8 w-8 rounded-full border-2 border-muted border-t-primary animate-spin" /></div>}>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/signatures" element={<HomePage />} />
                <Route path="/email-signature-generator" element={<EmailSignatureGeneratorPage />} />
                <Route path="/free-email-signature" element={<FreeEmailSignaturePage />} />
                <Route path="/professional-email-signature-examples" element={<ProfessionalEmailSignatureExamplesPage />} />

                <Route path="/templates" element={<Navigate to="/signatures" replace />} />
                <Route path="/how-to-add-to-gmail" element={<GmailGuidePage />} />
                <Route path="/how-to-add-to-outlook" element={<OutlookGuidePage />} />
                <Route path="/how-to-add-to-apple-mail" element={<AppleMailGuidePage />} />
                <Route path="/palette" element={<PalettePage />} />
                <Route path="/color-palette-generator" element={<ColorPaletteGeneratorPage />} />
                <Route path="/color-palette-from-image" element={<ColorFromImageGuidePage />} />
                <Route path="/tailwind-color-palette-generator" element={<TailwindPaletteGuidePage />} />
                <Route path="/soft-autumn-color-palette" element={<SoftAutumnColorPalettePage />} />
                <Route path="/deep-autumn-color-palette" element={<DeepAutumnColorPalettePage />} />
                <Route path="/soft-summer-color-palette" element={<SoftSummerColorPalettePage />} />
                <Route path="/deep-winter-color-palette" element={<DeepWinterColorPalettePage />} />
                <Route path="/pastel-color-palette" element={<PastelColorPalettePage />} />
                <Route path="/blue-color-palette" element={<BlueColorPalettePage />} />
                <Route path="/green-color-palette" element={<GreenColorPalettePage />} />
                <Route path="/spring-color-palette" element={<SpringColorPalettePage />} />
                <Route path="/summer-color-palette" element={<SummerColorPalettePage />} />
                <Route path="/autumn-color-palette" element={<AutumnColorPalettePage />} />
                <Route path="/winter-color-palette" element={<WinterColorPalettePage />} />
                <Route path="/warm-autumn-color-palette" element={<WarmAutumnColorPalettePage />} />
                <Route path="/pink-color-palette" element={<PinkColorPalettePage />} />
                <Route path="/color-wheel" element={<ColorWheelPage />} />
                <Route path="/color-schemes" element={<ColorSchemesPage />} />
                <Route path="/color/:hex" element={<ColorPage />} />
                <Route path="/qr" element={<QRPage />} />
                <Route path="/qr-scanner" element={<QRScannerPage />} />
                <Route path="/qr-code-reader" element={<QRCodeReaderPage />} />
                <Route path="/wifi-qr-code-generator" element={<WiFiQRGeneratorPage />} />
                <Route path="/qr-code-business-card" element={<QRBusinessCardPage />} />
                <Route path="/bulk-qr-code-generator" element={<BulkQRGeneratorPage />} />
                <Route path="/qr-code-for/:useCase" element={<QRUseCasePage />} />
                <Route path="/invoice" element={<InvoicePage />} />
                <Route path="/invoice-generator" element={<InvoiceGeneratorPage />} />
                <Route path="/invoice-template" element={<InvoiceTemplatePage />} />
                <Route path="/free-invoice-template" element={<FreeInvoiceTemplatePage />} />
                <Route path="/how-to-make-an-invoice" element={<HowToMakeAnInvoicePage />} />
                <Route path="/invoice/guide-freelancer" element={<InvoiceGuideFreelancerPage />} />
                <Route path="/invoice/guide-small-business" element={<InvoiceGuideSmallBusinessPage />} />
                <Route path="/gradient" element={<GradientPage />} />
                <Route path="/gradient/guide-oklch" element={<GradientGuideOKLCHPage />} />
                <Route path="/gradient/guide-mesh" element={<GradientGuideMeshPage />} />
                <Route path="/gradient/guide-animated" element={<GradientGuideAnimatedPage />} />
                <Route path="/gradient/ui-gradients" element={<UIGradientsPage />} />
                <Route path="/gradient/grabient" element={<GrabientPage />} />
                <Route path="/gradient/web-gradients" element={<WebGradientsPage />} />
                <Route path="/gradient/web-gradients/:slug" element={<WebGradientsPage />} />
                <Route path="/gradient/coolhue" element={<CoolHuePage />} />
                <Route path="/gradient/buttons" element={<GradientButtonsPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/page/:page" element={<BlogPage />} />
                <Route path="/blog/:slug" element={<BlogPostPage />} />
                <Route path="/login" element={<FbLoginPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
        <Toaster />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
