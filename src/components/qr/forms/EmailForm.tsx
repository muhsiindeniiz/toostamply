import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function EmailForm({ state, update }: Props) {
  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor="email-to">To</Label>
        <Input id="email-to" type="email" placeholder="recipient@example.com" value={state.emailTo} onChange={(e) => update({ emailTo: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="email-subj">Subject</Label>
        <Input id="email-subj" value={state.emailSubject} onChange={(e) => update({ emailSubject: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="email-body">Body</Label>
        <Textarea id="email-body" rows={3} value={state.emailBody} onChange={(e) => update({ emailBody: e.target.value })} />
      </div>
    </div>
  );
}
