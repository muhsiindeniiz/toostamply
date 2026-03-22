import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { QRState } from '@/types/qrCode';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function WiFiForm({ state, update }: Props) {
  const [showPw, setShowPw] = useState(false);

  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor="ssid">Network Name (SSID)</Label>
        <Input
          id="ssid"
          placeholder="MyNetwork"
          value={state.wifiSsid}
          onChange={(e) => update({ wifiSsid: e.target.value })}
        />
      </div>

      <div>
        <Label htmlFor="wifi-pw">Password</Label>
        <div className="relative">
          <Input
            id="wifi-pw"
            type={showPw ? 'text' : 'password'}
            placeholder="Password"
            value={state.wifiPassword}
            onChange={(e) => update({ wifiPassword: e.target.value })}
            className="pr-10"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-0 top-0 h-full w-8"
            onClick={() => setShowPw(!showPw)}
          >
            {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      <div>
        <Label>Encryption</Label>
        <Select
          value={state.wifiEncryption}
          onValueChange={(v) => update({ wifiEncryption: v as QRState['wifiEncryption'] })}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="WPA">WPA/WPA2</SelectItem>
            <SelectItem value="WEP">WEP</SelectItem>
            <SelectItem value="nopass">None</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="wifi-hidden"
          checked={state.wifiHidden}
          onCheckedChange={(v) => update({ wifiHidden: !!v })}
        />
        <Label htmlFor="wifi-hidden" className="text-sm font-normal">
          This network is hidden (SSID)
        </Label>
      </div>
    </div>
  );
}
