import type { QRState } from '@/types/qrCode';
import { WebsiteForm } from './forms/WebsiteForm';
import { WiFiForm } from './forms/WiFiForm';
import { VCardForm } from './forms/VCardForm';
import { EmailForm } from './forms/EmailForm';
import { SMSForm } from './forms/SMSForm';
import { WhatsAppForm } from './forms/WhatsAppForm';
import { LocationForm } from './forms/LocationForm';
import { TextForm } from './forms/TextForm';
import { PhoneForm } from './forms/PhoneForm';
import { AppStoreForm } from './forms/AppStoreForm';
import { BitcoinForm } from './forms/BitcoinForm';
import { EventForm } from './forms/EventForm';

interface Props {
  state: QRState;
  update: (p: Partial<QRState>) => void;
}

export function QRContentForm({ state, update }: Props) {
  switch (state.activeType) {
    case 'website': return <WebsiteForm state={state} update={update} />;
    case 'wifi': return <WiFiForm state={state} update={update} />;
    case 'vcard': return <VCardForm state={state} update={update} />;
    case 'email': return <EmailForm state={state} update={update} />;
    case 'sms': return <SMSForm state={state} update={update} />;
    case 'whatsapp': return <WhatsAppForm state={state} update={update} />;
    case 'location': return <LocationForm state={state} update={update} />;
    case 'text': return <TextForm state={state} update={update} />;
    case 'phone': return <PhoneForm state={state} update={update} />;
    case 'appstore': return <AppStoreForm state={state} update={update} />;
    case 'bitcoin': return <BitcoinForm state={state} update={update} />;
    case 'event': return <EventForm state={state} update={update} />;
    default: return null;
  }
}
