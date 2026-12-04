function makeProductVisual(bgA, bgB, label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 180" width="280" height="180">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgA}"/>
        <stop offset="100%" stop-color="${bgB}"/>
      </linearGradient>
    </defs>
    <rect width="280" height="180" rx="14" fill="url(#bg)"/>
    <circle cx="140" cy="82" r="40" fill="#ffffff" fill-opacity="0.16"/>
    <text x="140" y="92" text-anchor="middle" font-family="system-ui, sans-serif" font-size="24" font-weight="700" fill="#ffffff">${label}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const STORE_PRODUCTS = [
  {
    id: 'item-1',
    name: 'Studio Wireless Headphones',
    category: 'Audio',
    price: 3999,
    description: 'Crisp studio sound with 35-hour battery and soft over-ear cushions.',
    image: makeProductVisual('#312e81', '#4f46e5', 'AUDIO')
  },
  {
    id: 'item-2',
    name: 'Mechanical Keycap Set',
    category: 'Accessories',
    price: 1499,
    description: 'Double-shot PBT keycaps compatible with standard 65% and TKL layouts.',
    image: makeProductVisual('#1e293b', '#475569', 'KEYS')
  },
  {
    id: 'item-3',
    name: 'USB-C 65W Travel Adapter',
    category: 'Power',
    price: 2199,
    description: 'Compact GaN charger for laptops, tablets, and phones with foldable pins.',
    image: makeProductVisual('#065f46', '#10b981', '65W')
  },
  {
    id: 'item-4',
    name: 'Minimalist Aluminum Stand',
    category: 'Workspace',
    price: 1799,
    description: 'Sturdy angled stand with silicone pads for laptops up to 16 inches.',
    image: makeProductVisual('#334155', '#64748b', 'STAND')
  },
  {
    id: 'item-5',
    name: 'Precision Wireless Mouse',
    category: 'Accessories',
    price: 2499,
    description: 'Ergonomic wireless mouse with silent clicks and USB-C quick recharge.',
    image: makeProductVisual('#1e40af', '#3b82f6', 'MOUSE')
  },
  {
    id: 'item-6',
    name: 'Braided Desk Cable Kit',
    category: 'Accessories',
    price: 799,
    description: 'Set of 2m braided USB-C to USB-C 100W cables with magnetic clips.',
    image: makeProductVisual('#7c2d12', '#ea580c', 'CABLE')
  },
  {
    id: 'item-7',
    name: 'LED Monitor Light Bar',
    category: 'Workspace',
    price: 2599,
    description: 'Glare-free desk lighting with touch brightness and color temperature control.',
    image: makeProductVisual('#78350f', '#f59e0b', 'LIGHT')
  },
  {
    id: 'item-8',
    name: '500GB NVMe Pocket SSD',
    category: 'Storage',
    price: 4699,
    description: 'High-speed portable solid state drive with rugged aluminum enclosure.',
    image: makeProductVisual('#14532d', '#22c55e', 'SSD')
  }
];
