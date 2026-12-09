export type Fuel = 'petrol' | 'hybrid' | 'electric'
export type Body = 'suv' | 'sedan' | 'coupe' | 'convertible'
export type Transmission = 'auto' | 'manual'
export type FeatureId =
  | 'awd' | 'air' | 'adaptive' | 'burmester' | 'heads' | 'vent' | 'massage' | 'panorama'
  | 'tow' | 'carplay' | 'wireless' | 'keyless' | 'camera' | 'park' | 'matrix' | 'sunroof'
  | 'roof' | 'carbon' | 'ceramic' | 'track' | 'rearcam' | 'lane' | 'cruise'

export type Colour = { id: string; hex: string; name: { en: string; ar: string } }

export type Car = {
  slug: string
  name: string
  series: string
  body: Body
  seats: number
  doors: number
  transmission: Transmission
  fuel: Fuel
  drivetrain: 'AWD' | 'RWD' | 'FWD'
  power: number
  torque: number
  zeroTo100: number
  topSpeed: number
  engine: string
  consumption: string
  year: number
  boot: number
  weight: number
  colours: Colour[]
  images: { hero: string; gallery: string[] }
  features: FeatureId[]
  model3d?: boolean
  rent?: {
    perDay: number
    deposit: number
    minDays: number
    kmPerDay: number
    included: string[]
    unavailable: string[]
  }
  buy?: {
    price: number
    monthly: number
    status: 'available' | 'reserved' | 'incoming'
    owners: number
    mileage: number
    warranty: string
  }
}

const obsidian: Colour = { id: 'obsidian', hex: '#0d0d10', name: { en: 'Obsidian', ar: 'أوبسيديان' } }
const selenite: Colour = { id: 'selenite', hex: '#d8d4cb', name: { en: 'Selenite', ar: 'سيلينيت' } }
const aurum: Colour = { id: 'aurum', hex: '#b9964e', name: { en: 'Aurum Gold', ar: 'ذهبي أوروم' } }
const graphite: Colour = { id: 'graphite', hex: '#3a3d42', name: { en: 'Torched Graphite', ar: 'جرافيت' } }
const carmine: Colour = { id: 'carmine', hex: '#8c1220', name: { en: 'Carmine', ar: 'كارمين' } }
const arctic: Colour = { id: 'arctic', hex: '#e9ecef', name: { en: 'Arctic White', ar: 'أبيض قطبي' } }
const midnight: Colour = { id: 'midnight', hex: '#16233a', name: { en: 'Midnight Blue', ar: 'أزرق منتصف الليل' } }
const pearl: Colour = { id: 'pearl', hex: '#efeae0', name: { en: 'Pearl', ar: 'لؤلؤي' } }

export const cars: Car[] = [
  {
    slug: 'one',
    name: 'AURUM ONE',
    series: 'ONE',
    body: 'coupe',
    seats: 2,
    doors: 2,
    transmission: 'auto',
    fuel: 'hybrid',
    drivetrain: 'AWD',
    power: 1050,
    torque: 1240,
    zeroTo100: 2.6,
    topSpeed: 355,
    engine: '5.2L V10 + E-Motor',
    consumption: '11.4 L/100km',
    year: 2026,
    boot: 180,
    weight: 1540,
    colours: [carmine, pearl, graphite, aurum],
    images: {
      hero: '/media/onestudio.jpg',
      gallery: ['/media/onestudio.jpg', '/media/studiopair.jpg', '/media/int2.jpg', '/media/mclaren.jpg'],
    },
    features: ['awd', 'carbon', 'ceramic', 'track', 'adaptive', 'heads', 'rearcam', 'cruise'],
    model3d: true,
    buy: { price: 12400000, monthly: 172000, status: 'available', owners: 0, mileage: 120, warranty: '5 years / 100,000 km' },
  },
  {
    slug: 'gx-63',
    name: 'AURUM GX 63',
    series: 'GX',
    body: 'suv',
    seats: 5,
    doors: 5,
    transmission: 'auto',
    fuel: 'petrol',
    drivetrain: 'AWD',
    power: 585,
    torque: 850,
    zeroTo100: 4.5,
    topSpeed: 220,
    engine: '4.0L V8 Biturbo',
    consumption: '13.1 L/100km',
    year: 2025,
    boot: 640,
    weight: 2560,
    colours: [obsidian, selenite, aurum],
    images: {
      hero: '/media/gx63.jpg',
      gallery: ['/media/gx63.jpg', '/media/int1.jpg', '/media/taillights.jpg', '/media/lighttrails.jpg'],
    },
    features: ['awd', 'air', 'burmester', 'vent', 'massage', 'panorama', 'tow', 'camera'],
    rent: {
      perDay: 14500,
      deposit: 25000,
      minDays: 2,
      kmPerDay: 250,
      included: ['insurance', 'delivery', 'cleaning', 'support'],
      unavailable: ['2026-12-24', '2026-12-25', '2026-12-31', '2027-01-01'],
    },
    buy: { price: 9850000, monthly: 137000, status: 'available', owners: 0, mileage: 12400, warranty: '3 years / 150,000 km' },
  },
  {
    slug: 's-line-500',
    name: 'AURUM S-LINE 500',
    series: 'S-LINE',
    body: 'sedan',
    seats: 5,
    doors: 4,
    transmission: 'auto',
    fuel: 'petrol',
    drivetrain: 'RWD',
    power: 435,
    torque: 520,
    zeroTo100: 4.9,
    topSpeed: 250,
    engine: '3.0L I6 Turbo',
    consumption: '8.6 L/100km',
    year: 2025,
    boot: 540,
    weight: 1980,
    colours: [obsidian, arctic, midnight],
    images: {
      hero: '/media/sline.jpg',
      gallery: ['/media/sline.jpg', '/media/int3.jpg', '/media/convnight.jpg', '/media/lighttrails.jpg'],
    },
    features: ['air', 'burmester', 'vent', 'panorama', 'carplay', 'wireless', 'keyless', 'lane'],
    rent: {
      perDay: 6800,
      deposit: 12000,
      minDays: 1,
      kmPerDay: 300,
      included: ['insurance', 'delivery', 'cleaning', 'support'],
      unavailable: ['2026-12-20', '2026-12-21', '2026-12-22'],
    },
    buy: { price: 4600000, monthly: 64000, status: 'available', owners: 0, mileage: 8200, warranty: '3 years / 100,000 km' },
  },
  {
    slug: 'n-coupe',
    name: 'AURUM N COUPÉ',
    series: 'N',
    body: 'coupe',
    seats: 4,
    doors: 2,
    transmission: 'auto',
    fuel: 'petrol',
    drivetrain: 'RWD',
    power: 280,
    torque: 392,
    zeroTo100: 5.3,
    topSpeed: 250,
    engine: '2.0L I4 Turbo',
    consumption: '9.2 L/100km',
    year: 2024,
    boot: 340,
    weight: 1520,
    colours: [midnight, arctic, graphite],
    images: {
      hero: '/media/ncoupe.jpg',
      gallery: ['/media/ncoupe.jpg', '/media/ncoupe-night.jpg', '/media/int1.jpg', '/media/taillights.jpg'],
    },
    features: ['adaptive', 'heads', 'carplay', 'wireless', 'rearcam', 'cruise', 'track'],
    rent: {
      perDay: 9900,
      deposit: 15000,
      minDays: 2,
      kmPerDay: 250,
      included: ['insurance', 'delivery', 'cleaning', 'support'],
      unavailable: ['2026-12-18', '2026-12-19'],
    },
    buy: { price: 3950000, monthly: 55000, status: 'available', owners: 1, mileage: 24800, warranty: '2 years / 80,000 km' },
  },
  {
    slug: 'cabrio-450',
    name: 'AURUM CABRIO 450',
    series: 'CABRIO',
    body: 'convertible',
    seats: 4,
    doors: 2,
    transmission: 'auto',
    fuel: 'petrol',
    drivetrain: 'RWD',
    power: 390,
    torque: 500,
    zeroTo100: 5.1,
    topSpeed: 250,
    engine: '3.0L I6 Turbo',
    consumption: '9.8 L/100km',
    year: 2025,
    boot: 285,
    weight: 1890,
    colours: [arctic, carmine, obsidian],
    images: {
      hero: '/media/cabrio.jpg',
      gallery: ['/media/cabrio.jpg', '/media/convnight.jpg', '/media/int3.jpg', '/media/int2.jpg'],
    },
    features: ['roof', 'air', 'burmester', 'vent', 'heads', 'carplay', 'park', 'lane'],
    rent: {
      perDay: 11500,
      deposit: 18000,
      minDays: 2,
      kmPerDay: 250,
      included: ['insurance', 'delivery', 'cleaning', 'support'],
      unavailable: ['2026-12-28', '2026-12-29', '2026-12-30'],
    },
    buy: { price: 7800000, monthly: 108000, status: 'reserved', owners: 0, mileage: 4100, warranty: '3 years / 100,000 km' },
  },
  {
    slug: 'vx-90',
    name: 'AURUM VX 90',
    series: 'GX',
    body: 'suv',
    seats: 7,
    doors: 5,
    transmission: 'auto',
    fuel: 'hybrid',
    drivetrain: 'AWD',
    power: 455,
    torque: 709,
    zeroTo100: 5.4,
    topSpeed: 180,
    engine: '2.0L I4 + E-Motor',
    consumption: '2.4 L/100km',
    year: 2025,
    boot: 560,
    weight: 2350,
    colours: [arctic, midnight, selenite],
    images: {
      hero: '/media/vx90.jpg',
      gallery: ['/media/vx90.jpg', '/media/vx90-red.jpg', '/media/int2.jpg', '/media/lighttrails.jpg'],
    },
    features: ['awd', 'air', 'panorama', 'vent', 'carplay', 'wireless', 'camera', 'lane'],
    rent: {
      perDay: 8200,
      deposit: 14000,
      minDays: 1,
      kmPerDay: 300,
      included: ['insurance', 'delivery', 'cleaning', 'support'],
      unavailable: ['2026-12-26', '2026-12-27'],
    },
    buy: { price: 6200000, monthly: 86000, status: 'available', owners: 0, mileage: 15600, warranty: '3 years / 120,000 km' },
  },
  {
    slug: 'gt-one',
    name: 'AURUM GT ONE',
    series: 'ONE',
    body: 'coupe',
    seats: 2,
    doors: 2,
    transmission: 'auto',
    fuel: 'petrol',
    drivetrain: 'RWD',
    power: 620,
    torque: 760,
    zeroTo100: 3.4,
    topSpeed: 318,
    engine: '4.0L V8 Biturbo',
    consumption: '12.6 L/100km',
    year: 2025,
    boot: 210,
    weight: 1620,
    colours: [aurum, graphite, obsidian],
    images: {
      hero: '/media/gtorange.jpg',
      gallery: ['/media/gtorange.jpg', '/media/mclaren.jpg', '/media/int2.jpg', '/media/taillights.jpg'],
    },
    features: ['carbon', 'ceramic', 'track', 'adaptive', 'heads', 'rearcam', 'cruise'],
    rent: {
      perDay: 18900,
      deposit: 30000,
      minDays: 2,
      kmPerDay: 200,
      included: ['insurance', 'delivery', 'cleaning', 'support'],
      unavailable: ['2026-12-15', '2026-12-16', '2026-12-31'],
    },
  },
  {
    slug: 'zr-370',
    name: 'AURUM ZR 370',
    series: 'N',
    body: 'coupe',
    seats: 2,
    doors: 2,
    transmission: 'manual',
    fuel: 'petrol',
    drivetrain: 'RWD',
    power: 340,
    torque: 363,
    zeroTo100: 5.0,
    topSpeed: 250,
    engine: '3.7L V6',
    consumption: '10.8 L/100km',
    year: 2023,
    boot: 235,
    weight: 1495,
    colours: [obsidian, arctic, midnight],
    images: {
      hero: '/media/zr370.jpg',
      gallery: ['/media/zr370.jpg', '/media/zr370-rear.jpg', '/media/int1.jpg', '/media/taillights.jpg'],
    },
    features: ['track', 'adaptive', 'heads', 'rearcam', 'cruise'],
    buy: { price: 2750000, monthly: 38000, status: 'available', owners: 2, mileage: 41200, warranty: '1 year / 50,000 km' },
  },
]

export const rentalFleet = cars.filter((c) => c.rent)
export const showroom = cars.filter((c) => c.buy)

export const findRental = (slug: string) => rentalFleet.find((c) => c.slug === slug)
export const findShowroomCar = (slug: string) => showroom.find((c) => c.slug === slug)
