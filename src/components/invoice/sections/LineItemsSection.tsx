import { useState, useCallback, useRef } from 'react';
import { Plus, Heading } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LineItemRow } from '@/components/invoice/LineItemRow';
import type { InvoiceState, LineItem } from '@/types/invoice';

interface LineItemsSectionProps {
  state: InvoiceState;
  onUpdateItem: (id: string, partial: Partial<LineItem>) => void;
  onRemoveItem: (id: string) => void;
  onDuplicateItem: (id: string) => void;
  onAddItem: (type?: 'line' | 'heading') => void;
  onReorderItems: (from: number, to: number) => void;
}

export function LineItemsSection({
  state,
  onUpdateItem,
  onRemoveItem,
  onDuplicateItem,
  onAddItem,
  onReorderItems,
}: LineItemsSectionProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const dragStartY = useRef(0);
  const [dragOffset, setDragOffset] = useState(0);

  const handleDragStart = useCallback(
    (index: number) => (e: React.PointerEvent) => {
      e.preventDefault();
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      setDragIndex(index);
      dragStartY.current = e.clientY;
      setDragOffset(0);

      const handleMove = (ev: PointerEvent) => {
        const dy = ev.clientY - dragStartY.current;
        setDragOffset(dy);
        // Determine which item we're over based on approximate row height (48px)
        const rowHeight = 48;
        const offset = Math.round(dy / rowHeight);
        const newOver = Math.max(0, Math.min(state.items.length - 1, index + offset));
        setOverIndex(newOver);
      };

      const handleUp = () => {
        if (dragIndex !== null && overIndex !== null && dragIndex !== overIndex) {
          onReorderItems(dragIndex, overIndex);
        }
        setDragIndex(null);
        setOverIndex(null);
        setDragOffset(0);
        document.removeEventListener('pointermove', handleMove);
        document.removeEventListener('pointerup', handleUp);
      };

      document.addEventListener('pointermove', handleMove);
      document.addEventListener('pointerup', handleUp);
    },
    [dragIndex, overIndex, onReorderItems, state.items.length]
  );

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Line Items</p>

      {/* Column headers */}
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground px-6">
        <span className="flex-1">Description</span>
        <span className="w-16 text-right">Qty</span>
        <span className="w-24 text-right">Rate</span>
        <span className="w-24 text-right">Amount</span>
        <span className="w-14" />
      </div>

      <div className="space-y-0.5">
        {state.items.map((item, index) => (
          <LineItemRow
            key={item.id}
            item={item}
            currencySymbol={state.currencySymbol}
            currencyCode={state.currency}
            onUpdate={onUpdateItem}
            onRemove={onRemoveItem}
            onDuplicate={onDuplicateItem}
            onDragStart={handleDragStart(index)}
            isDragging={dragIndex === index}
            dragOffset={dragIndex === index ? dragOffset : 0}
          />
        ))}
      </div>

      <div className="flex gap-2 pt-1">
        <Button variant="outline" size="sm" onClick={() => onAddItem('line')} className="text-xs">
          <Plus className="h-3.5 w-3.5 mr-1" />
          Add item
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onAddItem('heading')} className="text-xs">
          <Heading className="h-3.5 w-3.5 mr-1" />
          Add section heading
        </Button>
      </div>
    </div>
  );
}
