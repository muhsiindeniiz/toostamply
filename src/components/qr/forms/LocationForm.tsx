import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function LocationForm({ state, update }: Props) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="loc-lat">Latitude</Label>
          <Input id="loc-lat" placeholder="37.7749" value={state.locationLat} onChange={(e) => update({ locationLat: e.target.value })} />
        </div>
        <div>
          <Label htmlFor="loc-lng">Longitude</Label>
          <Input id="loc-lng" placeholder="-122.4194" value={state.locationLng} onChange={(e) => update({ locationLng: e.target.value })} />
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        Tip: open Google Maps, right-click any location, and copy the coordinates shown at the top of the menu.
      </p>
    </div>
  );
}
