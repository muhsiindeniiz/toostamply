import { GripVertical, Trash2, Copy } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import type { LineItem } from '@/types/invoice';
import { formatCurrency } from '@/lib/invoiceTotals';

interface LineItemRowProps {
  item: LineItem;
  currencySymbol: string;
  currencyCode: string;
  onUpdate: (id: string, partial: Partial<LineItem>) => void;
  onRemove: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDragStart: (e: React.PointerEvent) => void;
  isDragging: boolean;
  dragOffset: number;
}

export function LineItemRow({
  item,
  currencySymbol,
  currencyCode,
  onUpdate,
  onRemove,
  onDuplicate,
  onDragStart,
  isDragging,
  dragOffset,
}: LineItemRowProps) {
  if (item.type === 'heading') {
    return (
      <div
        className={`flex items-center gap-2 py-2 ${isDragging ? 'opacity-50' : ''}`}
        style={isDragging ? { transform: `translateY(${dragOffset}px)`, zIndex: 10, position: 'relative' } : undefined}
      >
        <button
          type="button"
          className="cursor-grab active:cursor-grabbing touch-none"
          onPointerDown={onDragStart}
        >
          <GripVertical className="h-4 w-4 text-muted-foreground" />
        </button>
        <Input
          value={item.description}
          onChange={(e) => onUpdate(item.id, { description: e.target.value })}
          placeholder="Section heading..."
          className="flex-1 font-semibold h-8"
        />
        <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={() => onRemove(item.id)}>
          <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
        </Button>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-2 py-1.5 ${isDragging ? 'opacity-50' : ''}`}
      style={isDragging ? { transform: `translateY(${dragOffset}px)`, zIndex: 10, position: 'relative' } : undefined}
    >
      <button
        type="button"
        className="cursor-grab active:cursor-grabbing touch-none shrink-0"
        onPointerDown={onDragStart}
      >
        <GripVertical className="h-4 w-4 text-muted-foreground" />
      </button>
      <Input
        value={item.description}
        onChange={(e) => onUpdate(item.id, { description: e.target.value })}
        placeholder="Service or product description"
        className="flex-1 min-w-0 h-8 text-sm"
      />
      <Input
        type="number"
        value={item.quantity || ''}
        onChange={(e) => onUpdate(item.id, { quantity: parseFloat(e.target.value) || 0 })}
        placeholder="1"
        min={0}
        step={1}
        className="w-16 h-8 text-sm text-right shrink-0"
      />
      <div className="relative shrink-0 w-24">
        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground pointer-events-none">
          {currencySymbol}
        </span>
        <Input
          type="number"
          value={item.rate || ''}
          onChange={(e) => onUpdate(item.id, { rate: parseFloat(e.target.value) || 0 })}
          placeholder="0.00"
          min={0}
          step={0.01}
          className="h-8 text-sm text-right pl-6"
        />
      </div>
      <span className="w-24 text-right text-sm shrink-0 tabular-nums">
        {formatCurrency(item.quantity * item.rate, currencyCode, currencySymbol)}
      </span>
      <div className="flex shrink-0">
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onDuplicate(item.id)}>
          <Copy className="h-3 w-3 text-muted-foreground" />
        </Button>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onRemove(item.id)}>
          <Trash2 className="h-3 w-3 text-muted-foreground" />
        </Button>
      </div>
    </div>
  );
}
