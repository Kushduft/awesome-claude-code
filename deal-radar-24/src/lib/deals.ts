export type Deal = {
  id: string;
  title: string;
  description: string;
  category: string;
  discount: number;
  originalPrice: number;
  dealPrice: number;
  store: string;
  expiresAt: string;
  isActive: boolean;
  url: string;
};

export const CATEGORIES = [
  "Elektronik",
  "Mode & Kleidung",
  "Reise",
  "Lebensmittel",
  "Haushalt",
  "Sport & Freizeit",
  "Bücher & Medien",
  "Software",
  "Sonstiges",
] as const;

export const MOCK_DEALS: Deal[] = [
  {
    id: "1",
    title: "Samsung Galaxy S25 Ultra",
    description: "Neuestes Flagship-Smartphone mit 200MP Kamera",
    category: "Elektronik",
    discount: 22,
    originalPrice: 1299,
    dealPrice: 999,
    store: "Saturn",
    expiresAt: "2026-07-01",
    isActive: true,
    url: "#",
  },
  {
    id: "2",
    title: "Nike Air Max 270",
    description: "Komfort-Sneaker in allen Größen verfügbar",
    category: "Mode & Kleidung",
    discount: 40,
    originalPrice: 150,
    dealPrice: 89,
    store: "Zalando",
    expiresAt: "2026-06-30",
    isActive: true,
    url: "#",
  },
  {
    id: "3",
    title: "Flug Berlin → Barcelona",
    description: "Direktflug Hin & Zurück mit Ryanair",
    category: "Reise",
    discount: 35,
    originalPrice: 320,
    dealPrice: 208,
    store: "Ryanair",
    expiresAt: "2026-06-25",
    isActive: true,
    url: "#",
  },
  {
    id: "4",
    title: "Nespresso Vertuo Pop",
    description: "Kapselkaffeemaschine inkl. 50 Kapseln gratis",
    category: "Haushalt",
    discount: 30,
    originalPrice: 100,
    dealPrice: 69,
    store: "Amazon",
    expiresAt: "2026-07-05",
    isActive: true,
    url: "#",
  },
  {
    id: "5",
    title: "Adobe Creative Cloud",
    description: "Komplettpaket für 12 Monate – alle Apps",
    category: "Software",
    discount: 25,
    originalPrice: 600,
    dealPrice: 449,
    store: "Adobe",
    expiresAt: "2026-06-28",
    isActive: false,
    url: "#",
  },
  {
    id: "6",
    title: "Garmin Forerunner 265",
    description: "GPS-Laufuhr mit AMOLED-Display",
    category: "Sport & Freizeit",
    discount: 18,
    originalPrice: 450,
    dealPrice: 369,
    store: "Decathlon",
    expiresAt: "2026-07-10",
    isActive: true,
    url: "#",
  },
];

export function getStats() {
  const activeDeals = MOCK_DEALS.filter((d) => d.isActive).length;
  const totalSavings = MOCK_DEALS.reduce(
    (sum, d) => sum + (d.originalPrice - d.dealPrice),
    0
  );
  const avgDiscount = Math.round(
    MOCK_DEALS.reduce((sum, d) => sum + d.discount, 0) / MOCK_DEALS.length
  );
  return { activeDeals, totalSavings, avgDiscount, totalDeals: MOCK_DEALS.length };
}
