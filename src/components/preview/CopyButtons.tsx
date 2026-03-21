import { useState } from 'react';
import { Mail, Monitor, Code, Check } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { copyForGmail, copyForOutlook, copyHtml } from '@/lib/clipboard';
import type { SignatureData } from '@/types/signature';

interface CopyButtonsProps {
  html: string;
  data: SignatureData;
}

type CopyTarget = 'gmail' | 'outlook' | 'html';

export function CopyButtons({ html, data }: CopyButtonsProps) {
  const [copied, setCopied] = useState<CopyTarget | null>(null);

  const handleCopy = async (target: CopyTarget) => {
    try {
      switch (target) {
        case 'gmail':
          await copyForGmail(html);
          toast.success('Copied! Now paste in Gmail Settings \u2192 Signature');
          break;
        case 'outlook':
          await copyForOutlook(html, data);
          toast.success('Copied! Now paste in Outlook Signature Settings');
          break;
        case 'html':
          await copyHtml(html);
          toast.success('HTML copied to clipboard');
          break;
      }
      setCopied(target);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      toast.error('Failed to copy. Please try again.');
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleCopy('gmail')}
        className="flex-1 min-w-[140px]"
      >
        {copied === 'gmail' ? (
          <Check className="h-4 w-4 text-green-500" />
        ) : (
          <Mail className="h-4 w-4" />
        )}
        Copy for Gmail
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={() => handleCopy('outlook')}
        className="flex-1 min-w-[140px]"
      >
        {copied === 'outlook' ? (
          <Check className="h-4 w-4 text-green-500" />
        ) : (
          <Monitor className="h-4 w-4" />
        )}
        Copy for Outlook
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={() => handleCopy('html')}
        className="flex-1 min-w-[140px]"
      >
        {copied === 'html' ? (
          <Check className="h-4 w-4 text-green-500" />
        ) : (
          <Code className="h-4 w-4" />
        )}
        Copy HTML
      </Button>
    </div>
  );
}
