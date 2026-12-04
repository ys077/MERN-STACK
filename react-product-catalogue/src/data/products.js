function makeProductImage(bgStart, bgEnd, accent, badge, glyph) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" width="320" height="220">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgStart}"/>
        <stop offset="100%" stop-color="${bgEnd}"/>
      </linearGradient>
    </defs>
    <rect width="320" height="220" rx="16" fill="url(#g)"/>
    <circle cx="160" cy="96" r="52" fill="${accent}" fill-opacity="0.18"/>
    <circle cx="160" cy="96" r="38" fill="${accent}" fill-opacity="0.28"/>
    <text x="160" y="109" text-anchor="middle" font-family="system-ui, sans-serif" font-size="38" fill="#ffffff" font-weight="700">${glyph}</text>
    <rect x="20" y="170" width="280" height="28" rx="14" fill="#0f172a" fill-opacity="0.22"/>
    <text x="160" y="189" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" fill="#ffffff" font-weight="600" letter-spacing="1">${badge}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const PRODUCTS = [
  {
    id: 'prod-1',
    name: 'AeroSound Wireless Headphones',
    category: 'Audio',
    price: 4999,
    rating: 4.7,
    description: 'Over-ear wireless headphones with hybrid active noise cancellation, 40-hour battery life, and memory-foam ear cushions.',
    image: makeProductImage('#312e81', '#4f46e5', '#c7d2fe', 'AUDIO · ANC', 'HP')
  },
  {
    id: 'prod-2',
    name: 'KeyCraft 75% Mechanical Keyboard',
    category: 'Workspace',
    price: 6499,
    rating: 4.8,
    description: 'Compact 75% gasket-mounted mechanical keyboard with hot-swappable tactile switches and dual-mode USB-C/Bluetooth connectivity.',
    image: makeProductImage('#0f172a', '#334155', '#94a3b8', 'WORKSPACE · KEYBOARD', 'KB')
  },
  {
    id: 'prod-3',
    name: 'Lumina Desk Light Bar',
    category: 'Workspace',
    price: 2299,
    rating: 4.5,
    description: 'Asymmetric monitor light bar that illuminates your desk without screen glare, featuring stepless dimming and warm-to-cool presets.',
    image: makeProductImage('#78350f', '#d97706', '#fde68a', 'WORKSPACE · LIGHTING', 'LB')
  },
  {
    id: 'prod-4',
    name: 'VoltHub 100W GaN Charger',
    category: 'Electronics',
    price: 3199,
    rating: 4.6,
    description: 'Four-port GaN fast charger delivering up to 100W Power Delivery across two USB-C and two USB-A ports in a pocketable body.',
    image: makeProductImage('#064e3b', '#059669', '#a7f3d0', 'ELECTRONICS · POWER', 'GaN')
  },
  {
    id: 'prod-5',
    name: 'EchoPod Mini Studio Mic',
    category: 'Audio',
    price: 3899,
    rating: 4.4,
    description: 'Cardioid USB condenser microphone tuned for clear voice calls, podcasts, and screencasts with a built-in mute tap sensor.',
    image: makeProductImage('#4c1d95', '#7c3aed', '#ddd6fe', 'AUDIO · MICROPHONE', 'MIC')
  },
  {
    id: 'prod-6',
    name: 'GlidePro Ergonomic Mouse',
    category: 'Accessories',
    price: 2799,
    rating: 4.6,
    description: 'Sculpted wireless mouse with silent switches, 4000 DPI optical sensor, and multi-device pairing for up to three computers.',
    image: makeProductImage('#1e3a8a', '#2563eb', '#bfdbfe', 'ACCESSORIES · MOUSE', 'MS')
  },
  {
    id: 'prod-7',
    name: 'FlexStand Aluminum Laptop Riser',
    category: 'Workspace',
    price: 1899,
    rating: 4.3,
    description: 'Foldable anodized aluminum laptop stand with 6 height angles and ventilated open-frame cooling.',
    image: makeProductImage('#374151', '#6b7280', '#e5e7eb', 'WORKSPACE · STAND', 'ST')
  },
  {
    id: 'prod-8',
    name: 'SnapDock 7-in-1 USB-C Hub',
    category: 'Accessories',
    price: 2499,
    rating: 4.5,
    description: 'Compact aluminum USB-C hub with 4K 60Hz HDMI, SD/microSD card readers, 100W pass-through charging, and 3x USB 3.2 ports.',
    image: makeProductImage('#164e63', '#0891b2', '#a5f3fc', 'ACCESSORIES · HUB', 'USB')
  },
  {
    id: 'prod-9',
    name: 'PixelCam 2K AutoFocus Webcam',
    category: 'Electronics',
    price: 3499,
    rating: 4.2,
    description: '1440p QHD webcam with dual beamforming mics, low-light correction, and an integrated magnetic privacy shutter.',
    image: makeProductImage('#831843', '#db2777', '#fbcfe8', 'ELECTRONICS · CAMERA', 'CAM')
  },
  {
    id: 'prod-10',
    name: 'PulseBeat Portable Speaker',
    category: 'Audio',
    price: 2999,
    rating: 4.5,
    description: 'IP67 water-resistant Bluetooth 5.3 speaker with passive bass radiator and 16 hours of continuous playback.',
    image: makeProductImage('#7c2d12', '#ea580c', '#fed7aa', 'AUDIO · SPEAKER', 'SPK')
  },
  {
    id: 'prod-11',
    name: 'WoolFelt Extended Desk Mat',
    category: 'Accessories',
    price: 1199,
    rating: 4.7,
    description: '900x400mm merino-blend felt desk mat with anti-slip backing to anchor your keyboard, mouse, and notebook.',
    image: makeProductImage('#3f3f46', '#71717a', '#d4d4d8', 'ACCESSORIES · MAT', 'MAT')
  },
  {
    id: 'prod-12',
    name: 'NovaDrive 1TB Portable SSD',
    category: 'Electronics',
    price: 7499,
    rating: 4.9,
    description: 'Pocket-sized NVMe portable SSD with 1050 MB/s read speeds, shock-resistant aluminum shell, and USB-C cable included.',
    image: makeProductImage('#14532d', '#16a34a', '#bbf7d0', 'ELECTRONICS · STORAGE', 'SSD')
  }
];
