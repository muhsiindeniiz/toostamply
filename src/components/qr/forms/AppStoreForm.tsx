import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function AppStoreForm({ state, update }: Props) {
  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor="ios-url">iOS App Store URL</Label>
        <Input id="ios-url" type="url" placeholder="https://apps.apple.com/..." value={state.appStoreIos} onChange={(e) => update({ appStoreIos: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="android-url">Google Play URL</Label>
        <Input id="android-url" type="url" placeholder="https://play.google.com/store/apps/..." value={state.appStoreAndroid} onChange={(e) => update({ appStoreAndroid: e.target.value })} />
      </div>
      <p className="text-xs text-muted-foreground">
        Since static QR codes cannot detect the user's device, the iOS URL will be used when both are filled. Consider using a universal link service for multi-platform support.
      </p>
    </div>
  );
}
