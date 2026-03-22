import { useRef } from 'react';
import { Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LogoUploadProps {
  logoDataUrl: string;
  onChange: (dataUrl: string) => void;
}

export function LogoUpload({ logoDataUrl, onChange }: LogoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      alert('Logo must be under 3MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
    // Reset so same file can be re-selected
    e.target.value = '';
  };

  if (logoDataUrl) {
    return (
      <div className="flex items-center gap-3">
        <img
          src={logoDataUrl}
          alt="Logo"
          className="h-16 w-16 rounded-md border object-contain bg-white"
        />
        <Button variant="ghost" size="sm" onClick={() => onChange('')}>
          <X className="h-4 w-4 mr-1" />
          Remove
        </Button>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex items-center justify-center gap-2 w-full h-20 rounded-md border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50 transition-colors text-sm text-muted-foreground cursor-pointer"
      >
        <Upload className="h-4 w-4" />
        Your logo
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        className="hidden"
      />
    </>
  );
}
