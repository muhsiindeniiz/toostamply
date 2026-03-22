import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from '@/components/ui/sonner';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import LandingPage from '@/pages/LandingPage';
import HomePage from '@/pages/HomePage';
import TemplatesPage from '@/pages/TemplatesPage';
import GmailGuidePage from '@/pages/GmailGuidePage';
import OutlookGuidePage from '@/pages/OutlookGuidePage';
import AppleMailGuidePage from '@/pages/AppleMailGuidePage';
import PalettePage from '@/pages/PalettePage';
import ColorFromImageGuidePage from '@/pages/ColorFromImageGuidePage';
import TailwindPaletteGuidePage from '@/pages/TailwindPaletteGuidePage';
import QRPage from '@/pages/QRPage';
import InvoicePage from '@/pages/InvoicePage';
import InvoiceGuideFreelancerPage from '@/pages/InvoiceGuideFreelancerPage';
import InvoiceGuideSmallBusinessPage from '@/pages/InvoiceGuideSmallBusinessPage';
import GradientPage from '@/pages/GradientPage';
import GradientGuideOKLCHPage from '@/pages/GradientGuideOKLCHPage';
import GradientGuideMeshPage from '@/pages/GradientGuideMeshPage';
import GradientGuideAnimatedPage from '@/pages/GradientGuideAnimatedPage';
import UIGradientsPage from '@/pages/UIGradientsPage';
import GrabientPage from '@/pages/GrabientPage';
import WebGradientsPage from '@/pages/WebGradientsPage';
import CoolHuePage from '@/pages/CoolHuePage';
import GradientButtonsPage from '@/pages/GradientButtonsPage';

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-background flex flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/signatures" element={<HomePage />} />
              <Route path="/templates" element={<TemplatesPage />} />
              <Route path="/how-to-add-to-gmail" element={<GmailGuidePage />} />
              <Route path="/how-to-add-to-outlook" element={<OutlookGuidePage />} />
              <Route path="/how-to-add-to-apple-mail" element={<AppleMailGuidePage />} />
              <Route path="/palette" element={<PalettePage />} />
              <Route path="/color-palette-from-image" element={<ColorFromImageGuidePage />} />
              <Route path="/tailwind-color-palette-generator" element={<TailwindPaletteGuidePage />} />
              <Route path="/qr" element={<QRPage />} />
              <Route path="/invoice" element={<InvoicePage />} />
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
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
