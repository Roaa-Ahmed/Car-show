export type Bilingual = { en: string; ar: string }

export type Location = {
  id: string
  name: Bilingual
  address: Bilingual
  hours: Bilingual
  note: Bilingual
}

export type Series = {
  id: string
  code: string
  name: string
  image: string
}

export const site = {
  brand: 'AURUM MOTORS',
  founded: 2011,
  phone: '+20 100 448 2011',
  email: 'atelier@aurummotors.com',
  currency: 'EGP',
  locations: [
    {
      id: 'new-cairo',
      name: { en: 'New Cairo — Fifth Settlement', ar: 'القاهرة الجديدة — التجمع الخامس' },
      address: { en: 'Plot 12, North 90th Street, New Cairo', ar: 'قطعة ١٢، شارع التسعين الشمالي، القاهرة الجديدة' },
      hours: { en: 'Daily · 09:00 — 22:00', ar: 'يوميًا · ٠٩:٠٠ — ٢٢:٠٠' },
      note: { en: 'Flagship atelier & handover lounge', ar: 'الأتيليه الرئيسي وصالة التسليم' },
    },
    {
      id: 'sheikh-zayed',
      name: { en: 'Sheikh Zayed — Beverly Hills', ar: 'الشيخ زايد — بيفرلي هيلز' },
      address: { en: 'Beverly Hills Gate 3, Sheikh Zayed City', ar: 'بيفرلي هيلز بوابة ٣، مدينة الشيخ زايد' },
      hours: { en: 'Daily · 10:00 — 21:00', ar: 'يوميًا · ١٠:٠٠ — ٢١:٠٠' },
      note: { en: 'Showroom & service reception', ar: 'صالة العرض واستقبال الصيانة' },
    },
    {
      id: 'alexandria',
      name: { en: 'Alexandria — Kafr Abdo', ar: 'الإسكندرية — كفر عبده' },
      address: { en: '18 Ahmed Shawky Street, Kafr Abdo, Alexandria', ar: '١٨ شارع أحمد شوقي، كفر عبده، الإسكندرية' },
      hours: { en: 'Daily · 10:00 — 20:00', ar: 'يوميًا · ١٠:٠٠ — ٢٠:٠٠' },
      note: { en: 'Coastal delivery point', ar: 'نقطة تسليم الساحل' },
    },
    {
      id: 'hurghada',
      name: { en: 'Hurghada — Airport', ar: 'الغردقة — المطار' },
      address: { en: 'Terminal 1 arrivals, Hurghada International', ar: 'صالة الوصول ١، مطار الغردقة الدولي' },
      hours: { en: 'Daily · 08:00 — 23:00', ar: 'يوميًا · ٠٨:٠٠ — ٢٣:٠٠' },
      note: { en: 'Key-in-hand airport delivery', ar: 'تسليم المفتاح في المطار' },
    },
  ] as Location[],
  series: [
    { id: 'one', code: '01', name: 'ONE', image: '/media/onestudio.jpg' },
    { id: 'gx', code: '02', name: 'GX', image: '/media/gx63.jpg' },
    { id: 's', code: '03', name: 'S-LINE', image: '/media/s500.jpg' },
    { id: 'n', code: '04', name: 'N', image: '/media/ncoupe.jpg' },
    { id: 'cabrio', code: '05', name: 'CABRIO', image: '/media/cabrio.jpg' },
  ] as Series[],
  credits: {
    photography: {
      label: 'Photography',
      body: 'Licensed under the Pexels License (free commercial use). Photo IDs: 20212565, 14776594, 37953348, 19900888, 34941541, 9545543, 38994655, 11291692, 28467944, 5438609, 19823286, 9783509, 919073, 5864163, 27766958, 4940923, 29661195, 39223638, 30802741, 35840430, 7540412.',
      url: 'https://www.pexels.com/license/',
    },
    model: {
      label: '3D model',
      body: '"Car Concept" by Khronos Group / Unity Fan, licensed CC BY 4.0 via the glTF Sample Assets.',
      url: 'https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept',
    },
    type: {
      label: 'Typefaces',
      body: 'Instrument Serif, Inter and IBM Plex Sans Arabic, licensed under the SIL Open Font License.',
      url: 'https://openfontlicense.org',
    },
  },
}

export const navLinks = [
  { to: '/', key: 'home' },
  { to: '/rent', key: 'rent' },
  { to: '/buy', key: 'buy' },
  { to: '/about', key: 'about' },
  { to: '/contact', key: 'contact' },
] as const
