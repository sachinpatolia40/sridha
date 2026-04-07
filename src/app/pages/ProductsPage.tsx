import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../../app/components/figma/ImageWithFallback';
import { ChevronRight, Tag, CheckCircle, ArrowRight, Printer, ScanBarcode, Package } from 'lucide-react';
import desktopPrintersImage from '../../asset/782b1f2a8a4fc25d83dd90a178f315274e04c5ea.png';
import industrialPrinterImage from '../../asset/f760d00011ddacdd58898d42a8accdd037a97cfc.png';
import barcodeScannerImage from '../../asset/78d12022ffa5034ddde38dc5c5af83445fb3a1fc.png';
import labelsRibbonsImage from '../../asset/7efd64bd5a3c352f416d151452097d208e72f98a.png';
import printedPackagingImage from '../../asset/bbb909fcf4f7e125ddcdd8498b5df4c961ce890e.png';

/* ─── DATA ─────────────────────────────────────────────────────── */

const desktopPrinters = [
  {
    id: 'tsc-te244',
    name: 'TSC TE244 / TA210',
    brand: 'TSC',
    category: 'Desktop',
    tag: 'Popular',
    tagColor: 'bg-primary',
    specs: ['4" Print Width', '110" Print Length', '203 DPI Resolution', 'Thermal Transfer & Direct Thermal'],
    image: desktopPrintersImage,
  },
  {
    id: 'dcode-dc420',
    name: 'DCode DC420',
    brand: 'DCode',
    category: 'Desktop',
    tag: null,
    tagColor: '',
    specs: ['4" Print Width', '110" Print Length', '203 DPI Resolution', 'Thermal Transfer & Direct Thermal'],
    image: desktopPrintersImage,
  },
  {
    id: 'sato-cp2410',
    name: 'SATO CP2410',
    brand: 'SATO',
    category: 'Desktop',
    tag: null,
    tagColor: '',
    specs: ['4" Print Width', '110" Print Length', '203 DPI Resolution', 'Thermal Transfer & Direct Thermal'],
    image: desktopPrintersImage,
  },
  {
    id: 'zebra-zd220',
    name: 'Zebra ZD220',
    brand: 'Zebra',
    category: 'Desktop',
    tag: 'Best Seller',
    tagColor: 'bg-accent',
    specs: ['4" Print Width', '110" Print Length', '203 DPI Resolution', 'Thermal Transfer & Direct Thermal'],
    image: desktopPrintersImage,
  },
];

const midRangePrinters = [
  {
    id: 'tsc-mb240',
    name: 'TSC MB240',
    brand: 'TSC',
    category: 'Mid-Range',
    tag: 'New',
    tagColor: 'bg-teal-600',
    specs: ['4" Print Width', '110" Print Length', '203 / 300 DPI', 'Thermal Transfer & Direct Thermal'],
    image: industrialPrinterImage,
  },
  {
    id: 'tsc-tx200',
    name: 'TSC TX200',
    brand: 'TSC',
    category: 'Mid-Range',
    tag: null,
    tagColor: '',
    specs: ['4" Print Width', '110" Print Length', '203 / 300 DPI', 'Thermal Transfer & Direct Thermal'],
    image: industrialPrinterImage,
  },
];

const industrialPrinters = [
  {
    id: 'mh241t',
    name: 'MH241T',
    brand: 'Argox',
    category: 'Industrial',
    tag: 'Heavy Duty',
    tagColor: 'bg-gray-700',
    specs: ['4" Print Width', '110" Print Length', '203 / 300 / 600 DPI', 'Thermal Transfer & Direct Thermal'],
    image: industrialPrinterImage,
  },
  {
    id: 'dclp-402',
    name: 'DCLP 402',
    brand: 'DCode',
    category: 'Industrial',
    tag: null,
    tagColor: '',
    specs: ['4" Print Width', '110" Print Length', '203 / 300 / 600 DPI', 'Thermal Transfer & Direct Thermal'],
    image: industrialPrinterImage,
  },
  {
    id: 'mh261t',
    name: 'MH261T',
    brand: 'Argox',
    category: 'Industrial',
    tag: null,
    tagColor: '',
    specs: ['6" Print Width', '110" Print Length', '203 / 300 / 600 DPI', 'Thermal Transfer & Direct Thermal'],
    image: industrialPrinterImage,
  },
  {
    id: 'zt411',
    name: 'ZT411',
    brand: 'Zebra',
    category: 'Industrial',
    tag: 'Premium',
    tagColor: 'bg-accent',
    specs: ['4" / 6" / 8" Print Width', '110" Print Length', '203 / 300 / 600 DPI', 'Thermal Transfer & Direct Thermal'],
    image: industrialPrinterImage,
  },
];

const scanners = [
  {
    id: 'scanner-handheld',
    name: 'Handheld Barcode Scanner',
    brand: 'Various Brands',
    category: 'Handheld',
    tag: 'Wired',
    tagColor: 'bg-primary',
    specs: ['1D / 2D Scanning', 'USB Connectivity', 'Fast Read Rate', 'Ergonomic Design'],
    image: barcodeScannerImage,
  },
  {
    id: 'scanner-wireless',
    name: 'Wireless Barcode Scanner',
    brand: 'Various Brands',
    category: 'Wireless',
    tag: 'Wireless',
    tagColor: 'bg-teal-600',
    specs: ['Bluetooth 5.0', '1D / 2D Imaging', 'Long Battery Life', 'USB Charging Dock'],
    image: barcodeScannerImage,
  },
];

const productLabelIndustries = [
  'Agriculture', 'Food', 'Pharma', 'Cosmetic',
  'Energy (Appliances)', 'Drum', 'Lubricated Oil',
  'Electric Products', 'Beverages', 'Dairy',
];

const labelMaterials = [
  { name: 'Chromo / Paper', desc: 'Standard paper label for general use' },
  { name: 'High Gum', desc: 'Strong adhesive for challenging surfaces' },
  { name: 'Matt / Glossy Polyester', desc: 'Durable, water-resistant finish' },
  { name: 'Metallic', desc: 'Premium metallic sheen for luxury products' },
  { name: 'Removable', desc: 'Clean peel-off without residue' },
  { name: 'Security Labels', desc: 'Tamper-evident & void labels' },
  { name: 'PP (Polypropylene)', desc: 'Moisture & chemical resistant' },
  { name: 'Silver Metallized', desc: 'Bright silver surface for premium appeal' },
  { name: 'Transparent Labels', desc: 'No-label look on clear packaging' },
];

/* ─── SUB-COMPONENTS ────────────────────────────────────────────── */

function CategoryBadge({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 whitespace-nowrap ${
        active
          ? 'bg-primary text-white border-primary shadow-md shadow-primary/30'
          : 'bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary'
      }`}
    >
      {label}
    </button>
  );
}

function PrinterCard({ p }: { p: typeof desktopPrinters[0] }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
        {p.tag && (
          <div className={`absolute top-3 left-3 z-10 ${p.tagColor} text-white text-xs font-bold px-3 py-1 rounded-full shadow`}>
            {p.tag}
          </div>
        )}
        <div className="absolute top-3 right-3 z-10 bg-white/80 backdrop-blur-sm text-gray-600 text-xs font-semibold px-2 py-1 rounded-full border border-gray-200">
          {p.brand}
        </div>
        <ImageWithFallback
          src={p.image}
          alt={p.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className="p-5">
        <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">{p.category}</div>
        <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">{p.name}</h3>

        <ul className="space-y-1.5 mb-5">
          {p.specs.map((s) => (
            <li key={s} className="flex items-center gap-2 text-sm text-gray-500">
              <CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" />
              {s}
            </li>
          ))}
        </ul>

        <div className="flex gap-2">
          <Link to="/contact" className="flex-1">
            <button className="w-full bg-primary hover:bg-primary/90 text-white py-2.5 rounded-xl text-sm font-semibold transition-all hover:shadow-md hover:shadow-primary/30">
              Request Quote
            </button>
          </Link>
          <Link to="/contact">
            <button className="border border-gray-200 hover:border-primary text-gray-500 hover:text-primary px-3 py-2.5 rounded-xl text-sm transition-all">
              <ArrowRight className="h-4 w-4" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-8">
      <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
        {eyebrow}
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{title}</h2>
      {subtitle && <p className="text-gray-500 mt-2 max-w-2xl">{subtitle}</p>}
    </div>
  );
}

/* ─── MAIN PAGE ─────────────────────────────────────────────────── */

type Tab = 'printers' | 'scanners' | 'labels';

export function ProductsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('printers');
  const [printerFilter, setPrinterFilter] = useState<'All' | 'Desktop' | 'Mid-Range' | 'Industrial'>('All');

  const allPrinters = [...desktopPrinters, ...midRangePrinters, ...industrialPrinters];
  const filteredPrinters = printerFilter === 'All' ? allPrinters : allPrinters.filter(p => p.category === printerFilter);

  const tabs: { key: Tab; label: string; icon: any }[] = [
    { key: 'printers', label: 'Barcode / Label Printers', icon: Printer },
    { key: 'scanners', label: 'Barcode Scanners', icon: ScanBarcode },
    { key: 'labels', label: 'Labels & Packaging', icon: Package },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Hero ── */}
      <section className="relative bg-gradient-to-br from-gray-900 via-[#006064] to-primary text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '36px 36px' }}
        />
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-20">
          <ImageWithFallback src={desktopPrintersImage} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-4">
          <div className="flex items-center gap-2 text-white/50 text-sm mb-5">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary">Products</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-5">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            Full Product Catalogue
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Our <span className="text-primary">Products</span>
          </h1>
          <p className="text-white/70 text-lg max-w-xl">
            Industrial barcode printers, scanners, premium labels and custom packaging — everything your business needs.
          </p>
        </div>
      </section>

      {/* ── Tab Nav ── */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto gap-0 scrollbar-none">
            {tabs.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.key}
                  onClick={() => setActiveTab(t.key)}
                  className={`flex items-center gap-2 px-6 py-4 text-sm font-semibold border-b-2 whitespace-nowrap transition-all ${
                    activeTab === t.key
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-14">

        {/* ══ PRINTERS TAB ══ */}
        {activeTab === 'printers' && (
          <div className="space-y-14">
            {/* Filter pills */}
            <div className="flex flex-wrap gap-3">
              {(['All', 'Desktop', 'Mid-Range', 'Industrial'] as const).map((f) => (
                <CategoryBadge key={f} label={f === 'All' ? 'All Printers' : `${f} Printers`} active={printerFilter === f} onClick={() => setPrinterFilter(f)} />
              ))}
            </div>

            {/* Desktop section */}
            {(printerFilter === 'All' || printerFilter === 'Desktop') && (
              <div>
                <SectionHeader
                  eyebrow="Desktop"
                  title="Desktop Barcode Printers"
                  subtitle="Compact, reliable, and easy to use — ideal for offices, retail counters, and small-scale operations."
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {desktopPrinters.map((p) => <PrinterCard key={p.id} p={p} />)}
                </div>
              </div>
            )}

            {/* Mid-Range section */}
            {(printerFilter === 'All' || printerFilter === 'Mid-Range') && (
              <div>
                <SectionHeader
                  eyebrow="Mid-Range"
                  title="Mid-Range Barcode Printers"
                  subtitle="Step up performance for growing businesses with higher volumes and tougher environments."
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {midRangePrinters.map((p) => <PrinterCard key={p.id} p={p} />)}
                </div>
              </div>
            )}

            {/* Industrial section */}
            {(printerFilter === 'All' || printerFilter === 'Industrial') && (
              <div>
                <SectionHeader
                  eyebrow="Industrial"
                  title="Industrial Barcode Printers"
                  subtitle="Built for 24/7 heavy-duty operations in manufacturing plants, warehouses, and logistics hubs."
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {industrialPrinters.map((p) => <PrinterCard key={p.id} p={p} />)}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ══ SCANNERS TAB ══ */}
        {activeTab === 'scanners' && (
          <div>
            <SectionHeader
              eyebrow="Scanners"
              title="Barcode Scanners"
              subtitle="Fast, accurate 1D/2D scanning solutions for retail, warehousing, logistics and manufacturing."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {scanners.map((p) => <PrinterCard key={p.id} p={p as any} />)}
            </div>
          </div>
        )}

        {/* ══ LABELS TAB ══ */}
        {activeTab === 'labels' && (
          <div className="space-y-14">

            {/* Product Labels */}
            <div>
              <SectionHeader
                eyebrow="Product Labels"
                title="Printed / Product Labels"
                subtitle="All types of product labels for every industry — custom sizes, materials and print finishes available."
              />
              <div className="grid lg:grid-cols-2 gap-8 items-stretch">
                {/* Image */}
                <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 aspect-[4/3]">
                  <ImageWithFallback src={labelsRibbonsImage} alt="Labels & Ribbons" className="w-full h-full object-cover" />
                </div>

                {/* Industry grid */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7 flex flex-col">
                  <h3 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
                    <Tag className="h-5 w-5 text-primary" /> Industries We Label For
                  </h3>
                  <div className="grid grid-cols-2 gap-3 flex-1">
                    {productLabelIndustries.map((ind) => (
                      <div key={ind} className="flex items-center gap-2 bg-primary/5 border border-primary/10 rounded-xl px-4 py-2.5">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-sm font-medium text-gray-700">{ind}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/contact" className="mt-6">
                    <button className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2">
                      Request Custom Labels <ArrowRight className="h-4 w-4" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Barcode Labels */}
            <div>
              <SectionHeader eyebrow="Barcode Labels" title="Barcode Labels" subtitle="All types of barcode labels — 1D, 2D, QR, and custom barcode solutions for any application." />
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { title: '1D Barcode Labels', desc: 'Code 128, Code 39, EAN, UPC — standard linear barcodes for retail, pharma, and logistics.' },
                    { title: '2D / QR Code Labels', desc: 'Data Matrix, QR Code — high-density encoding for traceability and product info.' },
                    { title: 'Custom Barcode Labels', desc: 'Fully custom design with serial numbers, dates, logos, and variable data printing.' },
                  ].map((item) => (
                    <div key={item.title} className="p-5 bg-gray-50 rounded-xl border border-gray-100 hover:border-primary/30 hover:bg-primary/5 transition-all">
                      <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Label Materials */}
            <div>
              <SectionHeader
                eyebrow="Materials"
                title="Label Materials & Types"
                subtitle="We offer a wide range of label stocks to suit every surface, environment, and application requirement."
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {labelMaterials.map((mat, i) => (
                  <div
                    key={mat.name}
                    className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-200 p-5 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <span className="text-primary font-bold text-sm">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">{mat.name}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{mat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Packaging */}
            <div>
              <SectionHeader eyebrow="Packaging" title="Printed Packaging Solutions" subtitle="Custom pouches and packaging with low MOQ, fast turnaround, and vibrant print quality." />
              <div className="grid lg:grid-cols-2 gap-8 items-stretch">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7 flex flex-col">
                  <h3 className="text-lg font-bold text-gray-900 mb-5">What We Offer</h3>
                  <div className="space-y-3 flex-1">
                    {[
                      'Custom printed flexible pouches',
                      'Stand-up pouches with zipper',
                      'Flat / 3-side seal pouches',
                      'Laminated packaging films',
                      'FDA-approved food-grade materials',
                      'Low MOQ — suitable for startups & SMEs',
                      'Quick turnaround & pan-India delivery',
                    ].map((f) => (
                      <div key={f} className="flex items-center gap-3 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                  <Link to="/contact" className="mt-6">
                    <button className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2">
                      Get Packaging Quote <ArrowRight className="h-4 w-4" />
                    </button>
                  </Link>
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 aspect-[4/3]">
                  <ImageWithFallback src={printedPackagingImage} alt="Printed Packaging" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

          </div>
        )}
      </div>

      {/* ── CTA ── */}
      <section className="py-14 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Can't find what you're looking for?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Contact our team for custom solutions, special bulk requirements, or product sourcing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-primary/30">
                Contact Sales Team
              </button>
            </Link>
            <a href="tel:+919876543210">
              <button className="border border-gray-600 hover:border-white text-gray-300 hover:text-white px-8 py-3 rounded-xl font-semibold transition-all">
                Call Us Now
              </button>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
