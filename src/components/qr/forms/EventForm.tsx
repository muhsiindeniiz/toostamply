import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function EventForm({ state, update }: Props) {
  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor="ev-name">Event Name</Label>
        <Input id="ev-name" value={state.eventName} onChange={(e) => update({ eventName: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="ev-loc">Location</Label>
        <Input id="ev-loc" value={state.eventLocation} onChange={(e) => update({ eventLocation: e.target.value })} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="ev-start">Start Date</Label>
          <Input id="ev-start" type="datetime-local" value={state.eventStartDate} onChange={(e) => update({ eventStartDate: e.target.value })} />
        </div>
        <div>
          <Label htmlFor="ev-end">End Date</Label>
          <Input id="ev-end" type="datetime-local" value={state.eventEndDate} onChange={(e) => update({ eventEndDate: e.target.value })} />
        </div>
      </div>
      <div>
        <Label htmlFor="ev-desc">Description</Label>
        <Textarea id="ev-desc" rows={3} value={state.eventDescription} onChange={(e) => update({ eventDescription: e.target.value })} />
      </div>
    </div>
  );
}
