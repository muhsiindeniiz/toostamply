import { useState, useCallback, useEffect, useRef } from 'react';
import type { InvoiceState, LineItem, SavedClient, InvoiceRecord } from '@/types/invoice';
import { defaultInvoiceState } from '@/types/invoice';

const DRAFT_KEY = 'toostamply_invoice_draft';
const BUSINESS_KEY = 'toostamply_invoice_business';
const CLIENTS_KEY = 'toostamply_invoice_clients';
const HISTORY_KEY = 'toostamply_invoice_history';
const SEQ_KEY = 'toostamply_invoice_seq';
const MAX_HISTORY = 50;

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota exceeded — silently ignore
  }
}

function getInitialState(): InvoiceState {
  const draft = loadJSON<InvoiceState | null>(DRAFT_KEY, null);
  if (draft) return { ...defaultInvoiceState, ...draft };

  // Pre-fill business details if saved
  const biz = loadJSON<Partial<InvoiceState> | null>(BUSINESS_KEY, null);
  if (biz) return { ...defaultInvoiceState, ...biz };

  return { ...defaultInvoiceState };
}

export function useInvoiceState() {
  const [state, setState] = useState<InvoiceState>(getInitialState);
  const [savedClients, setSavedClients] = useState<SavedClient[]>(() =>
    loadJSON<SavedClient[]>(CLIENTS_KEY, [])
  );
  const [history, setHistory] = useState<InvoiceRecord[]>(() =>
    loadJSON<InvoiceRecord[]>(HISTORY_KEY, [])
  );

  const stateRef = useRef(state);
  stateRef.current = state;

  // Persist draft on every change
  useEffect(() => {
    const { logoDataUrl: _logo, ...rest } = state;
    // persist logo separately only if small enough
    const toSave = state.logoDataUrl.length < 500_000
      ? state
      : { ...rest, logoDataUrl: '' };
    saveJSON(DRAFT_KEY, toSave);
  }, [state]);

  const update = useCallback((partial: Partial<InvoiceState>) => {
    setState((prev) => ({ ...prev, ...partial }));
  }, []);

  // Line item operations
  const addItem = useCallback((type: 'line' | 'heading' = 'line') => {
    setState((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: crypto.randomUUID(),
          type,
          description: '',
          quantity: type === 'line' ? 1 : 0,
          rate: 0,
          amount: 0,
        },
      ],
    }));
  }, []);

  const removeItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  }, []);

  const updateItem = useCallback((id: string, partial: Partial<LineItem>) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id !== id) return item;
        const updated = { ...item, ...partial };
        if (updated.type === 'line') {
          updated.amount = Math.round(updated.quantity * updated.rate * 100) / 100;
        }
        return updated;
      }),
    }));
  }, []);

  const duplicateItem = useCallback((id: string) => {
    setState((prev) => {
      const idx = prev.items.findIndex((item) => item.id === id);
      if (idx === -1) return prev;
      const clone = { ...prev.items[idx], id: crypto.randomUUID() };
      const items = [...prev.items];
      items.splice(idx + 1, 0, clone);
      return { ...prev, items };
    });
  }, []);

  const reorderItems = useCallback((fromIndex: number, toIndex: number) => {
    setState((prev) => {
      const items = [...prev.items];
      const [moved] = items.splice(fromIndex, 1);
      items.splice(toIndex, 0, moved);
      return { ...prev, items };
    });
  }, []);

  // Business details
  const saveBusiness = useCallback(() => {
    const biz: Partial<InvoiceState> = {
      businessName: stateRef.current.businessName,
      yourName: stateRef.current.yourName,
      email: stateRef.current.email,
      phone: stateRef.current.phone,
      addressLine1: stateRef.current.addressLine1,
      addressLine2: stateRef.current.addressLine2,
      city: stateRef.current.city,
      state: stateRef.current.state,
      postalCode: stateRef.current.postalCode,
      country: stateRef.current.country,
      website: stateRef.current.website,
      taxId: stateRef.current.taxId,
      logoDataUrl: stateRef.current.logoDataUrl,
    };
    saveJSON(BUSINESS_KEY, biz);
  }, []);

  // Saved clients
  const saveClient = useCallback(() => {
    const s = stateRef.current;
    if (!s.clientName.trim()) return;
    const client: SavedClient = {
      id: crypto.randomUUID(),
      name: s.clientName,
      contactPerson: s.contactPerson,
      clientEmail: s.clientEmail,
      clientPhone: s.clientPhone,
      clientAddressLine1: s.clientAddressLine1,
      clientAddressLine2: s.clientAddressLine2,
      clientCity: s.clientCity,
      clientState: s.clientState,
      clientPostalCode: s.clientPostalCode,
      clientCountry: s.clientCountry,
    };
    setSavedClients((prev) => {
      const next = [...prev, client];
      saveJSON(CLIENTS_KEY, next);
      return next;
    });
  }, []);

  const loadClient = useCallback((id: string) => {
    const client = savedClients.find((c) => c.id === id);
    if (!client) return;
    setState((prev) => ({
      ...prev,
      clientName: client.name,
      contactPerson: client.contactPerson,
      clientEmail: client.clientEmail,
      clientPhone: client.clientPhone,
      clientAddressLine1: client.clientAddressLine1,
      clientAddressLine2: client.clientAddressLine2,
      clientCity: client.clientCity,
      clientState: client.clientState,
      clientPostalCode: client.clientPostalCode,
      clientCountry: client.clientCountry,
    }));
  }, [savedClients]);

  const removeClient = useCallback((id: string) => {
    setSavedClients((prev) => {
      const next = prev.filter((c) => c.id !== id);
      saveJSON(CLIENTS_KEY, next);
      return next;
    });
  }, []);

  // Invoice history
  const saveToHistory = useCallback(() => {
    const record: InvoiceRecord = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      state: { ...stateRef.current },
    };
    setHistory((prev) => {
      const next = [record, ...prev].slice(0, MAX_HISTORY);
      saveJSON(HISTORY_KEY, next);
      return next;
    });
  }, []);

  const loadFromHistory = useCallback((id: string) => {
    const record = history.find((r) => r.id === id);
    if (record) setState({ ...record.state });
  }, [history]);

  const deleteFromHistory = useCallback((id: string) => {
    setHistory((prev) => {
      const next = prev.filter((r) => r.id !== id);
      saveJSON(HISTORY_KEY, next);
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    saveJSON(HISTORY_KEY, []);
  }, []);

  // Invoice number auto-increment
  const incrementInvoiceNumber = useCallback(() => {
    const seq = loadJSON<number>(SEQ_KEY, 1) + 1;
    saveJSON(SEQ_KEY, seq);
    const num = String(seq).padStart(3, '0');
    setState((prev) => ({ ...prev, invoiceNumber: `INV-${num}` }));
  }, []);

  const getNextInvoiceNumber = useCallback((): string => {
    const seq = loadJSON<number>(SEQ_KEY, 1) + 1;
    const num = String(seq).padStart(3, '0');
    return `INV-${num}`;
  }, []);

  // Reset draft
  const resetDraft = useCallback(() => {
    const biz = loadJSON<Partial<InvoiceState> | null>(BUSINESS_KEY, null);
    const fresh = biz
      ? { ...defaultInvoiceState, ...biz, invoiceNumber: getNextInvoiceNumber() }
      : { ...defaultInvoiceState, invoiceNumber: getNextInvoiceNumber() };
    setState(fresh);
  }, [getNextInvoiceNumber]);

  return {
    state,
    update,
    addItem,
    removeItem,
    updateItem,
    duplicateItem,
    reorderItems,
    saveBusiness,
    savedClients,
    saveClient,
    loadClient,
    removeClient,
    history,
    saveToHistory,
    loadFromHistory,
    deleteFromHistory,
    clearHistory,
    incrementInvoiceNumber,
    resetDraft,
  };
}
