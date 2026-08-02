// Catalog content sourced directly from the Nasir Hussain Equipment Trading LLC
// company profile PDF. `image` paths point into /public/images/ — drop real
// product/brand photography there using the exact filename and it appears
// automatically. Until then, each item renders a generated icon placeholder.

export const company = {
  name: 'Nasir Hussain Equipment Trading LLC',
  shortName: 'NHE',
  arabicName: 'ناصر حسين لتجارة المهدات ش.ذ.م.م.',
  tagline: 'Dubai\u2019s trusted source for construction hardware, since 2011',
  founded: 2011,
  about: [
    'NASIR HUSSAIN EQUIPMENT TRADING LLC is the leading name throughout Dubai for construction supplies and materials. Since 2011, our company has been providing builders, contractors, repairmen, and private homeowners with quality products and reliable service.',
    'Our team of experienced sales professionals offers sound advice, recommendations, and the best solutions to our customers. Hands-on assistance with projects is also available upon request.',
    'We\u2019re committed to helping contractors, remodelers, and even those dealing with minor repairs. No matter the size of the project, we\u2019re at your service. Our range of products from the many brands we distribute are available at affordable prices.',
  ],
  contact: {
    mobile: '+971 52 104 2736',
    phones: ['+971 4 250 3751', '+971 4 299 2818', '+971 4 299 2636'],
    email: 'sales@nhetrading.com',
    website: 'www.nhetrading.com',
    poBox: 'P.O. Box: 378145',
    city: 'Dubai, U.A.E.',
  },
}

// icon keys map to lucide-react icons chosen per category, see src/lib/icons.js
export const categories = [
  {
    id: 'bandsaw-machines',
    number: 1,
    name: 'Bandsaw Machines',
    icon: 'Cog',
    description: 'Fully automatic, NC-controlled and manual horizontal band saws for small workshops through heavy industrial metal-cutting operations.',
    brands: [
      { name: 'Amada', note: 'HFA Series \u2014 fully automatic, NC-controlled horizontal band saws.' },
      { name: 'Cosen', note: 'MH-460M \u2014 heavy-duty swivel center frame for easier miter-cut setup.' },
      { name: 'Imet', note: 'Manual and semi-automatic bandsaws for small-to-medium operations, incl. BS 300 and GBS 218 GH.' },
      { name: 'Everising', note: 'Taiwanese manufacturer of heavy-duty mid-to-large industrial band saws and circular saws.' },
      { name: 'Dextra', note: 'BMSY-230 DGH \u2014 heavy-duty, semi-automatic pivot-type bandsaw for solid steel and structural profiles.' },
      { name: 'TFICO', note: 'High-precision metalworking bandsaw engineering for varied industrial needs.' },
    ],
  },
  {
    id: 'bandsaw-blades',
    number: 2,
    name: 'Bandsaw Blades',
    icon: 'Slice',
    description: 'For steel, mild steel, wood, aluminium, and food-industry cutting.',
    brands: [
      { name: 'Amada' }, { name: 'Bipico' }, { name: 'Eberle' }, { name: 'Hakkansson' },
      { name: 'Honsberg' }, { name: 'Leitz' }, { name: 'Lenox' }, { name: 'Rontgen' }, { name: 'Wikus' },
    ],
  },
  {
    id: 'bonesaw-blades',
    number: 3,
    name: 'Bonesaw Blades',
    icon: 'Bone',
    description: 'Precision blades for cutting bones, meat, and fish \u2014 made in Italy.',
    brands: [
      { name: 'Lamestar' },
      { name: 'Salvador' },
    ],
  },
  {
    id: 'bathroom-fittings',
    number: 4,
    name: 'Bathroom Fittings',
    icon: 'ShowerHead',
    description: 'Classic and contemporary bathroom fittings for residential and hospitality projects.',
    brands: [
      { name: 'Boosini' }, { name: 'Brimix' }, { name: 'Dikalan' }, { name: 'Grohe' }, { name: 'Geberit' },
      { name: 'Rak' }, { name: 'Sanit' },
    ],
  },
  {
    id: 'building-construction',
    number: 5,
    name: 'Building & Construction Requisites',
    icon: 'HardHat',
    description: 'Branded products for varied uses across construction sites.',
    brands: [
      { name: 'Anchor', note: 'Cork sheets.' },
      { name: 'Eaton Aeroquip', note: 'Industrial hoses.' },
      { name: 'Extech Instruments', note: 'Test & measurement instruments.' },
      { name: 'Fluke', note: 'Precision instruments.' },
      { name: 'Mimosa', note: 'Hoses.' },
      { name: 'Move It (Holland)', note: 'Lifting equipment.' },
      { name: 'Prakash Pumps', note: 'Submersible & industrial pumps.' },
      { name: 'Prestar', note: 'Trolleys, made in Japan.' },
      { name: 'Werner', note: 'Aluminium & fibreglass ladders.' },
    ],
  },
  {
    id: 'castor-wheels',
    number: 6,
    name: 'Castor Wheels',
    icon: 'CircleDot',
    description: 'Suitable for hospitals, hospitality, and multiple industries.',
    brands: [
      { name: 'Bickle', note: 'Rubber & PU wheels with rotating and brake options.' },
      { name: 'Rhombus', note: 'Rubberised wheels, popular in hospitals.' },
      { name: 'MMA', note: 'Widely used across industries, especially scaffolding.' },
    ],
  },
  {
    id: 'chemical-sealants',
    number: 7,
    name: 'Chemical Products & Sealants',
    icon: 'Beaker',
    description: 'Adhesives, sealants, waterproofing, and industrial chemical products.',
    brands: [
      { name: 'Corroseal', note: 'Rust-converting metal primer.' },
      { name: 'Dowsil by Dow Corning', note: 'High-modulus silicones.' },
      { name: 'Dr. Fixit', note: 'Waterproofing expert.' },
      { name: 'Fosroc' }, { name: 'Gojo', note: 'Hand cleaners.' }, { name: 'Goop', note: 'Orange hand cleaner.' },
      { name: 'GP Wacker' }, { name: 'Jet-Lube' }, { name: 'Molykote', note: 'DuPont thread paste.' },
      { name: 'Swarfega' }, { name: 'Soudal' }, { name: 'V-Tech' }, { name: 'Wurth' },
    ],
  },
  {
    id: 'cutting-grinding-disc',
    number: 8,
    name: 'Cutting & Grinding Discs',
    icon: 'Disc3',
    description: 'Discs engineered for cutting and grinding across steel, stainless, and masonry.',
    brands: [
      { name: 'Gazelle' }, { name: 'Pferd', note: 'Alumaster HSS/Alu discs.' }, { name: 'Rhodius', note: 'Exact-series discs, made in Germany.' },
      { name: 'Tailin' }, { name: 'Tyrolit', note: 'Ceramic premium discs.' },
    ],
  },
  {
    id: 'drill-bit-hand-taps',
    number: 9,
    name: 'Drill Bits & Hand Taps',
    icon: 'Drill',
    description: 'Drill bits, hand taps, and carbide end mills for precision machining.',
    brands: [
      { name: 'Dormer' }, { name: 'Presto' }, { name: 'Skole' },
      { name: 'Totem', note: 'Razorcut solid carbide end milling solutions.' }, { name: 'Volkel' },
    ],
  },
  {
    id: 'fasteners',
    number: 10,
    name: 'Fasteners',
    icon: 'Bolt',
    description: 'Anchors, screws, chemical fixings, and fastening systems for every trade.',
    brands: [
      { name: 'Fischer' }, { name: 'Hilti' }, { name: 'Kohl Fasteners' }, { name: 'Mungo' },
      { name: 'Patta' }, { name: 'Rawl Fixing (Rawlplug)' }, { name: 'Sympafix', note: 'FuelCell fastening system.' },
      { name: 'Torq', note: 'Concrete screws, chipboard screws, drywall screws, and a full fastener range.' },
    ],
  },
  {
    id: 'hotel-requisites',
    number: 11,
    name: 'Hotel Requisites',
    icon: 'BedDouble',
    description: 'Access control, locking systems, and lighting for hospitality projects.',
    brands: [
      { name: 'Elock', note: 'Electromagnetic locks.' },
      { name: 'Hotek', note: 'Smart door lock systems.' },
      { name: 'ID-Vision', note: 'Access control & card readers.' },
      { name: 'Jafled', note: 'LED lighting.' },
      { name: 'V-Tac', note: 'LED lighting.' },
    ],
  },
  {
    id: 'iron-mongery',
    number: 12,
    name: 'Iron Mongery',
    icon: 'DoorClosed',
    description: 'Door hardware, closers, hinges, and architectural fittings.',
    brands: [
      { name: 'Assa Abloy', note: 'Electric locks & door controls.' },
      { name: 'Blum', note: 'Cabinet & furniture hardware.' },
      { name: 'Briton', note: 'Door hardware, #1 door closer choice.' },
      { name: 'Dorma', note: 'Door systems and glass door hardware.' },
      { name: 'Dormate', note: 'Floor springs.' },
      { name: 'Euroart', note: 'Mortise locks & handles.' },
      { name: 'Giesse', note: 'Hardware for aluminium windows and doors.' },
      { name: 'Hafele', note: 'Architectural & furniture fittings.' },
      { name: 'Kason', note: 'Latches & hinges.' },
      { name: 'Union', note: 'Lever handles & cylinders.' },
    ],
  },
  {
    id: 'power-tools',
    number: 13,
    name: 'Power Tools, Spares & Services',
    icon: 'Wrench',
    description: 'Corded and cordless power tools, spares, and after-sales service.',
    brands: [
      { name: 'AEG' }, { name: 'Bosch' }, { name: 'Fuji' }, { name: 'Fujita' }, { name: 'Hitachi' },
      { name: 'Makita' }, { name: 'Metabo' }, { name: 'Milwaukee' },
      { name: 'Kohl', note: 'Carbon brushes and armatures compatible with all major power-tool brands.' },
    ],
  },
  {
    id: 'rockwool',
    number: 14,
    name: 'Rockwool Insulation',
    icon: 'Layers',
    description: '50mm/100mm density Rockwool insulation, Torq insulation pins, and full installation accessories: N95 masks, protective gloves, safety gloves, protective sleeves, fire-resistant adhesives, and expanding foam.',
    brands: [
      { name: 'Rockwool', note: '50mm 50 density / 100mm 100 density thermal & acoustic insulation.' },
      { name: 'Torq Insulation Pins', note: 'Sizes 8\u00d790, 8\u00d7110, 8\u00d7140, 8\u00d7170, 8\u00d7200.' },
    ],
  },
  {
    id: 'safety-products',
    number: 15,
    name: 'Safety Products',
    icon: 'ShieldCheck',
    description: 'Coveralls, gloves, face masks, helmets, cones, barriers, safety shoes, and multipurpose PPE.',
    brands: [
      { name: 'Vaultex', note: 'Coveralls, gloves, safety shoes.' },
      { name: 'Hunter', note: 'Water bottles.' },
    ],
  },
  {
    id: 'welding',
    number: 16,
    name: 'Welding Machines & Consumables',
    icon: 'Flame',
    description: 'Welding machines, gas equipment, consumables, and welding PPE.',
    brands: [
      { name: 'ESAB' }, { name: 'Victor' }, { name: 'Kiswel' }, { name: 'Techweld' },
      { name: 'Geote' }, { name: 'Electroheat' }, { name: 'Gasiq', note: 'Gas equipment.' }, { name: 'Weldman' },
      { name: 'Vaultex', note: 'Leather welding gloves.' },
    ],
  },
]

export const stats = [
  { label: 'Years in business', value: new Date().getFullYear() - company.founded, suffix: '+' },
  { label: 'Product categories', value: categories.length, suffix: '' },
  { label: 'Brands distributed', value: categories.reduce((a, c) => a + c.brands.length, 0), suffix: '+' },
]
