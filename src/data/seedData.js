export const STORAGE_KEYS = {
  SCHEMA_VERSION: 'pc_schema_version',
  CATEGORIES: 'pc_categories',
  BRANDS: 'pc_brands',
  PRODUCTS: 'pc_products',
  MODELS: 'pc_models',
  VARIANTS: 'pc_variants',
  PRICING: 'pc_pricing',
  DEPRECIATION: 'pc_depreciation_rules',
  VALUATIONS: 'pc_valuations',
  ENQUIRIES: 'pc_enquiries',
  SETTINGS: 'pc_settings',
  ADMIN_AUTH: 'pc_admin_credentials',
  ADMIN_SESSION: 'pc_admin_session',
}

export const CURRENT_SCHEMA_VERSION = '1.0.0'

export const DEFAULT_ADMIN_CREDENTIALS = {
  email: 'admin@productcalculater.com',
  // Clearly documented demo credential for frontend-only demonstration (not production security)
  passwordHash: 'Admin@123',
  name: 'Site Administrator',
  updatedAt: new Date().toISOString(),
}

export const DEFAULT_SETTINGS = {
  brandName: 'Product Calculater',
  tagline: 'Smart Fair Market Value Estimator',
  currencyCode: 'INR',
  currencySymbol: '₹',
  contactEmail: 'support@productcalculater.com',
  contactPhone: '+91 98765 43210',
  address: '402 Horizon Business Park, Bandra East, Mumbai 400051, India',
  workingHours: 'Mon – Sat, 9:30 AM – 6:30 PM IST',
  demoDisclaimer:
    'Estimated demo valuation generated using configurable frontend formulas. These values are for demonstration purposes only and are not verified live market prices.',
  footerNote:
    '© 2026 Product Calculater. All valuation figures shown on this platform are simulated demo estimates.',
}

export const INITIAL_CATEGORIES = [
  {
    id: 'cat-car',
    name: 'Car',
    slug: 'car',
    icon: 'Car',
    description: 'Sedans, hatchbacks, SUVs, and EVs with mileage and ownership adjustments.',
    active: true,
    sortOrder: 1,
  },
  {
    id: 'cat-fridge',
    name: 'Fridge',
    slug: 'fridge',
    icon: 'Refrigerator',
    description: 'Single door, double door, side-by-side, and convertible refrigerators.',
    active: true,
    sortOrder: 2,
  },
  {
    id: 'cat-washing-machine',
    name: 'Washing Machine',
    slug: 'washing-machine',
    icon: 'WashingMachine',
    description: 'Front load, top load, automatic, and semi-automatic washers.',
    active: true,
    sortOrder: 3,
  },
  {
    id: 'cat-tv',
    name: 'TV',
    slug: 'tv',
    icon: 'Tv',
    description: 'LED, QLED, OLED, and Smart televisions across all screen sizes.',
    active: true,
    sortOrder: 4,
  },
  {
    id: 'cat-mobile',
    name: 'Mobile',
    slug: 'mobile',
    icon: 'Smartphone',
    description: 'Smartphones adjusted by RAM, storage, battery health, and screen condition.',
    active: true,
    sortOrder: 5,
  },
]

export const INITIAL_BRANDS = [
  // Car Brands
  { id: 'br-maruti', categoryId: 'cat-car', name: 'Maruti Suzuki', logo: '', active: true },
  { id: 'br-hyundai', categoryId: 'cat-car', name: 'Hyundai', logo: '', active: true },
  { id: 'br-tata', categoryId: 'cat-car', name: 'Tata Motors', logo: '', active: true },
  { id: 'br-honda', categoryId: 'cat-car', name: 'Honda', logo: '', active: true },
  { id: 'br-mahindra', categoryId: 'cat-car', name: 'Mahindra', logo: '', active: true },

  // Fridge Brands
  { id: 'br-lg-fridge', categoryId: 'cat-fridge', name: 'LG', logo: '', active: true },
  { id: 'br-samsung-fridge', categoryId: 'cat-fridge', name: 'Samsung', logo: '', active: true },
  { id: 'br-whirlpool-fridge', categoryId: 'cat-fridge', name: 'Whirlpool', logo: '', active: true },
  { id: 'br-godrej-fridge', categoryId: 'cat-fridge', name: 'Godrej', logo: '', active: true },

  // Washing Machine Brands
  { id: 'br-lg-wm', categoryId: 'cat-washing-machine', name: 'LG', logo: '', active: true },
  { id: 'br-samsung-wm', categoryId: 'cat-washing-machine', name: 'Samsung', logo: '', active: true },
  { id: 'br-bosch-wm', categoryId: 'cat-washing-machine', name: 'Bosch', logo: '', active: true },
  { id: 'br-ifb-wm', categoryId: 'cat-washing-machine', name: 'IFB', logo: '', active: true },

  // TV Brands
  { id: 'br-sony-tv', categoryId: 'cat-tv', name: 'Sony', logo: '', active: true },
  { id: 'br-samsung-tv', categoryId: 'cat-tv', name: 'Samsung', logo: '', active: true },
  { id: 'br-lg-tv', categoryId: 'cat-tv', name: 'LG', logo: '', active: true },
  { id: 'br-mi-tv', categoryId: 'cat-tv', name: 'Xiaomi', logo: '', active: true },

  // Mobile Brands
  { id: 'br-apple-mob', categoryId: 'cat-mobile', name: 'Apple', logo: '', active: true },
  { id: 'br-samsung-mob', categoryId: 'cat-mobile', name: 'Samsung', logo: '', active: true },
  { id: 'br-oneplus-mob', categoryId: 'cat-mobile', name: 'OnePlus', logo: '', active: true },
  { id: 'br-google-mob', categoryId: 'cat-mobile', name: 'Google', logo: '', active: true },
]

export const INITIAL_PRODUCTS = [
  { id: 'prod-car-hatch', categoryId: 'cat-car', brandId: 'br-maruti', name: 'Hatchback', description: 'Compact city hatchbacks', image: '' },
  { id: 'prod-car-suv', categoryId: 'cat-car', brandId: 'br-hyundai', name: 'Compact SUV', description: 'Mid-size and compact SUVs', image: '' },
  { id: 'prod-car-sedan', categoryId: 'cat-car', brandId: 'br-honda', name: 'Sedan', description: 'Executive and family sedans', image: '' },
  { id: 'prod-car-ev', categoryId: 'cat-car', brandId: 'br-tata', name: 'Electric SUV', description: 'Battery electric utility vehicles', image: '' },
  { id: 'prod-fr-double', categoryId: 'cat-fridge', brandId: 'br-lg-fridge', name: 'Double Door Frost Free', description: 'Everyday family frost-free refrigerator', image: '' },
  { id: 'prod-fr-side', categoryId: 'cat-fridge', brandId: 'br-samsung-fridge', name: 'Side-by-Side', description: 'High-capacity multi-door refrigerator', image: '' },
  { id: 'prod-wm-front', categoryId: 'cat-washing-machine', brandId: 'br-bosch-wm', name: 'Front Load Automatic', description: 'High-efficiency front loading washer', image: '' },
  { id: 'prod-wm-top', categoryId: 'cat-washing-machine', brandId: 'br-lg-wm', name: 'Top Load Automatic', description: 'Convenient top loading washing machine', image: '' },
  { id: 'prod-tv-oled', categoryId: 'cat-tv', brandId: 'br-lg-tv', name: 'OLED Smart TV', description: 'Premium self-lit display television', image: '' },
  { id: 'prod-tv-qled', categoryId: 'cat-tv', brandId: 'br-samsung-tv', name: 'QLED 4K TV', description: 'Quantum dot ultra HD television', image: '' },
  { id: 'prod-mob-flag', categoryId: 'cat-mobile', brandId: 'br-apple-mob', name: 'Flagship Smartphone', description: 'Premium flagship mobile devices', image: '' },
  { id: 'prod-mob-mid', categoryId: 'cat-mobile', brandId: 'br-oneplus-mob', name: 'Performance Smartphone', description: 'High-refresh performance phones', image: '' },
]

export const INITIAL_MODELS = [
  // Cars
  { id: 'mod-swift', categoryId: 'cat-car', brandId: 'br-maruti', productId: 'prod-car-hatch', name: 'Swift' },
  { id: 'mod-baleno', categoryId: 'cat-car', brandId: 'br-maruti', productId: 'prod-car-hatch', name: 'Baleno' },
  { id: 'mod-brezza', categoryId: 'cat-car', brandId: 'br-maruti', productId: 'prod-car-suv', name: 'Brezza' },
  { id: 'mod-creta', categoryId: 'cat-car', brandId: 'br-hyundai', productId: 'prod-car-suv', name: 'Creta' },
  { id: 'mod-i20', categoryId: 'cat-car', brandId: 'br-hyundai', productId: 'prod-car-hatch', name: 'i20' },
  { id: 'mod-nexon', categoryId: 'cat-car', brandId: 'br-tata', productId: 'prod-car-ev', name: 'Nexon' },
  { id: 'mod-harrier', categoryId: 'cat-car', brandId: 'br-tata', productId: 'prod-car-suv', name: 'Harrier' },
  { id: 'mod-city', categoryId: 'cat-car', brandId: 'br-honda', productId: 'prod-car-sedan', name: 'City' },
  { id: 'mod-xuv700', categoryId: 'cat-car', brandId: 'br-mahindra', productId: 'prod-car-suv', name: 'XUV700' },

  // Fridge
  { id: 'mod-lg-glt', categoryId: 'cat-fridge', brandId: 'br-lg-fridge', productId: 'prod-fr-double', name: 'GL-T292 Smart Inverter' },
  { id: 'mod-lg-gls', categoryId: 'cat-fridge', brandId: 'br-lg-fridge', productId: 'prod-fr-side', name: 'GL-B257 Side-by-Side' },
  { id: 'mod-sam-rt', categoryId: 'cat-fridge', brandId: 'br-samsung-fridge', productId: 'prod-fr-double', name: 'RT28 Convertible Twin' },
  { id: 'mod-sam-rs', categoryId: 'cat-fridge', brandId: 'br-samsung-fridge', productId: 'prod-fr-side', name: 'RS76 SpaceMax' },
  { id: 'mod-wp-int', categoryId: 'cat-fridge', brandId: 'br-whirlpool-fridge', productId: 'prod-fr-double', name: 'Intellifresh 265L' },
  { id: 'mod-gd-eont', categoryId: 'cat-fridge', brandId: 'br-godrej-fridge', productId: 'prod-fr-double', name: 'Eon Vibe 290L' },

  // Washing Machine
  { id: 'mod-lg-fh', categoryId: 'cat-washing-machine', brandId: 'br-lg-wm', productId: 'prod-wm-front', name: 'FHM1207ZDL AI Direct' },
  { id: 'mod-lg-t7', categoryId: 'cat-washing-machine', brandId: 'br-lg-wm', productId: 'prod-wm-top', name: 'T70SKSF1Z TurboDrum' },
  { id: 'mod-sam-ww', categoryId: 'cat-washing-machine', brandId: 'br-samsung-wm', productId: 'prod-wm-front', name: 'WW70 EcoBubble' },
  { id: 'mod-bosch-waj', categoryId: 'cat-washing-machine', brandId: 'br-bosch-wm', productId: 'prod-wm-front', name: 'WAJ2426GIN Series 4' },
  { id: 'mod-ifb-sen', categoryId: 'cat-washing-machine', brandId: 'br-ifb-wm', productId: 'prod-wm-front', name: 'Senator WSS Steam' },

  // TV
  { id: 'mod-sony-x82l', categoryId: 'cat-tv', brandId: 'br-sony-tv', productId: 'prod-tv-qled', name: 'Bravia X82L' },
  { id: 'mod-sony-a80l', categoryId: 'cat-tv', brandId: 'br-sony-tv', productId: 'prod-tv-oled', name: 'Bravia A80L' },
  { id: 'mod-sam-q70', categoryId: 'cat-tv', brandId: 'br-samsung-tv', productId: 'prod-tv-qled', name: 'Q70C QLED' },
  { id: 'mod-lg-c3', categoryId: 'cat-tv', brandId: 'br-lg-tv', productId: 'prod-tv-oled', name: 'OLED evo C3' },
  { id: 'mod-mi-xpro', categoryId: 'cat-tv', brandId: 'br-mi-tv', productId: 'prod-tv-qled', name: 'Xiaomi X Pro' },

  // Mobile
  { id: 'mod-ip15', categoryId: 'cat-mobile', brandId: 'br-apple-mob', productId: 'prod-mob-flag', name: 'iPhone 15' },
  { id: 'mod-ip15p', categoryId: 'cat-mobile', brandId: 'br-apple-mob', productId: 'prod-mob-flag', name: 'iPhone 15 Pro' },
  { id: 'mod-ip14', categoryId: 'cat-mobile', brandId: 'br-apple-mob', productId: 'prod-mob-flag', name: 'iPhone 14' },
  { id: 'mod-s24u', categoryId: 'cat-mobile', brandId: 'br-samsung-mob', productId: 'prod-mob-flag', name: 'Galaxy S24 Ultra' },
  { id: 'mod-s23', categoryId: 'cat-mobile', brandId: 'br-samsung-mob', productId: 'prod-mob-mid', name: 'Galaxy S23' },
  { id: 'mod-op12', categoryId: 'cat-mobile', brandId: 'br-oneplus-mob', productId: 'prod-mob-mid', name: 'OnePlus 12' },
  { id: 'mod-op11r', categoryId: 'cat-mobile', brandId: 'br-oneplus-mob', productId: 'prod-mob-mid', name: 'OnePlus 11R' },
  { id: 'mod-px8', categoryId: 'cat-mobile', brandId: 'br-google-mob', productId: 'prod-mob-flag', name: 'Pixel 8' },
]

export const INITIAL_VARIANTS = [
  { id: 'var-swift-lxi', categoryId: 'cat-car', brandId: 'br-maruti', modelId: 'mod-swift', name: 'LXI', priceAdjustPercent: -10, fuelType: 'Petrol', transmission: 'Manual' },
  { id: 'var-swift-vxi', categoryId: 'cat-car', brandId: 'br-maruti', modelId: 'mod-swift', name: 'VXI', priceAdjustPercent: 0, fuelType: 'Petrol', transmission: 'Manual' },
  { id: 'var-swift-zxi', categoryId: 'cat-car', brandId: 'br-maruti', modelId: 'mod-swift', name: 'ZXI+ AGS', priceAdjustPercent: 16, fuelType: 'Petrol', transmission: 'Automatic' },
  { id: 'var-baleno-delta', categoryId: 'cat-car', brandId: 'br-maruti', modelId: 'mod-baleno', name: 'Delta', priceAdjustPercent: -4, fuelType: 'Petrol', transmission: 'Manual' },
  { id: 'var-baleno-alpha', categoryId: 'cat-car', brandId: 'br-maruti', modelId: 'mod-baleno', name: 'Alpha', priceAdjustPercent: 14, fuelType: 'Petrol', transmission: 'Automatic' },
  { id: 'var-brezza-zxi', categoryId: 'cat-car', brandId: 'br-maruti', modelId: 'mod-brezza', name: 'ZXI AT', priceAdjustPercent: 12, fuelType: 'Petrol', transmission: 'Automatic' },
  { id: 'var-creta-sx', categoryId: 'cat-car', brandId: 'br-hyundai', modelId: 'mod-creta', name: 'SX', priceAdjustPercent: 0, fuelType: 'Petrol', transmission: 'Manual' },
  { id: 'var-creta-sxo', categoryId: 'cat-car', brandId: 'br-hyundai', modelId: 'mod-creta', name: 'SX(O) Diesel AT', priceAdjustPercent: 18, fuelType: 'Diesel', transmission: 'Automatic' },
  { id: 'var-i20-sportz', categoryId: 'cat-car', brandId: 'br-hyundai', modelId: 'mod-i20', name: 'Sportz', priceAdjustPercent: 0, fuelType: 'Petrol', transmission: 'Manual' },
  { id: 'var-i20-asta', categoryId: 'cat-car', brandId: 'br-hyundai', modelId: 'mod-i20', name: 'Asta (O) DCT', priceAdjustPercent: 15, fuelType: 'Petrol', transmission: 'Automatic' },
  { id: 'var-nexon-creative', categoryId: 'cat-car', brandId: 'br-tata', modelId: 'mod-nexon', name: 'Creative+', priceAdjustPercent: 0, fuelType: 'Petrol', transmission: 'Manual' },
  { id: 'var-nexon-ev', categoryId: 'cat-car', brandId: 'br-tata', modelId: 'mod-nexon', name: 'Empowered EV LR', priceAdjustPercent: 25, fuelType: 'Electric', transmission: 'Automatic' },
  { id: 'var-harrier-fearless', categoryId: 'cat-car', brandId: 'br-tata', modelId: 'mod-harrier', name: 'Fearless+ AT', priceAdjustPercent: 15, fuelType: 'Diesel', transmission: 'Automatic' },
  { id: 'var-city-vx', categoryId: 'cat-car', brandId: 'br-honda', modelId: 'mod-city', name: 'VX CVT', priceAdjustPercent: 8, fuelType: 'Petrol', transmission: 'Automatic' },
  { id: 'var-city-zx', categoryId: 'cat-car', brandId: 'br-honda', modelId: 'mod-city', name: 'ZX Hybrid', priceAdjustPercent: 22, fuelType: 'Hybrid', transmission: 'Automatic' },
  { id: 'var-xuv-ax7', categoryId: 'cat-car', brandId: 'br-mahindra', modelId: 'mod-xuv700', name: 'AX7 Luxury Diesel', priceAdjustPercent: 14, fuelType: 'Diesel', transmission: 'Automatic' },
]

export const INITIAL_PRICING = [
  // Cars (INR demo base ex-showroom prices)
  { id: 'prc-swift', categoryId: 'cat-car', brandId: 'br-maruti', modelId: 'mod-swift', basePrice: 820000, minFloor: 150000, maxCap: 920000, individualMultiplier: 1.0, dealerMultiplier: 0.88 },
  { id: 'prc-baleno', categoryId: 'cat-car', brandId: 'br-maruti', modelId: 'mod-baleno', basePrice: 890000, minFloor: 180000, maxCap: 1020000, individualMultiplier: 1.0, dealerMultiplier: 0.89 },
  { id: 'prc-brezza', categoryId: 'cat-car', brandId: 'br-maruti', modelId: 'mod-brezza', basePrice: 1220000, minFloor: 280000, maxCap: 1380000, individualMultiplier: 1.0, dealerMultiplier: 0.89 },
  { id: 'prc-creta', categoryId: 'cat-car', brandId: 'br-hyundai', modelId: 'mod-creta', basePrice: 1580000, minFloor: 380000, maxCap: 1920000, individualMultiplier: 1.0, dealerMultiplier: 0.9 },
  { id: 'prc-i20', categoryId: 'cat-car', brandId: 'br-hyundai', modelId: 'mod-i20', basePrice: 940000, minFloor: 200000, maxCap: 1120000, individualMultiplier: 1.0, dealerMultiplier: 0.88 },
  { id: 'prc-nexon', categoryId: 'cat-car', brandId: 'br-tata', modelId: 'mod-nexon', basePrice: 1190000, minFloor: 280000, maxCap: 1650000, individualMultiplier: 1.0, dealerMultiplier: 0.88 },
  { id: 'prc-harrier', categoryId: 'cat-car', brandId: 'br-tata', modelId: 'mod-harrier', basePrice: 2150000, minFloor: 520000, maxCap: 2550000, individualMultiplier: 1.0, dealerMultiplier: 0.89 },
  { id: 'prc-city', categoryId: 'cat-car', brandId: 'br-honda', modelId: 'mod-city', basePrice: 1520000, minFloor: 340000, maxCap: 1980000, individualMultiplier: 1.0, dealerMultiplier: 0.89 },
  { id: 'prc-xuv700', categoryId: 'cat-car', brandId: 'br-mahindra', modelId: 'mod-xuv700', basePrice: 2290000, minFloor: 650000, maxCap: 2720000, individualMultiplier: 1.0, dealerMultiplier: 0.9 },

  // Fridge
  { id: 'prc-lg-glt', categoryId: 'cat-fridge', brandId: 'br-lg-fridge', modelId: 'mod-lg-glt', basePrice: 34500, minFloor: 4500, maxCap: 46000, individualMultiplier: 1.0, dealerMultiplier: 0.84 },
  { id: 'prc-lg-gls', categoryId: 'cat-fridge', brandId: 'br-lg-fridge', modelId: 'mod-lg-gls', basePrice: 82000, minFloor: 14000, maxCap: 110000, individualMultiplier: 1.0, dealerMultiplier: 0.85 },
  { id: 'prc-sam-rt', categoryId: 'cat-fridge', brandId: 'br-samsung-fridge', modelId: 'mod-sam-rt', basePrice: 31500, minFloor: 4200, maxCap: 44000, individualMultiplier: 1.0, dealerMultiplier: 0.84 },
  { id: 'prc-sam-rs', categoryId: 'cat-fridge', brandId: 'br-samsung-fridge', modelId: 'mod-sam-rs', basePrice: 92000, minFloor: 16000, maxCap: 120000, individualMultiplier: 1.0, dealerMultiplier: 0.85 },
  { id: 'prc-wp-int', categoryId: 'cat-fridge', brandId: 'br-whirlpool-fridge', modelId: 'mod-wp-int', basePrice: 28500, minFloor: 3800, maxCap: 38000, individualMultiplier: 1.0, dealerMultiplier: 0.82 },
  { id: 'prc-gd-eont', categoryId: 'cat-fridge', brandId: 'br-godrej-fridge', modelId: 'mod-gd-eont', basePrice: 27000, minFloor: 3500, maxCap: 36000, individualMultiplier: 1.0, dealerMultiplier: 0.82 },

  // Washing Machine
  { id: 'prc-lg-fh', categoryId: 'cat-washing-machine', brandId: 'br-lg-wm', modelId: 'mod-lg-fh', basePrice: 36000, minFloor: 4500, maxCap: 46000, individualMultiplier: 1.0, dealerMultiplier: 0.84 },
  { id: 'prc-lg-t7', categoryId: 'cat-washing-machine', brandId: 'br-lg-wm', modelId: 'mod-lg-t7', basePrice: 21500, minFloor: 3200, maxCap: 29000, individualMultiplier: 1.0, dealerMultiplier: 0.82 },
  { id: 'prc-sam-ww', categoryId: 'cat-washing-machine', brandId: 'br-samsung-wm', modelId: 'mod-sam-ww', basePrice: 34500, minFloor: 4200, maxCap: 45000, individualMultiplier: 1.0, dealerMultiplier: 0.84 },
  { id: 'prc-bosch-waj', categoryId: 'cat-washing-machine', brandId: 'br-bosch-wm', modelId: 'mod-bosch-waj', basePrice: 39500, minFloor: 5500, maxCap: 50000, individualMultiplier: 1.0, dealerMultiplier: 0.85 },
  { id: 'prc-ifb-sen', categoryId: 'cat-washing-machine', brandId: 'br-ifb-wm', modelId: 'mod-ifb-sen', basePrice: 41000, minFloor: 5800, maxCap: 52000, individualMultiplier: 1.0, dealerMultiplier: 0.84 },

  // TV
  { id: 'prc-sony-x82l', categoryId: 'cat-tv', brandId: 'br-sony-tv', modelId: 'mod-sony-x82l', basePrice: 74000, minFloor: 11000, maxCap: 120000, individualMultiplier: 1.0, dealerMultiplier: 0.84 },
  { id: 'prc-sony-a80l', categoryId: 'cat-tv', brandId: 'br-sony-tv', modelId: 'mod-sony-a80l', basePrice: 165000, minFloor: 28000, maxCap: 240000, individualMultiplier: 1.0, dealerMultiplier: 0.86 },
  { id: 'prc-sam-q70', categoryId: 'cat-tv', brandId: 'br-samsung-tv', modelId: 'mod-sam-q70', basePrice: 82000, minFloor: 12000, maxCap: 135000, individualMultiplier: 1.0, dealerMultiplier: 0.84 },
  { id: 'prc-lg-c3', categoryId: 'cat-tv', brandId: 'br-lg-tv', modelId: 'mod-lg-c3', basePrice: 142000, minFloor: 24000, maxCap: 220000, individualMultiplier: 1.0, dealerMultiplier: 0.86 },
  { id: 'prc-mi-xpro', categoryId: 'cat-tv', brandId: 'br-mi-tv', modelId: 'mod-mi-xpro', basePrice: 42000, minFloor: 6500, maxCap: 68000, individualMultiplier: 1.0, dealerMultiplier: 0.82 },

  // Mobile
  { id: 'prc-ip15', categoryId: 'cat-mobile', brandId: 'br-apple-mob', modelId: 'mod-ip15', basePrice: 72000, minFloor: 18000, maxCap: 95000, individualMultiplier: 1.0, dealerMultiplier: 0.88 },
  { id: 'prc-ip15p', categoryId: 'cat-mobile', brandId: 'br-apple-mob', modelId: 'mod-ip15p', basePrice: 129000, minFloor: 32000, maxCap: 158000, individualMultiplier: 1.0, dealerMultiplier: 0.89 },
  { id: 'prc-ip14', categoryId: 'cat-mobile', brandId: 'br-apple-mob', modelId: 'mod-ip14', basePrice: 60000, minFloor: 15000, maxCap: 78000, individualMultiplier: 1.0, dealerMultiplier: 0.87 },
  { id: 'prc-s24u', categoryId: 'cat-mobile', brandId: 'br-samsung-mob', modelId: 'mod-s24u', basePrice: 124000, minFloor: 28000, maxCap: 148000, individualMultiplier: 1.0, dealerMultiplier: 0.88 },
  { id: 'prc-s23', categoryId: 'cat-mobile', brandId: 'br-samsung-mob', modelId: 'mod-s23', basePrice: 58000, minFloor: 13000, maxCap: 74000, individualMultiplier: 1.0, dealerMultiplier: 0.85 },
  { id: 'prc-op12', categoryId: 'cat-mobile', brandId: 'br-oneplus-mob', modelId: 'mod-op12', basePrice: 64999, minFloor: 15000, maxCap: 76000, individualMultiplier: 1.0, dealerMultiplier: 0.85 },
  { id: 'prc-op11r', categoryId: 'cat-mobile', brandId: 'br-oneplus-mob', modelId: 'mod-op11r', basePrice: 39999, minFloor: 9000, maxCap: 48000, individualMultiplier: 1.0, dealerMultiplier: 0.84 },
  { id: 'prc-px8', categoryId: 'cat-mobile', brandId: 'br-google-mob', modelId: 'mod-px8', basePrice: 69999, minFloor: 15000, maxCap: 82000, individualMultiplier: 1.0, dealerMultiplier: 0.84 },
]

export const INITIAL_DEPRECIATION_RULES = {
  // Age-based depreciation % retained by age year
  ageSchedule: [
    { age: 0, retentionPercent: 92 },
    { age: 1, retentionPercent: 82 },
    { age: 2, retentionPercent: 72 },
    { age: 3, retentionPercent: 63 },
    { age: 4, retentionPercent: 55 },
    { age: 5, retentionPercent: 48 },
    { age: 6, retentionPercent: 42 },
    { age: 7, retentionPercent: 36 },
    { age: 8, retentionPercent: 31 },
    { age: 9, retentionPercent: 27 },
    { age: 10, retentionPercent: 23 },
  ],
  beyondMaxRetentionPercent: 18,
  conditionAdjustments: {
    Excellent: 1.08,
    'Very Good': 1.0,
    Good: 0.9,
    Fair: 0.76,
  },
  purposeAdjustments: {
    sell: 0.96, // Fair market sell realization
    buy: 1.05,  // Typical market buy asking adjustment
  },
  priceSpreadPercent: 6, // +/- % around average for Min/Max
  categoryRules: {
    'cat-car': {
      name: 'Car',
      annualDepreciationBoost: 0, // multiplier adjustment %
      kmPenaltyPer10k: 1.8, // % deduction per 10,000 km beyond expected
      expectedKmPerYear: 10000,
      ownerPenaltyPercent: 5.5, // % per additional owner beyond 1st
      dieselAdjustment: 3,
      evAdjustment: 4,
      hybridAdjustment: 6,
      cngAdjustment: -2,
      automaticAdjustment: 4.5,
    },
    'cat-fridge': {
      name: 'Fridge',
      annualDepreciationBoost: 3,
      sideBySideMultiplier: 1.15,
      doubleDoorMultiplier: 1.05,
      singleDoorMultiplier: 0.92,
      starRatingBonusPerStar: 2.5, // above 3 star
    },
    'cat-washing-machine': {
      name: 'Washing Machine',
      annualDepreciationBoost: 4,
      frontLoadMultiplier: 1.14,
      topLoadMultiplier: 1.0,
      fullyAutomaticBonus: 8,
      semiAutomaticPenalty: -10,
    },
    'cat-tv': {
      name: 'TV',
      annualDepreciationBoost: 6,
      oledMultiplier: 1.25,
      qledMultiplier: 1.12,
      ledMultiplier: 1.0,
      smartTvBonusPercent: 8,
      uhd4kBonusPercent: 10,
      uhd8kBonusPercent: 22,
    },
    'cat-mobile': {
      name: 'Mobile',
      annualDepreciationBoost: 8,
      ramBonusPerStep: 4,
      storageBonusPerStep: 7,
      lowBatteryPenaltyPercent: 9, // < 80%
      midBatteryPenaltyPercent: 4, // 80-87%
      screenCrackPenaltyPercent: 22,
      bodyScratchPenaltyPercent: 8,
    },
  },
}

// Helper to create dates relative to current time so charts & "Today's Valuations" are always live
const daysAgoISO = (daysAgo, hour = 11, minute = 20) => {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  d.setHours(hour, minute, 0, 0)
  return d.toISOString()
}

export const INITIAL_VALUATIONS = [
  {
    id: 'VAL-2026-1001',
    categoryId: 'cat-car',
    categoryName: 'Car',
    brandId: 'br-maruti',
    brandName: 'Maruti Suzuki',
    modelId: 'mod-swift',
    modelName: 'Swift',
    year: 2022,
    purpose: 'sell',
    customerType: 'individual',
    condition: 'Very Good',
    specs: { variant: 'VXI', fuelType: 'Petrol', transmission: 'Manual', kmDriven: 28000, owners: '1' },
    basePrice: 820000,
    minPrice: 541000,
    avgPrice: 575000,
    maxPrice: 610000,
    breakdown: [
      { label: 'Base Price', value: 820000, type: 'base' },
      { label: 'Age Depreciation (4 yrs)', value: -369000, type: 'adjustment' },
      { label: 'Condition (Very Good)', value: 0, type: 'adjustment' },
      { label: 'KM & Ownership Adjustment', value: 147000, type: 'adjustment' },
      { label: 'Sell to Individual Adjustment', value: -23000, type: 'adjustment' },
    ],
    createdAt: daysAgoISO(0, 10, 15),
  },
  {
    id: 'VAL-2026-1002',
    categoryId: 'cat-mobile',
    categoryName: 'Mobile',
    brandId: 'br-apple-mob',
    brandName: 'Apple',
    modelId: 'mod-ip15',
    modelName: 'iPhone 15',
    year: 2024,
    purpose: 'buy',
    customerType: 'dealer',
    condition: 'Excellent',
    specs: { ram: '6 GB', storage: '256 GB', batteryHealth: '94%', screenCondition: 'Flawless', bodyCondition: 'Flawless' },
    basePrice: 72000,
    minPrice: 51700,
    avgPrice: 55000,
    maxPrice: 58300,
    breakdown: [
      { label: 'Base Price', value: 72000, type: 'base' },
      { label: 'Age Depreciation (2 yrs)', value: -20160, type: 'adjustment' },
      { label: 'Condition (Excellent)', value: 4147, type: 'adjustment' },
      { label: 'Specs & Storage Bonus', value: 4513, type: 'adjustment' },
      { label: 'Buy from Dealer Adjustment', value: -5500, type: 'adjustment' },
    ],
    createdAt: daysAgoISO(0, 14, 40),
  },
  {
    id: 'VAL-2026-1003',
    categoryId: 'cat-tv',
    categoryName: 'TV',
    brandId: 'br-lg-tv',
    brandName: 'LG',
    modelId: 'mod-lg-c3',
    modelName: 'OLED evo C3',
    year: 2023,
    purpose: 'sell',
    customerType: 'individual',
    condition: 'Excellent',
    specs: { screenSize: '55"', displayTech: 'OLED', resolution: '4K UHD', smartTv: 'Yes' },
    basePrice: 142000,
    minPrice: 87400,
    avgPrice: 93000,
    maxPrice: 98600,
    breakdown: [
      { label: 'Base Price', value: 142000, type: 'base' },
      { label: 'Age Depreciation (3 yrs)', value: -52540, type: 'adjustment' },
      { label: 'OLED & Smart 4K Bonus', value: 7400, type: 'adjustment' },
      { label: 'Sell to Individual Adjustment', value: -3860, type: 'adjustment' },
    ],
    createdAt: daysAgoISO(2, 16, 10),
  },
  {
    id: 'VAL-2026-1004',
    categoryId: 'cat-fridge',
    categoryName: 'Fridge',
    brandId: 'br-lg-fridge',
    brandName: 'LG',
    modelId: 'mod-lg-glt',
    modelName: 'GL-T292 Smart Inverter',
    year: 2023,
    purpose: 'sell',
    customerType: 'dealer',
    condition: 'Good',
    specs: { fridgeType: 'Double Door', capacity: '260L - 350L', energyRating: '4 Star' },
    basePrice: 34500,
    minPrice: 15500,
    avgPrice: 16500,
    maxPrice: 17500,
    breakdown: [
      { label: 'Base Price', value: 34500, type: 'base' },
      { label: 'Age Depreciation (3 yrs)', value: -13800, type: 'adjustment' },
      { label: 'Condition (Good)', value: -2070, type: 'adjustment' },
      { label: 'Dealer Margin Adjustment', value: -2130, type: 'adjustment' },
    ],
    createdAt: daysAgoISO(4, 12, 30),
  },
  {
    id: 'VAL-2026-1005',
    categoryId: 'cat-washing-machine',
    categoryName: 'Washing Machine',
    brandId: 'br-bosch-wm',
    brandName: 'Bosch',
    modelId: 'mod-bosch-waj',
    modelName: 'WAJ2426GIN Series 4',
    year: 2022,
    purpose: 'buy',
    customerType: 'individual',
    condition: 'Very Good',
    specs: { machineType: 'Front Load', capacity: '7 kg', automation: 'Fully Automatic' },
    basePrice: 39500,
    minPrice: 22100,
    avgPrice: 23500,
    maxPrice: 24900,
    breakdown: [
      { label: 'Base Price', value: 39500, type: 'base' },
      { label: 'Age Depreciation (4 yrs)', value: -19355, type: 'adjustment' },
      { label: 'Front Load Automatic Bonus', value: 2240, type: 'adjustment' },
      { label: 'Buy from Individual Adjustment', value: 1115, type: 'adjustment' },
    ],
    createdAt: daysAgoISO(6, 9, 45),
  },
  {
    id: 'VAL-2026-1006',
    categoryId: 'cat-car',
    categoryName: 'Car',
    brandId: 'br-hyundai',
    brandName: 'Hyundai',
    modelId: 'mod-creta',
    modelName: 'Creta',
    year: 2021,
    purpose: 'buy',
    customerType: 'dealer',
    condition: 'Very Good',
    specs: { variant: 'SX(O) Diesel AT', fuelType: 'Diesel', transmission: 'Automatic', kmDriven: 44000, owners: '1' },
    basePrice: 1580000,
    minPrice: 977000,
    avgPrice: 1039000,
    maxPrice: 1101000,
    breakdown: [
      { label: 'Base Price', value: 1580000, type: 'base' },
      { label: 'Age Depreciation (5 yrs)', value: -821600, type: 'adjustment' },
      { label: 'Variant & Diesel AT Bonus', value: 280600, type: 'adjustment' },
    ],
    createdAt: daysAgoISO(9, 17, 5),
  },
  {
    id: 'VAL-2026-1007',
    categoryId: 'cat-mobile',
    categoryName: 'Mobile',
    brandId: 'br-samsung-mob',
    brandName: 'Samsung',
    modelId: 'mod-s24u',
    modelName: 'Galaxy S24 Ultra',
    year: 2024,
    purpose: 'sell',
    customerType: 'individual',
    condition: 'Excellent',
    specs: { ram: '12 GB', storage: '512 GB', batteryHealth: '96%', screenCondition: 'Flawless', bodyCondition: 'Flawless' },
    basePrice: 124000,
    minPrice: 82700,
    avgPrice: 88000,
    maxPrice: 93300,
    breakdown: [
      { label: 'Base Price', value: 124000, type: 'base' },
      { label: 'Age Depreciation (2 yrs)', value: -34720, type: 'adjustment' },
      { label: 'Condition & Specs Bonus', value: -1280, type: 'adjustment' },
    ],
    createdAt: daysAgoISO(12, 13, 20),
  },
  {
    id: 'VAL-2026-1008',
    categoryId: 'cat-tv',
    categoryName: 'TV',
    brandId: 'br-sony-tv',
    brandName: 'Sony',
    modelId: 'mod-sony-x82l',
    modelName: 'Bravia X82L',
    year: 2022,
    purpose: 'sell',
    customerType: 'dealer',
    condition: 'Good',
    specs: { screenSize: '55"', displayTech: 'LED', resolution: '4K UHD', smartTv: 'Yes' },
    basePrice: 74000,
    minPrice: 28200,
    avgPrice: 30000,
    maxPrice: 31800,
    breakdown: [
      { label: 'Base Price', value: 74000, type: 'base' },
      { label: 'Age Depreciation (4 yrs)', value: -38000, type: 'adjustment' },
      { label: 'Condition & Dealer Adjustment', value: -6000, type: 'adjustment' },
    ],
    createdAt: daysAgoISO(18, 15, 0),
  },
  {
    id: 'VAL-2026-1009',
    categoryId: 'cat-fridge',
    categoryName: 'Fridge',
    brandId: 'br-samsung-fridge',
    brandName: 'Samsung',
    modelId: 'mod-sam-rs',
    modelName: 'RS76 SpaceMax',
    year: 2024,
    purpose: 'buy',
    customerType: 'individual',
    condition: 'Excellent',
    specs: { fridgeType: 'Side-by-Side', capacity: '500L+', energyRating: '5 Star' },
    basePrice: 92000,
    minPrice: 70500,
    avgPrice: 75000,
    maxPrice: 79500,
    breakdown: [
      { label: 'Base Price', value: 92000, type: 'base' },
      { label: 'Age Depreciation (2 yrs)', value: -25760, type: 'adjustment' },
      { label: 'Side-by-Side 5★ Bonus', value: 8760, type: 'adjustment' },
    ],
    createdAt: daysAgoISO(24, 11, 10),
  },
  {
    id: 'VAL-2026-1010',
    categoryId: 'cat-washing-machine',
    categoryName: 'Washing Machine',
    brandId: 'br-ifb-wm',
    brandName: 'IFB',
    modelId: 'mod-ifb-sen',
    modelName: 'Senator WSS Steam',
    year: 2023,
    purpose: 'sell',
    customerType: 'individual',
    condition: 'Good',
    specs: { machineType: 'Front Load', capacity: '8 kg', automation: 'Fully Automatic' },
    basePrice: 41000,
    minPrice: 21150,
    avgPrice: 22500,
    maxPrice: 23850,
    breakdown: [
      { label: 'Base Price', value: 41000, type: 'base' },
      { label: 'Age Depreciation (3 yrs)', value: -16400, type: 'adjustment' },
      { label: 'Front Load & Condition', value: -2100, type: 'adjustment' },
    ],
    createdAt: daysAgoISO(32, 16, 40),
  },
  {
    id: 'VAL-2026-1011',
    categoryId: 'cat-car',
    categoryName: 'Car',
    brandId: 'br-tata',
    brandName: 'Tata Motors',
    modelId: 'mod-nexon',
    modelName: 'Nexon',
    year: 2023,
    purpose: 'sell',
    customerType: 'individual',
    condition: 'Excellent',
    specs: { variant: 'Empowered EV LR', fuelType: 'Electric', transmission: 'Automatic', kmDriven: 18500, owners: '1' },
    basePrice: 1190000,
    minPrice: 916000,
    avgPrice: 974000,
    maxPrice: 1032000,
    breakdown: [
      { label: 'Base Price', value: 1190000, type: 'base' },
      { label: 'Age Depreciation (3 yrs)', value: -440300, type: 'adjustment' },
      { label: 'EV Variant & Condition Bonus', value: 224300, type: 'adjustment' },
    ],
    createdAt: daysAgoISO(45, 10, 0),
  },
  {
    id: 'VAL-2026-1012',
    categoryId: 'cat-mobile',
    categoryName: 'Mobile',
    brandId: 'br-oneplus-mob',
    brandName: 'OnePlus',
    modelId: 'mod-op12',
    modelName: 'OnePlus 12',
    year: 2024,
    purpose: 'sell',
    customerType: 'dealer',
    condition: 'Very Good',
    specs: { ram: '16 GB', storage: '512 GB', batteryHealth: '91%', screenCondition: 'Minor Scratches', bodyCondition: 'Flawless' },
    basePrice: 64999,
    minPrice: 37100,
    avgPrice: 39500,
    maxPrice: 41900,
    breakdown: [
      { label: 'Base Price', value: 64999, type: 'base' },
      { label: 'Age Depreciation (2 yrs)', value: -20499, type: 'adjustment' },
      { label: 'Dealer & RAM/Storage Adj.', value: -5000, type: 'adjustment' },
    ],
    createdAt: daysAgoISO(62, 13, 15),
  },
]

export const INITIAL_ENQUIRIES = [
  {
    id: 'ENQ-2026-201',
    customerName: 'Rohan Sharma',
    mobile: '9820112233',
    email: 'rohan.sharma@example.com',
    category: 'Car',
    message: 'I checked my 2022 Swift VXI value. Can someone clarify how automatic vs manual transmission affects dealer trade-in estimates?',
    status: 'New',
    createdAt: daysAgoISO(0, 11, 20),
  },
  {
    id: 'ENQ-2026-202',
    customerName: 'Priya Nair',
    mobile: '9911223344',
    email: 'priya.nair@example.com',
    category: 'Mobile',
    message: 'Requesting guidance on adding an older iPhone 13 model to the calculator list for our internal demo review.',
    status: 'In Progress',
    createdAt: daysAgoISO(3, 15, 45),
  },
  {
    id: 'ENQ-2026-203',
    customerName: 'Vikram Patel',
    mobile: '9765432109',
    email: 'vikram.patel@example.com',
    category: 'TV',
    message: 'Great interface! Looking to understand how OLED vs LED depreciation rules are weighted for 55-inch TVs.',
    status: 'Resolved',
    createdAt: daysAgoISO(8, 10, 5),
  },
]

export const CONDITION_OPTIONS = [
  {
    value: 'Excellent',
    label: 'Excellent',
    shortDesc: 'Like new, spotless finish, zero functional issues.',
    badge: 'Best Value',
  },
  {
    value: 'Very Good',
    label: 'Very Good',
    shortDesc: 'Minimal signs of wear, fully working and well maintained.',
    badge: 'Popular',
  },
  {
    value: 'Good',
    label: 'Good',
    shortDesc: 'Normal everyday wear, minor marks, reliable operation.',
    badge: 'Standard',
  },
  {
    value: 'Fair',
    label: 'Fair',
    shortDesc: 'Visible wear or aging; may need minor servicing.',
    badge: 'Budget',
  },
]

export const CATEGORY_SPEC_OPTIONS = {
  fuelTypes: ['Petrol', 'Diesel', 'CNG', 'Electric', 'Hybrid'],
  transmissions: ['Manual', 'Automatic'],
  owners: ['1', '2', '3', '4+'],
  fridgeTypes: ['Single Door', 'Double Door', 'Triple Door', 'Side-by-Side', 'Convertible'],
  fridgeCapacities: ['Under 200L', '200L - 260L', '260L - 350L', '350L - 500L', '500L+'],
  energyRatings: ['1 Star', '2 Star', '3 Star', '4 Star', '5 Star'],
  machineTypes: ['Front Load', 'Top Load'],
  machineCapacities: ['6 kg', '6.5 kg', '7 kg', '7.5 kg', '8 kg', '9 kg', '10 kg+'],
  automationTypes: ['Fully Automatic', 'Semi Automatic'],
  screenSizes: ['32"', '40"', '43"', '50"', '55"', '65"', '75"+'],
  displayTechs: ['LED', 'QLED', 'OLED', 'Mini LED'],
  resolutions: ['HD Ready (720p)', 'Full HD (1080p)', '4K UHD', '8K UHD'],
  smartTvOptions: ['Yes', 'No'],
  ramOptions: ['4 GB', '6 GB', '8 GB', '12 GB', '16 GB'],
  storageOptions: ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB'],
  batteryHealthOptions: ['95% - 100%', '90% - 94%', '85% - 89%', '80% - 84%', 'Below 80%'],
  screenConditions: ['Flawless', 'Minor Scratches', 'Heavy Scratches', 'Cracked / Damaged'],
  bodyConditions: ['Flawless', 'Light Scratches', 'Minor Dents', 'Heavy Wear / Dents'],
}

export const getYearOptions = (minYearsBack = 15) => {
  const currentYear = new Date().getFullYear()
  const years = []
  for (let y = currentYear; y >= currentYear - minYearsBack; y--) {
    years.push(y)
  }
  return years
}
