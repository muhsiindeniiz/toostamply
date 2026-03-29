import type { QRState } from '@/types/qrCode';

export function buildQRData(state: QRState): string {
  switch (state.activeType) {
    case 'website':
      return state.url || 'https://www.toostamply.com';

    case 'wifi': {
      const hidden = state.wifiHidden ? 'H:true;' : '';
      const enc = state.wifiEncryption === 'nopass' ? 'nopass' : state.wifiEncryption;
      return `WIFI:T:${enc};S:${state.wifiSsid};P:${state.wifiPassword};${hidden};`;
    }

    case 'vcard': {
      const lines: string[] = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${state.vcardLastName};${state.vcardFirstName};;;`,
        `FN:${state.vcardFirstName} ${state.vcardLastName}`,
      ];
      if (state.vcardCompany) lines.push(`ORG:${state.vcardCompany}`);
      if (state.vcardJobTitle) lines.push(`TITLE:${state.vcardJobTitle}`);
      if (state.vcardPhoneMobile) lines.push(`TEL;TYPE=CELL:${state.vcardPhoneMobile}`);
      if (state.vcardPhoneWork) lines.push(`TEL;TYPE=WORK:${state.vcardPhoneWork}`);
      if (state.vcardEmail) lines.push(`EMAIL:${state.vcardEmail}`);
      if (state.vcardWebsite) lines.push(`URL:${state.vcardWebsite}`);
      if (state.vcardAddress) lines.push(`ADR:;;${state.vcardAddress};;;;`);
      lines.push('END:VCARD');
      return lines.join('\n');
    }

    case 'email': {
      const params: string[] = [];
      if (state.emailSubject) params.push(`subject=${encodeURIComponent(state.emailSubject)}`);
      if (state.emailBody) params.push(`body=${encodeURIComponent(state.emailBody)}`);
      const query = params.length > 0 ? `?${params.join('&')}` : '';
      return `mailto:${state.emailTo}${query}`;
    }

    case 'sms': {
      const body = state.smsMessage ? `?body=${encodeURIComponent(state.smsMessage)}` : '';
      return `sms:${state.smsPhone}${body}`;
    }

    case 'whatsapp': {
      const phone = state.whatsappPhone.replace(/\D/g, '');
      const text = state.whatsappMessage ? `?text=${encodeURIComponent(state.whatsappMessage)}` : '';
      return `https://wa.me/${phone}${text}`;
    }

    case 'location':
      return `geo:${state.locationLat},${state.locationLng}`;

    case 'text':
      return state.textContent || ' ';

    case 'phone':
      return `tel:${state.phoneNumber}`;

    case 'appstore':
      return state.appStoreIos || state.appStoreAndroid || 'https://apps.apple.com';

    case 'bitcoin': {
      const params: string[] = [];
      if (state.bitcoinAmount) params.push(`amount=${state.bitcoinAmount}`);
      if (state.bitcoinMessage) params.push(`message=${encodeURIComponent(state.bitcoinMessage)}`);
      const query = params.length > 0 ? `?${params.join('&')}` : '';
      return `bitcoin:${state.bitcoinAddress}${query}`;
    }

    case 'event': {
      const formatDate = (d: string) => {
        if (!d) return '';
        return d.replace(/[-:]/g, '').replace('T', 'T').slice(0, 15);
      };
      return [
        'BEGIN:VEVENT',
        `SUMMARY:${state.eventName}`,
        `LOCATION:${state.eventLocation}`,
        `DTSTART:${formatDate(state.eventStartDate)}`,
        `DTEND:${formatDate(state.eventEndDate)}`,
        `DESCRIPTION:${state.eventDescription}`,
        'END:VEVENT',
      ].join('\n');
    }

    default:
      return 'https://www.toostamply.com';
  }
}
