import { Card, CardContent } from '../../app/components/ui/card';
import { Button } from '../../app/components/ui/button';
import { Link } from 'react-router-dom';

export function IndustriesPage() {
  const industries = [
    {
      icon: '💊',
      name: 'Pharmaceutical',
      description:
        'GMP-compliant labeling solutions for medicine packaging, serialization, and regulatory compliance.',
      applications: [
        'Medicine bottle labels',
        'Carton labeling',
        'Serialization & track-trace',
        'Temperature-resistant labels',
      ],
    },
    {
      icon: '🍽️',
      name: 'Food & Beverage',
      description:
        'Food-safe labels and packaging solutions for F&B manufacturers and FMCG brands.',
      applications: [
        'Nutritional information labels',
        'Product packaging',
        'Batch & expiry coding',
        'Cold storage labels',
      ],
    },
    {
      icon: '💄',
      name: 'Cosmetics',
      description:
        'Premium quality labels and packaging for cosmetic and personal care products.',
      applications: [
        'Product labels',
        'Ingredient labeling',
        'Brand packaging',
        'Anti-counterfeit solutions',
      ],
    },
    {
      icon: '🌾',
      name: 'Agriculture',
      description:
        'Durable labeling solutions for agricultural products, seeds, and agrochemicals.',
      applications: [
        'Seed packet labels',
        'Pesticide labeling',
        'Fertilizer packaging',
        'Weather-resistant labels',
      ],
    },
    {
      icon: '🥛',
      name: 'Dairy',
      description:
        'Specialized labels for dairy products with moisture and cold resistance.',
      applications: [
        'Milk bottle labels',
        'Cheese packaging',
        'Cold chain labels',
        'Batch tracking',
      ],
    },
    {
      icon: '⚡',
      name: 'Electrical & Appliances',
      description:
        'Technical labels and asset tracking solutions for electrical manufacturers.',
      applications: [
        'Product specification labels',
        'Serial number labeling',
        'Asset tracking',
        'Warranty labels',
      ],
    },
    {
      icon: '📦',
      name: 'Logistics & Warehousing',
      description:
        'Comprehensive labeling and tracking solutions for supply chain operations.',
      applications: [
        'Shipping labels',
        'Pallet labeling',
        'Inventory management',
        'Location tracking',
      ],
    },
    {
      icon: '🏭',
      name: 'Manufacturing',
      description:
        'Industrial-grade labeling for production lines and quality control.',
      applications: [
        'Work-in-progress tracking',
        'Quality assurance labels',
        'Component identification',
        'Production batch labels',
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-accent text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Industries We Serve</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Trusted by leading companies across diverse sectors in India
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="text-5xl mb-4">{industry.icon}</div>
                  <h3 className="text-2xl font-semibold mb-3">{industry.name}</h3>
                  <p className="text-muted-foreground mb-4">{industry.description}</p>
                  <div className="mt-4">
                    <h4 className="font-semibold text-sm mb-2">Applications:</h4>
                    <ul className="space-y-1">
                      {industry.applications.map((app, idx) => (
                        <li key={idx} className="text-sm flex items-start gap-2">
                          <span className="text-primary mt-1">✓</span>
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Industry Expertise</h2>
            <p className="text-lg text-muted-foreground mb-8">
              With years of experience serving diverse industries, we understand the unique
              challenges and requirements of each sector. Our solutions are designed to meet
              industry-specific standards and regulations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">500+</div>
                  <p className="text-sm text-muted-foreground">Happy Clients</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">8+</div>
                  <p className="text-sm text-muted-foreground">Industries Served</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">100%</div>
                  <p className="text-sm text-muted-foreground">Quality Assured</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Get Industry-Specific Solutions</h2>
          <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
            Contact us to discuss how we can help your industry with customized printing and
            labeling solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" variant="secondary">
                Contact Our Experts
              </Button>
            </Link>
            <a href="tel:+919876543210">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary">
                Call Now
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
