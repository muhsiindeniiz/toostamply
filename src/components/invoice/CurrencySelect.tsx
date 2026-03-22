import { useState, useMemo } from 'react';
import { currencyList } from '@/lib/currencyList';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { ChevronDown } from 'lucide-react';

interface CurrencySelectProps {
  value: string;
  onChange: (code: string, symbol: string) => void;
}

export function CurrencySelect({ value, onChange }: CurrencySelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const current = currencyList.find((c) => c.code === value);

  const filtered = useMemo(() => {
    if (!search.trim()) return currencyList;
    const q = search.toLowerCase();
    return currencyList.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.symbol.includes(q)
    );
  }, [search]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <button
            type="button"
            className="flex items-center justify-between w-full h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm cursor-pointer"
          >
            <span>
              {current ? `${current.flag} ${current.code} (${current.symbol})` : 'Select currency'}
            </span>
            <ChevronDown className="h-3.5 w-3.5 opacity-50" />
          </button>
        }
      />
      <PopoverContent className="w-72 p-0" align="start">
        <div className="p-2">
          <Input
            placeholder="Search currencies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-8"
          />
        </div>
        <div className="max-h-60 overflow-y-auto">
          {filtered.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => {
                onChange(c.code, c.symbol);
                setOpen(false);
                setSearch('');
              }}
              className={`flex items-center gap-2 w-full px-3 py-1.5 text-sm hover:bg-muted transition-colors cursor-pointer ${
                c.code === value ? 'bg-muted font-medium' : ''
              }`}
            >
              <span>{c.flag}</span>
              <span className="font-mono">{c.code}</span>
              <span className="text-muted-foreground">{c.symbol}</span>
              <span className="text-muted-foreground text-xs ml-auto truncate">{c.name}</span>
            </button>
          ))}
          {filtered.length === 0 && (
            <p className="px-3 py-4 text-sm text-muted-foreground text-center">No currencies found</p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
