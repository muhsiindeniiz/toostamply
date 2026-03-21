import { useGoogleFont } from '@/hooks/useGoogleFont';

interface EmailClientFrameProps {
  html: string;
  isEmpty: boolean;
  fontFamily: string;
}

export function EmailClientFrame({ html, isEmpty, fontFamily }: EmailClientFrameProps) {
  // Load the selected Google Font so it renders in the preview
  useGoogleFont(fontFamily);

  return (
    <div className="bg-gray-100 dark:bg-zinc-900 rounded-xl p-6">
      {/* Mock email header */}
      <div className="mb-4 space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">To:</span>
          <span className="text-xs text-muted-foreground">recipient@email.com</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">Subject:</span>
          <span className="text-xs text-muted-foreground">Hello!</span>
        </div>
      </div>

      {/* Email body */}
      <div className="bg-white rounded-lg p-8 min-h-[200px]">
        {/* Fake email body text */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 leading-relaxed">
            Hi there,
          </p>
          <p className="text-sm text-gray-400 mt-2">
            ...
          </p>
        </div>

        {/* Signature area */}
        <div className="border-t border-gray-100 pt-4 mt-4">
          {isEmpty ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gray-100 animate-pulse" />
                <div className="space-y-2 flex-1">
                  <div className="h-3 w-32 bg-gray-100 rounded animate-pulse" />
                  <div className="h-2 w-24 bg-gray-50 rounded animate-pulse" />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-40 bg-gray-50 rounded animate-pulse" />
                <div className="h-2 w-36 bg-gray-50 rounded animate-pulse" />
              </div>
              <div className="pt-2 text-center">
                <p className="text-sm font-medium text-gray-400">
                  Start typing your name &rarr;
                </p>
                <p className="text-xs text-gray-300 mt-1">
                  Your signature will appear here in real time
                </p>
              </div>
            </div>
          ) : (
            <div dangerouslySetInnerHTML={{ __html: html }} />
          )}
        </div>
      </div>
    </div>
  );
}
