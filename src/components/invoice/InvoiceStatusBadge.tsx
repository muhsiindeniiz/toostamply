import type { InvoiceStatus } from '@/types/invoice';

interface InvoiceStatusBadgeProps {
  status: InvoiceStatus;
  dueDate: string;
}

export function InvoiceStatusBadge({ status, dueDate }: InvoiceStatusBadgeProps) {
  // Auto-detect overdue
  let effectiveStatus = status;
  if (status !== 'Paid' && dueDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate + 'T00:00:00');
    if (due < today) effectiveStatus = 'Overdue';
  }

  const styles: Record<InvoiceStatus, string> = {
    Draft: 'bg-gray-100 text-gray-600',
    Sent: 'bg-blue-100 text-blue-700',
    Paid: 'bg-green-100 text-green-700',
    Overdue: 'bg-red-100 text-red-700',
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${styles[effectiveStatus]}`}>
      {effectiveStatus}
    </span>
  );
}
