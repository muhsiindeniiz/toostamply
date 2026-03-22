import { UserPlus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { SavedClient } from '@/types/invoice';

interface SavedClientSelectProps {
  clients: SavedClient[];
  onLoad: (id: string) => void;
  onSave: () => void;
  onRemove: (id: string) => void;
}

export function SavedClientSelect({ clients, onLoad, onSave, onRemove }: SavedClientSelectProps) {
  if (clients.length === 0) {
    return (
      <Button variant="ghost" size="sm" onClick={onSave} className="text-xs">
        <UserPlus className="h-3.5 w-3.5 mr-1" />
        Save client
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <select
        defaultValue=""
        onChange={(e) => {
          if (e.target.value) onLoad(e.target.value);
          e.target.value = '';
        }}
        className="flex h-8 flex-1 rounded-md border border-input bg-transparent px-2 text-xs shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        <option value="">Saved clients...</option>
        {clients.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={onSave}>
        <UserPlus className="h-3.5 w-3.5" />
      </Button>
      {clients.length > 0 && (
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 shrink-0 text-destructive"
          onClick={() => {
            const last = clients[clients.length - 1];
            if (last) onRemove(last.id);
          }}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      )}
    </div>
  );
}
