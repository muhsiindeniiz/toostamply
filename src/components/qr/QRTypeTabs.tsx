import { useRef, useState, useEffect } from 'react';
import {
  Globe, Wifi, Contact, Mail, MessageSquare, MessageCircle,
  MapPin, Type, Phone, Smartphone, Bitcoin, Calendar,
  ChevronLeft, ChevronRight,
} from 'lucide-react';
import type { QRType, QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

const TYPES: { value: QRType; label: string; icon: React.ElementType }[] = [
  { value: 'website', label: 'Website', icon: Globe },
  { value: 'wifi', label: 'WiFi', icon: Wifi },
  { value: 'vcard', label: 'vCard', icon: Contact },
  { value: 'email', label: 'Email', icon: Mail },
  { value: 'sms', label: 'SMS', icon: MessageSquare },
  { value: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
  { value: 'location', label: 'Location', icon: MapPin },
  { value: 'text', label: 'Text', icon: Type },
  { value: 'phone', label: 'Phone', icon: Phone },
  { value: 'appstore', label: 'App Store', icon: Smartphone },
  { value: 'bitcoin', label: 'Bitcoin', icon: Bitcoin },
  { value: 'event', label: 'Event', icon: Calendar },
];

export function QRTypeTabs({ state, update }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', checkScroll, { passive: true });
    const ro = new ResizeObserver(checkScroll);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      ro.disconnect();
    };
  }, []);

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'right' ? 120 : -120, behavior: 'smooth' });
  };

  return (
    <div className="relative flex items-center gap-1">
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="shrink-0 flex items-center justify-center h-7 w-7 rounded-md border bg-background shadow-sm hover:bg-muted transition-colors"
        >
          <ChevronLeft className="h-4 w-4 text-muted-foreground" />
        </button>
      )}
      <div
        ref={scrollRef}
        className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {TYPES.map((t) => {
          const Icon = t.icon;
          const active = state.activeType === t.value;
          return (
            <button
              key={t.value}
              onClick={() => update({ activeType: t.value })}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                active
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>
      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="shrink-0 flex items-center justify-center h-7 w-7 rounded-md border bg-background shadow-sm hover:bg-muted transition-colors"
        >
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </button>
      )}
    </div>
  );
}
