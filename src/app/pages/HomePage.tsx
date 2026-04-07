import { Link } from 'react-router-dom';
import { Button } from '../../app/components/ui/button';
import { Card, CardContent } from '../../app/components/ui/card';
import {
  Printer,
  ScanBarcode,
  Package,
  CheckCircle,
  Users,
  Zap,
  Award,
  Phone,
  Mail,
} from 'lucide-react';
import { ImageWithFallback } from '../../app/components/figma/ImageWithFallback';
import { HeroCarousel } from '../../app/components/HeroCarousel';
import desktopPrintersImage from '../../asset/782b1f2a8a4fc25d83dd90a178f315274e04c5ea.png';
import productCategoriesImage from '../../asset/ffa9df255b56651c5453efc34e1d0b7c6c3891ed.png';
import industrialPrinterImage from '../../asset/f760d00011ddacdd58898d42a8accdd037a97cfc.png';
import barcodeScannerImage from '../../asset/78d12022ffa5034ddde38dc5c5af83445fb3a1fc.png';
import labelsRibbonsImage from '../../asset/7efd64bd5a3c352f416d151452097d208e72f98a.png';
import printedPackagingImage from '../../asset/bbb909fcf4f7e125ddcdd8498b5df4c961ce890e.png';

export function HomePage() {
  const productCategories = [
    {
      title: 'Desktop Printers',
      description: 'Compact & reliable printers for small-scale operations',
      icon: Printer,
      image: desktopPrintersImage,
      features: ['High-speed printing', 'Compact design', 'Easy integration'],
      badge: 'Popular'
    },
    {
      title: 'Industrial Printers',
      description: 'High-volume printing for large manufacturing units',
      icon: Printer,
      image: industrialPrinterImage,
      features: ['24/7 operation', 'High durability', 'Large format'],
      badge: 'Best Seller'
    },
    {
      title: 'Barcode Scanners',
      description: 'Fast & accurate scanning solutions for logistics',
      icon: ScanBarcode,
      image: barcodeScannerImage,
      features: ['Wireless & wired', 'Long battery life', '2D/1D support'],
      badge: 'New'
    },
    {
      title: 'Labels & Ribbons',
      description: 'Premium quality consumables for all printer types',
      icon: Package,
      image: labelsRibbonsImage,
      features: ['Multiple materials', 'Custom sizes', 'Low MOQ'],
      badge: null
    },
    {
      title: 'Printed Packaging',
      description: 'Custom pouches & packaging with low MOQ',
      icon: Package,
      image: printedPackagingImage,
      features: ['FDA approved', 'Custom printing', 'Quick delivery'],
      badge: 'Low MOQ'
    },
  ];

  const industries = [
    { name: 'Pharma', icon: '💊' },
    { name: 'Food & FMCG', icon: '🍽️' },
    { name: 'Cosmetics', icon: '💄' },
    { name: 'Agriculture', icon: '🌾' },
    { name: 'Dairy', icon: '🥛' },
    { name: 'Logistics', icon: '📦' },
  ];

  const features = [
    {
      icon: Award,
      title: 'Quality Without Compromise',
      description: 'Premium products from trusted manufacturers',
    },
    {
      icon: Package,
      title: 'Wide Product Range',
      description: 'Complete printing & packaging solutions',
    },
    {
      icon: Users,
      title: 'Low MOQ',
      description: 'Flexible minimum order quantities',
    },
    {
      icon: Zap,
      title: 'Technical Expertise',
      description: 'Expert support and guidance',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Product Categories */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Product Categories</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive range of printing equipment and consumables for all your business
              needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Link to="/products" key={index}>
                  <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer h-full group border-2 hover:border-primary">
                    <div className="aspect-video overflow-hidden relative">
                      {category.badge && (
                        <div className="absolute top-4 right-4 z-10 bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                          {category.badge}
                        </div>
                      )}
                      <ImageWithFallback
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                          <Icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                            {category.title}
                          </h3>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            {category.description}
                          </p>
                        </div>
                      </div>
                      
                      {/* Feature List */}
                      <ul className="space-y-2 mb-4">
                        {category.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <Button 
                        variant="link" 
                        className="p-0 h-auto text-primary font-semibold group-hover:gap-2 transition-all"
                      >
                        Explore Products 
                        <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Trusted by leading companies across diverse sectors
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((industry, index) => (
              <Link to="/industries" key={index}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">{industry.icon}</div>
                    <h3 className="font-semibold">{industry.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Sridha?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We make your identity with quality products and reliable service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-8">
                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Contact Strip */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Ready to Get Started?
              </h2>
              <p className="text-primary-foreground/80">
                Contact our experts for a customized solution
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:+919876543210" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="secondary"
                  className="w-full"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </Button>
              </a>
              <a href="mailto:sales@sridhaprinttech.com?subject=Inquiry from Website&body=Hi, I would like to know more about your products and services." className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-2 border-white text-white hover:bg-white hover:text-primary"
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Email Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}