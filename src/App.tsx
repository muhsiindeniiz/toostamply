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
