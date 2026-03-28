import { useState, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { toast } from 'sonner';
import { CheckCircle, Lock, Star, Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useInvoiceState } from '@/hooks/useInvoiceState';
import { InvoiceForm } from '@/components/invoice/InvoiceForm';
import { InvoicePreview } from '@/components/invoice/InvoicePreview';
import { generateAndDownloadPDF } from '@/lib/generatePDF';

const jsonLdApp = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'TooStamply Invoice Generator',
  url: 'https://www.toostamply.com/invoice',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is this really free forever?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes, no credit card, no trial, no limits. The invoice generator is completely free.' },
    },
    {
      '@type': 'Question',
      name: 'Do I need to sign up?',
      acceptedAnswer: { '@type': 'Answer', text: 'No, start creating invoices immediately. No account or registration required.' },
    },
    {
      '@type': 'Question',
      name: 'Will my invoice have a watermark?',
      acceptedAnswer: { '@type': 'Answer', text: 'Never. All invoices are clean with no watermarks, branding, or ads.' },
    },
    {
      '@type': 'Question',
      name: 'Can I use this for my business?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes, for any business type, any country. The invoices are professionally formatted.' },
    },
    {
      '@type': 'Question',
      name: 'How many invoices can I create?',
      acceptedAnswer: { '@type': 'Answer', text: 'Unlimited. There are no caps on the number of invoices you can create or download.' },
    },
    {
      '@type': 'Question',
      name: 'Where is my data stored?',
      acceptedAnswer: { '@type': 'Answer', text: 'Only in your browser. We never see, store, or transmit any of your invoice data.' },
    },
  ],
};

export default function InvoicePage() {
  const invoiceState = useInvoiceState();
  const { state, update, saveToHistory, incrementInvoiceNumber } = invoiceState;
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = useCallback(async () => {
    setIsGenerating(true);
    try {
      await generateAndDownloadPDF(state);
      saveToHistory();
      if (state.status === 'Draft') update({ status: 'Sent' });
      incrementInvoiceNumber();
      toast.success('PDF downloaded successfully');
    } catch (err) {
      console.error('PDF generation failed:', err);
      toast.error('PDF generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }, [state, saveToHistory, update, incrementInvoiceNumber]);

  const handleDownloadFromHistory = useCallback(async (id: string) => {
    const record = invoiceState.history.find((r) => r.id === id);
    if (!record) return;
    setIsGenerating(true);
    try {
      await generateAndDownloadPDF(record.state);
      toast.success('PDF downloaded');
    } catch (err) {
      console.error('PDF generation failed:', err);
      toast.error('PDF generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }, [invoiceState.history]);

  const handleCopyLink = useCallback(() => {
    try {
      const json = JSON.stringify(state);
      const encoded = btoa(unescape(encodeURIComponent(json)));
      const url = `${window.location.origin}/invoice#${encoded}`;
      navigator.clipboard.writeText(url);
      toast.success('Invoice link copied to clipboard');
    } catch {
      toast.error('Failed to copy link');
    }
  }, [state]);

  const handleMarkSent = useCallback(() => {
    update({ status: 'Sent' });
    toast.success('Invoice marked as sent');
  }, [update]);

  // Load from URL hash on mount
  useState(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      try {
        const json = decodeURIComponent(escape(atob(hash)));
        const parsed = JSON.parse(json);
        update(parsed);
        window.history.replaceState(null, '', '/invoice');
      } catch {
        // ignore invalid hash
      }
    }
  });

  const getNextNumber = useCallback(() => {
    const seq = parseInt(localStorage.getItem('toostamply_invoice_seq') || '1', 10) + 1;
    return `INV-${String(seq).padStart(3, '0')}`;
  }, []);

  return (
    <>
      <Helmet>
        <title>Free Invoice Generator — Create & Download PDF Invoices Online | TooStamply</title>
        <meta name="description" content="Free invoice generator — create professional PDF invoices in minutes. Add your logo, multi-currency support, no signup, no watermark, no invoice limits. The best free invoice maker online." />
        <meta name="keywords" content="free invoice generator, invoice generator, invoice maker, free invoice maker, online invoice generator, pdf invoice generator, invoice template, free invoice creator" />
        <link rel="canonical" href="https://www.toostamply.com/invoice" />
        <meta property="og:title" content="Free Invoice Generator | TooStamply — No Signup, No Limits" />
        <meta property="og:description" content="Professional PDF invoices in minutes. Free forever, no signup required, no watermark." />
        <meta property="og:url" content="https://www.toostamply.com/invoice" />
        <script type="application/ld+json">{JSON.stringify(jsonLdApp)}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLdFaq)}</script>
      </Helmet>

      {/* Value prop + trust badges */}
      <div className="text-center py-6 px-4 border-b">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
          Create a professional invoice in under 60 seconds
        </h1>
        <div className="flex items-center justify-center gap-4 sm:gap-6 text-sm text-muted-foreground flex-wrap">
          <span className="flex items-center gap-1.5">
            <CheckCircle className="h-4 w-4 text-green-500" />
            Free forever
          </span>
          <span className="flex items-center gap-1.5">
            <Lock className="h-4 w-4 text-muted-foreground" />
            No signup required
          </span>
          <span className="flex items-center gap-1.5">
            <Star className="h-4 w-4 text-muted-foreground" />
            No watermark ever
          </span>
        </div>
      </div>

      {/* Desktop: two-panel layout */}
      <div className="hidden lg:flex max-w-7xl mx-auto">
        <aside className="w-[520px] shrink-0 border-r sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-6">
          <InvoiceForm
            state={state}
            update={update}
            addItem={invoiceState.addItem}
            removeItem={invoiceState.removeItem}
            updateItem={invoiceState.updateItem}
            duplicateItem={invoiceState.duplicateItem}
            reorderItems={invoiceState.reorderItems}
            saveBusiness={invoiceState.saveBusiness}
            savedClients={invoiceState.savedClients}
            loadClient={invoiceState.loadClient}
            saveClient={invoiceState.saveClient}
            removeClient={invoiceState.removeClient}
            history={invoiceState.history}
            loadFromHistory={invoiceState.loadFromHistory}
            deleteFromHistory={invoiceState.deleteFromHistory}
            clearHistory={invoiceState.clearHistory}
            onDownloadFromHistory={handleDownloadFromHistory}
            getNextNumber={getNextNumber}
          />
        </aside>
        <div className="flex-1 min-w-0 p-6">
          <InvoicePreview
            state={state}
            onDownload={handleDownload}
            onCopyLink={handleCopyLink}
            onMarkSent={handleMarkSent}
            isGenerating={isGenerating}
          />
        </div>
      </div>

      {/* Mobile: single column */}
      <div className="lg:hidden">
        <div className="p-4 pb-24">
          <InvoiceForm
            state={state}
            update={update}
            addItem={invoiceState.addItem}
            removeItem={invoiceState.removeItem}
            updateItem={invoiceState.updateItem}
            duplicateItem={invoiceState.duplicateItem}
            reorderItems={invoiceState.reorderItems}
            saveBusiness={invoiceState.saveBusiness}
            savedClients={invoiceState.savedClients}
            loadClient={invoiceState.loadClient}
            saveClient={invoiceState.saveClient}
            removeClient={invoiceState.removeClient}
            history={invoiceState.history}
            loadFromHistory={invoiceState.loadFromHistory}
            deleteFromHistory={invoiceState.deleteFromHistory}
            clearHistory={invoiceState.clearHistory}
            onDownloadFromHistory={handleDownloadFromHistory}
            getNextNumber={getNextNumber}
          />
          <div className="mt-8">
            <InvoicePreview
              state={state}
              onDownload={handleDownload}
              onCopyLink={handleCopyLink}
              onMarkSent={handleMarkSent}
              isGenerating={isGenerating}
            />
          </div>
        </div>

        {/* Sticky bottom bar */}
        <div className="fixed bottom-0 inset-x-0 bg-background/95 backdrop-blur border-t p-3 z-30">
          <Button className="w-full" onClick={handleDownload} disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </>
            )}
          </Button>
        </div>
      </div>
    </>
  );
}
