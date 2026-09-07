/**
 * QR code use-case landing pages. Each entry is a distinct search intent
 * ("qr code for restaurant menu", "qr code for wedding", ...) with unique,
 * genuinely useful content — NOT auto-generated boilerplate. Rendered by
 * QRUseCasePage at /qr-code-for/:slug and prerendered with a full crawler body.
 *
 * Adding an entry here automatically creates the route, the static body, the
 * sitemap URL, and the internal links — no other file needs editing.
 */

export interface QRUseCase {
  slug: string;
  /** QR data type to preselect in the generator (?type=...) */
  qrType: 'url' | 'wifi' | 'vcard' | 'whatsapp' | 'email' | 'sms' | 'phone' | 'location' | 'text';
  h1: string;
  title: string;
  description: string;
  keywords: string[];
  /** One-sentence lead under the H1. */
  intro: string;
  /** "What is / why" paragraph. */
  about: string;
  /** Numbered how-to steps. */
  steps: string[];
  /** Benefit bullets specific to this use case. */
  benefits: string[];
  /** Use-case-specific tips. */
  tips?: string[];
  faq: { q: string; a: string }[];
  /** Related use-case slugs to cross-link. */
  related: string[];
}

export const qrUseCases: QRUseCase[] = [
  {
    slug: 'restaurant-menu',
    qrType: 'url',
    h1: 'QR Code for Restaurant Menu',
    title: 'QR Code for Restaurant Menu — Free Generator, No Monthly Fee (2026)',
    description: 'Create a free QR code for your restaurant menu. Link to your online menu, PDF, or ordering page. No monthly subscription, no per-scan fee, no watermark. Print-ready PNG and SVG.',
    keywords: ['qr code for restaurant menu', 'menu qr code generator', 'restaurant qr code', 'qr code menu free', 'digital menu qr code'],
    intro: 'Turn your menu into a scannable QR code for free — no monthly fee, no per-scan charges. Guests scan to open your menu instantly on their phone.',
    about: 'A restaurant menu QR code links to your online menu — a webpage, a hosted PDF, or an ordering page. Guests point their phone camera at the code and the menu opens with no app to install. Unlike paid menu platforms that charge $10–30 a month, a static QR code you generate here is free forever and never expires, as long as the menu URL stays live.',
    steps: [
      'Host your menu online — a page on your website, a Google Doc set to public, or a PDF on Google Drive.',
      'Copy the public link to that menu.',
      'Paste it into the generator below (URL type is preselected).',
      'Add your logo and brand colors so the code matches your restaurant.',
      'Download as SVG for print (menus, table tents, posters) or PNG for digital.',
      'Print it at least 2.5 cm wide and place it on tables, windows, and receipts.',
    ],
    benefits: [
      'No monthly subscription and no per-scan fees — completely free',
      'Never expires as long as your menu link works',
      'Update your menu anytime without reprinting the code (if the URL stays the same)',
      'Add your logo and colors for a branded look',
      'Works on every phone with no app required',
      'SVG export stays razor-sharp at any print size',
    ],
    tips: [
      'Point the QR code at a menu page you control, not a third-party link that might change.',
      'Laminate table QR codes so they survive spills and cleaning.',
      'Add a short call to action next to the code, such as "Scan for our menu".',
      'Test the printed code from a normal reading distance before your first service.',
    ],
    faq: [
      { q: 'Is a restaurant menu QR code really free?', a: 'Yes. A static QR code generated here is free with no signup, no watermark, and no monthly fee. Paid menu platforms charge a subscription; this does not.' },
      { q: 'Does a menu QR code expire?', a: 'No. A static QR code never expires. It keeps working as long as the menu link it points to stays live.' },
      { q: 'Can I update the menu without changing the QR code?', a: 'Yes, if you update the content at the same URL. As long as the link stays the same, you can change the menu behind it as often as you like without reprinting the code.' },
      { q: 'What should the QR code link to?', a: 'A public webpage of your menu, a hosted PDF (Google Drive, your website), or your online ordering page. Anything with a stable public URL works.' },
    ],
    related: ['wifi', 'google-review', 'business-card', 'event'],
  },
  {
    slug: 'wifi',
    qrType: 'wifi',
    h1: 'QR Code for WiFi',
    title: 'WiFi QR Code Generator — Guests Scan to Connect, No Password Typing (2026)',
    description: 'Create a free WiFi QR code so guests connect to your network by scanning — no password typing. Perfect for cafes, hotels, Airbnbs, and offices. No signup, no watermark.',
    keywords: ['qr code for wifi', 'wifi qr code generator', 'wifi qr code', 'scan to connect wifi', 'guest wifi qr code'],
    intro: 'Let guests join your WiFi by scanning a code — no password typing. Free, works on iPhone and Android, and never expires.',
    about: 'A WiFi QR code encodes your network name, password, and security type. When a guest scans it with their phone camera, the phone reads the credentials and offers to connect automatically. It is ideal for cafes, restaurants, hotels, Airbnbs, and offices where you would otherwise read the password aloud or write it on a whiteboard.',
    steps: [
      'Enter your WiFi network name (SSID) exactly as it appears on devices.',
      'Enter your WiFi password.',
      'Choose the security type — WPA/WPA2 for most modern routers.',
      'Add your logo and colors if you want a branded code.',
      'Download as PNG or SVG and print or display it where guests can reach it.',
    ],
    benefits: [
      'Guests connect in seconds without typing the password',
      'Works natively on iPhone (iOS 11+) and Android (10+)',
      'No app to install for you or your guests',
      'Free, no signup, and the code never expires',
      'Everything runs in your browser — your password is never uploaded',
    ],
    tips: [
      'Create a separate guest network and share only that QR code, keeping your main network private.',
      'Place the code at eye level near where guests sit, not behind the counter.',
      'If you change the WiFi password, generate a new code — the old one stops working.',
    ],
    faq: [
      { q: 'Is it safe to share my WiFi password as a QR code?', a: 'A WiFi QR code is as safe as writing the password on paper. Anyone who scans it gets access. Share printed codes only with trusted guests, and consider a separate guest network.' },
      { q: 'Does a WiFi QR code work on iPhone?', a: 'Yes. iPhone scans WiFi QR codes natively from the Camera app on iOS 11 and later — no third-party app needed.' },
      { q: 'What security type should I choose?', a: 'Choose WPA/WPA2 for most home and business routers. Use WPA3 only if your router supports it. Avoid WEP — it is outdated and insecure.' },
      { q: 'Is my password uploaded anywhere?', a: 'No. The QR code is generated entirely in your browser. Your network name and password never leave your device.' },
    ],
    related: ['restaurant-menu', 'business-card', 'google-review', 'event'],
  },
  {
    slug: 'business-card',
    qrType: 'vcard',
    h1: 'QR Code for Business Card',
    title: 'QR Code for Business Card — Free vCard Generator, Scan to Save Contact (2026)',
    description: 'Create a free business card QR code that saves your contact details straight to any phone. vCard QR generator with logo and custom colors. No signup, works on iPhone and Android.',
    keywords: ['qr code for business card', 'business card qr code', 'vcard qr code generator', 'digital business card qr', 'contact qr code'],
    intro: 'Put a QR code on your business card that saves your full contact details to any phone with one scan. Free, branded, and instant.',
    about: 'A business card QR code uses the vCard format to encode your name, job title, phone, email, company, and website. When someone scans it, their phone offers to save you as a contact — no manual typing, no mistyped numbers. It is the fastest way to exchange details at meetings, conferences, and networking events.',
    steps: [
      'Fill in your name, title, company, phone, email, and website (vCard type is preselected).',
      'Add your logo and match the colors to your brand.',
      'Download as SVG for print so it stays sharp on the card.',
      'Place it on the back of your business card with a short "Scan to save my contact" label.',
      'Test that scanning it saves your details correctly before printing a batch.',
    ],
    benefits: [
      'Saves your full contact card with one scan — no typing',
      'No wrong numbers or misspelled emails',
      'Add your logo and brand colors',
      'Works on iPhone and Android with the native camera',
      'Free, no signup, never expires',
    ],
    tips: [
      'Keep the vCard fields concise — name, title, phone, email, website is plenty.',
      'Use SVG for printing so the code is crisp at small sizes.',
      'Add the same QR code to your email signature and LinkedIn banner for reuse.',
    ],
    faq: [
      { q: 'What is a vCard QR code?', a: 'A vCard QR code encodes your contact details in the vCard standard. When scanned, the phone offers to save all of it as a new contact automatically.' },
      { q: 'Does it work on both iPhone and Android?', a: 'Yes. Both platforms read vCard QR codes with the built-in camera and offer to add the contact.' },
      { q: 'Can I add my logo?', a: 'Yes. Upload your logo and it is placed in the center of the code, with error correction raised so it still scans reliably.' },
      { q: 'Will the code stop working if I change jobs?', a: 'The code encodes the details you entered. If your phone or email changes, generate a new code with the updated information.' },
    ],
    related: ['wifi', 'restaurant-menu', 'social-media', 'google-review'],
  },
  {
    slug: 'google-review',
    qrType: 'url',
    h1: 'QR Code for Google Reviews',
    title: 'Google Review QR Code Generator — Free, Scan to Review Your Business (2026)',
    description: 'Create a free Google Review QR code that takes customers straight to your review page. Get more reviews with a scannable code for your counter, receipts, and table tents. No signup.',
    keywords: ['qr code for google review', 'google review qr code', 'google review qr code generator', 'review qr code', 'qr code for reviews'],
    intro: 'Turn happy customers into 5-star reviews. This QR code opens your Google review page directly, so people can leave a review in seconds.',
    about: 'A Google Review QR code links to the "write a review" page for your Google Business Profile. Instead of asking customers to search for your business and scroll to the review button, they scan once and land on the review form. More convenience means more reviews, which lifts your local ranking and trust.',
    steps: [
      'Find your Google review link — in your Google Business Profile, use the "Get more reviews" share link, or use your Place ID review URL.',
      'Copy that review link.',
      'Paste it into the generator below (URL type is preselected).',
      'Add your logo and brand colors.',
      'Download and print it for your counter, receipts, table tents, or packaging.',
    ],
    benefits: [
      'Sends customers straight to your review form — no searching',
      'More reviews improve your local search ranking',
      'Free, no monthly fee, and the code never expires',
      'Brand it with your logo and colors',
      'Print once and reuse it everywhere',
    ],
    tips: [
      'Ask for the review at the moment of a happy interaction, then point to the code.',
      'Add a short prompt like "Loved it? Scan to leave a review".',
      'Place codes where customers wait — the counter, the receipt, the table.',
    ],
    faq: [
      { q: 'How do I get my Google review link?', a: 'Open your Google Business Profile, choose "Ask for reviews" or "Get more reviews", and copy the short share link. That link opens your review form directly.' },
      { q: 'Is the Google review QR code free?', a: 'Yes. It is a static QR code with no signup, no watermark, and no monthly fee. It never expires as long as your review link stays valid.' },
      { q: 'Will more reviews help my ranking?', a: 'More and better reviews are a known factor in local search. Making it easy to review with a QR code typically increases how many customers leave one.' },
      { q: 'Where should I put the code?', a: 'Anywhere customers pause: the counter, receipts, table tents, packaging, and follow-up emails.' },
    ],
    related: ['restaurant-menu', 'wifi', 'social-media', 'business-card'],
  },
  {
    slug: 'wedding',
    qrType: 'url',
    h1: 'QR Code for Wedding Invitations',
    title: 'QR Code for Wedding — Free Generator for RSVP, Registry & Photos (2026)',
    description: 'Create a free wedding QR code for RSVPs, your registry, the venue map, or a shared photo album. Add it to invitations and signs. No signup, no watermark, print-ready.',
    keywords: ['qr code for wedding', 'wedding qr code', 'qr code wedding invitation', 'rsvp qr code', 'wedding photo qr code'],
    intro: 'Add a QR code to your wedding invitations and signs for RSVPs, your registry, directions, or a shared photo album — free and beautifully branded.',
    about: 'A wedding QR code links guests to whatever you want to share: an RSVP form, your gift registry, the venue location, a wedding website, or a shared album where guests upload their photos. One elegant code on the invitation or a welcome sign replaces long URLs nobody wants to type.',
    steps: [
      'Decide what the code should open — RSVP form, registry, wedding website, or photo album.',
      'Copy that link.',
      'Paste it into the generator below and choose colors that match your theme.',
      'Add a monogram or small logo if you like.',
      'Download as SVG so it prints crisply on invitations, signs, and place cards.',
    ],
    benefits: [
      'One code for RSVP, registry, directions, or a shared photo album',
      'Match it to your wedding colors and theme',
      'No guest has to type a long URL',
      'Free, no watermark, and it never expires',
      'SVG export keeps it sharp on printed stationery',
    ],
    tips: [
      'Use a soft on-light color combination that still has enough contrast to scan.',
      'Add a caption such as "Scan to RSVP" so guests know what it does.',
      'Create a shared photo album link so guests can upload their pictures with one scan.',
    ],
    faq: [
      { q: 'What can a wedding QR code link to?', a: 'Anything with a URL: an RSVP form, your registry, a wedding website, directions to the venue, or a shared photo album.' },
      { q: 'Can I match it to my wedding colors?', a: 'Yes. Choose custom foreground and background colors, keeping enough contrast so it still scans reliably.' },
      { q: 'Is it free?', a: 'Yes. No signup, no watermark, and the code never expires as long as the link works.' },
      { q: 'Will it print well on invitations?', a: 'Download the SVG version. It stays perfectly sharp at any size, which is ideal for printed stationery.' },
    ],
    related: ['event', 'social-media', 'business-card', 'restaurant-menu'],
  },
  {
    slug: 'social-media',
    qrType: 'url',
    h1: 'QR Code for Social Media',
    title: 'QR Code for Social Media — Free Generator for Instagram, TikTok & More (2026)',
    description: 'Create a free QR code that links to your social media — Instagram, TikTok, YouTube, LinkedIn, or a link-in-bio page. Grow followers with one scannable code. No signup, no watermark.',
    keywords: ['qr code for social media', 'instagram qr code', 'tiktok qr code', 'social media qr code generator', 'link in bio qr code'],
    intro: 'Turn any social profile or link-in-bio page into a scannable QR code. Put it on packaging, posters, and business cards to grow your following.',
    about: 'A social media QR code links to your profile — Instagram, TikTok, YouTube, LinkedIn, X — or to a link-in-bio page that lists all of them. Instead of asking people to search for your handle, they scan and land on your profile, ready to follow. It is perfect for storefronts, packaging, event booths, and printed marketing.',
    steps: [
      'Copy your profile URL or your link-in-bio page URL.',
      'Paste it into the generator below (URL type is preselected).',
      'Style it with your brand colors and logo.',
      'Download and add it to packaging, posters, flyers, or your business card.',
    ],
    benefits: [
      'One scan takes people straight to your profile — no searching for your handle',
      'Link to a single profile or a link-in-bio page with all of them',
      'Brand it with your logo and colors',
      'Free, no signup, never expires',
    ],
    tips: [
      'Point the code at a link-in-bio page so one code covers every platform.',
      'Add "Scan to follow" so people know what it does.',
      'Place it where people already have their phone out, like a checkout counter.',
    ],
    faq: [
      { q: 'Can one QR code link to all my social profiles?', a: 'Yes — point it at a link-in-bio page that lists every profile. One code then covers Instagram, TikTok, YouTube, and the rest.' },
      { q: 'Does it work for Instagram and TikTok?', a: 'Yes. Use your profile URL or a link-in-bio page. Scanning opens the profile in the browser or app.' },
      { q: 'Is it free?', a: 'Yes. No signup, no watermark, and the code never expires.' },
      { q: 'Can I brand it?', a: 'Yes. Add your logo and choose colors that match your brand.' },
    ],
    related: ['business-card', 'wedding', 'google-review', 'restaurant-menu'],
  },
  {
    slug: 'whatsapp',
    qrType: 'whatsapp',
    h1: 'QR Code for WhatsApp',
    title: 'QR Code for WhatsApp — Free Generator, Scan to Chat Instantly (2026)',
    description: 'Create a free WhatsApp QR code that opens a chat with you when scanned — with an optional pre-filled message. Perfect for support, sales, and shopfronts. No signup, no watermark.',
    keywords: ['qr code for whatsapp', 'whatsapp qr code generator', 'whatsapp qr code', 'scan to chat whatsapp', 'click to chat qr code'],
    intro: 'Let customers start a WhatsApp chat with you by scanning a code — with an optional pre-written first message. Free and instant.',
    about: 'A WhatsApp QR code opens a chat with your number, optionally pre-filled with a message like "Hi, I have a question about…". It removes the friction of saving your number first, so customers reach you immediately. It is ideal for support desks, sales, storefronts, and printed ads.',
    steps: [
      'Enter your WhatsApp number in international format (WhatsApp type is preselected).',
      'Optionally add a pre-filled message to start the conversation.',
      'Style the code with your colors and logo.',
      'Download and place it on signage, packaging, or your website.',
    ],
    benefits: [
      'Customers reach you on WhatsApp with one scan',
      'Optional pre-filled message starts the conversation for them',
      'No need for customers to save your number first',
      'Free, no signup, never expires',
    ],
    faq: [
      { q: 'How does a WhatsApp QR code work?', a: 'It encodes a wa.me link to your number. Scanning opens WhatsApp with a chat to you, optionally pre-filled with a message.' },
      { q: 'Do I need WhatsApp Business?', a: 'No. It works with any WhatsApp account. WhatsApp Business adds features like a catalog and away messages, but the QR code works either way.' },
      { q: 'Is it free?', a: 'Yes. No signup, no watermark, and the code never expires.' },
    ],
    related: ['business-card', 'social-media', 'google-review', 'restaurant-menu'],
  },
  {
    slug: 'event',
    qrType: 'url',
    h1: 'QR Code for Events',
    title: 'QR Code for Events — Free Generator for Tickets, Check-in & Info (2026)',
    description: 'Create a free event QR code for tickets, check-in, schedules, or an RSVP page. Add it to flyers, badges, and signs. No signup, no watermark, print-ready PNG and SVG.',
    keywords: ['qr code for event', 'event qr code generator', 'qr code for tickets', 'conference qr code', 'event check in qr code'],
    intro: 'Add a QR code to event flyers, tickets, and badges that links to your schedule, RSVP page, tickets, or check-in — free and print-ready.',
    about: 'An event QR code links attendees to whatever they need: the ticket page, the schedule, an RSVP or registration form, a venue map, or a check-in link. One code on the flyer, badge, or sign replaces long URLs and keeps everything one scan away.',
    steps: [
      'Choose what the code opens — tickets, schedule, RSVP, or check-in page.',
      'Copy that link and paste it into the generator below.',
      'Match the colors to your event branding and add a logo.',
      'Download as SVG for print and add it to flyers, badges, and signage.',
    ],
    benefits: [
      'One code for tickets, schedule, RSVP, or check-in',
      'Match it to your event branding',
      'Free, no per-scan fee, never expires',
      'Print-ready SVG stays sharp on badges and posters',
    ],
    faq: [
      { q: 'What can an event QR code link to?', a: 'Tickets, the schedule, an RSVP or registration form, a venue map, or a check-in page — anything with a URL.' },
      { q: 'Is it free?', a: 'Yes. No signup, no watermark, and no per-scan charge.' },
      { q: 'Can I brand it?', a: 'Yes. Add your logo and choose colors to match the event.' },
    ],
    related: ['wedding', 'google-review', 'social-media', 'restaurant-menu'],
  },
];

export function getQRUseCase(slug: string): QRUseCase | undefined {
  return qrUseCases.find((u) => u.slug === slug);
}
