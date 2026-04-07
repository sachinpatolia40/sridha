import { useParams, Link } from 'react-router-dom';
import { Card, CardContent } from '../../app/components/ui/card';
import { Button } from '../../app/components/ui/button';
import { ImageWithFallback } from '../../app/components/figma/ImageWithFallback';
import { ArrowLeft, Download } from 'lucide-react';
import desktopPrintersImage from '../../asset/782b1f2a8a4fc25d83dd90a178f315274e04c5ea.png';
import productCategoriesImage from '../../asset/ffa9df255b56651c5453efc34e1d0b7c6c3891ed.png';

export function ProductDetailPage() {
  const { id } = useParams();

  // Mock product data - in real app, this would fetch from API
  const product = {
    id: id || 'desktop-1',
    name: 'Desktop Barcode Printer DT-2000',
    category: 'Desktop Printers',
    image: desktopPrintersImage,
    description:
      'Compact and reliable desktop barcode printer perfect for small to medium-scale labeling operations. Features high-quality thermal transfer printing technology for durable, professional labels.',
    specifications: [
      { label: 'Print Width', value: '4 inches (104mm)' },
      { label: 'Print Method', value: 'Thermal Transfer / Direct Thermal' },
      { label: 'Resolution', value: '203 DPI' },
      { label: 'Print Speed', value: 'Up to 5 inches/second' },
      { label: 'Interface', value: 'USB, Serial, Ethernet (optional)' },
      { label: 'Media Type', value: 'Labels, Tags, Wristbands' },
    ],
    applications: [
      'Product labeling',
      'Shipping labels',
      'Barcode labels',
      'Inventory management',
      'Asset tracking',
      'Retail price tags',
    ],
    compatibleIndustries: [
      'Retail',
      'Warehouse & Logistics',
      'Manufacturing',
      'Healthcare',
      'Food & Beverage',
    ],
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section className="bg-secondary py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-primary">
              Products
            </Link>
            <span>/</span>
            <span className="text-muted-foreground">{product.name}</span>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <Link to="/products">
            <Button variant="outline" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Products
            </Button>
          </Link>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden mb-4">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="aspect-square bg-muted rounded border-2 border-transparent hover:border-primary cursor-pointer"
                  />
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
                <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              <div className="flex gap-4 mb-8">
                <Link to="/contact" className="flex-1">
                  <Button size="lg" className="w-full">
                    Request Quote
                  </Button>
                </Link>
                <a href="mailto:sales@sridhaprinttech.com?subject=Request for Product Datasheet&body=Hi, I would like to receive the datasheet for the product. Please send it to my email.">
                  <Button size="lg" variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Datasheet
                  </Button>
                </a>
              </div>

              {/* Specifications */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Key Specifications</h2>
                  <div className="space-y-3">
                    {product.specifications.map((spec, index) => (
                      <div
                        key={index}
                        className="flex justify-between py-2 border-b border-border last:border-0"
                      >
                        <span className="text-muted-foreground">{spec.label}</span>
                        <span className="font-medium">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Applications */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Applications</h2>
                  <ul className="grid grid-cols-2 gap-2">
                    {product.applications.map((app, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-primary mt-1">✓</span>
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Compatible Industries */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Compatible Industries</h2>
                  <div className="flex flex-wrap gap-2">
                    {product.compatibleIndustries.map((industry, index) => (
                      <span
                        key={index}
                        className="bg-secondary px-3 py-1 rounded-full text-sm"
                      >
                        {industry}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Interested in this Product?
          </h2>
          <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
            Contact our sales team for pricing, demos, and customization options
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" variant="secondary">
                Contact Sales
              </Button>
            </Link>
            <a href="tel:+919876543210">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                Call Now
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}