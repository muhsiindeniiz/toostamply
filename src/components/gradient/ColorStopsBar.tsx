import { useRef, useCallback } from 'react';
import type { ColorStop } from '@/types/gradient';

interface ColorStopsBarProps {
  stops: ColorStop[];
  selectedId: string | null;
  gradientCSS: string;
  onSelect: (id: string) => void;
  onUpdatePosition: (id: string, position: number) => void;
  onAdd: (position: number) => void;
  onRemove: (id: string) => void;
}

export function ColorStopsBar({
  stops,
  selectedId,
  gradientCSS,
  onSelect,
  onUpdatePosition,
  onAdd,
  onRemove,
}: ColorStopsBarProps) {
  const barRef = useRef<HTMLDivElement>(null);

  const getPosition = useCallback((clientX: number): number => {
    if (!barRef.current) return 50;
    const rect = barRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    return Math.round((x / rect.width) * 100);
  }, []);

  const handleBarClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('[data-stop]')) return;
    const pos = getPosition(e.clientX);
    onAdd(pos);
  };

  const handleDrag = useCallback(
    (id: string) => (e: React.PointerEvent) => {
      e.preventDefault();
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      onSelect(id);

      const move = (ev: PointerEvent) => {
        onUpdatePosition(id, getPosition(ev.clientX));
      };
      const up = () => {
        document.removeEventListener('pointermove', move);
        document.removeEventListener('pointerup', up);
      };
      document.addEventListener('pointermove', move);
      document.addEventListener('pointerup', up);
    },
    [getPosition, onSelect, onUpdatePosition]
  );

  return (
    <div
      ref={barRef}
      onClick={handleBarClick}
      className="relative h-14 rounded-lg cursor-crosshair border overflow-hidden"
      style={{ background: gradientCSS }}
    >
      {stops.map((stop) => (
        <div
          key={stop.id}
          data-stop
          onPointerDown={handleDrag(stop.id)}
          onDoubleClick={() => stops.length > 2 && onRemove(stop.id)}
          className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full border-[3px] cursor-grab active:cursor-grabbing touch-none transition-shadow ${
            selectedId === stop.id ? 'border-white ring-2 ring-primary shadow-lg scale-110' : 'border-white shadow-md'
          }`}
          style={{
            left: `${stop.position}%`,
            backgroundColor: stop.hex,
          }}
        />
      ))}
    </div>
  );
}
