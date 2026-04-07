import { Card, CardContent } from '../../app/components/ui/card';
import { Button } from '../../app/components/ui/button';
import { Link } from 'react-router-dom';
import { Package, Tag, Printer, Wrench, Users, FileText } from 'lucide-react';

export function ServicesPage() {
  const services = [
    {
      icon: Tag,
      title: 'Barcode & Labeling Solutions',
      description:
        'Complete barcode printing and labeling systems tailored to your industry requirements. We help you implement efficient tracking and identification systems.',
      features: [
        'System design & implementation',
        'Label design services',
        'Integration support',
        'Training & documentation',
      ],
    },
    {
      icon: FileText,
      title: 'Custom Product Labels',
      description:
        'Professional label design and printing services for product packaging. From concept to delivery, we handle all your labeling needs.',
      features: [
        'Graphic design support',
        'Various materials available',
        'Low minimum quantities',
        'Quick turnaround time',
      ],
    },
    {
      icon: Package,
      title: 'Packaging Solutions',
      description:
        'Custom printed pouches and packaging materials with flexible minimum order quantities. Perfect for FMCG, food, and pharmaceutical products.',
      features: [
        'Custom printing & design',
        'Multiple material options',
        'Low MOQ available',
        'Quality guaranteed',
      ],
    },
    {
      icon: Printer,
      title: 'Printed Pouches (Low MOQ)',
      description:
        'Stand-up pouches, flat pouches, and custom packaging with low minimum order quantities. Ideal for startups and small businesses.',
      features: [
        'Flexible order quantities',
        'Various sizes & styles',
        'Multiple finish options',
        'Competitive pricing',
      ],
    },
    {
      icon: Wrench,
      title: 'Technical Support',
      description:
        'Expert technical support and maintenance services for all printing equipment. We ensure your operations run smoothly.',
      features: [
        'Installation support',
        'Preventive maintenance',
        'Troubleshooting assistance',
        'Spare parts supply',
      ],
    },
    {
      icon: Users,
      title: 'Consultation & Training',
      description:
        'Industry-specific consultation to help you choose the right products and solutions. Comprehensive training for your team.',
      features: [
        'Needs assessment',
        'Product recommendations',
        'Operator training',
        'Best practices guidance',
      ],
    },
  ];

  const industries = [
    {
      name: 'Pharmaceutical Industry',
      solutions: [
        'GMP-compliant labeling',
        'Serialization solutions',
        'Temperature-resistant labels',
        'Regulatory compliance support',
      ],
    },
    {
      name: 'Food & FMCG',
      solutions: [
        'Food-grade labels',
        'Nutritional info printing',
        'Product packaging',
        'Batch tracking solutions',
      ],
    },
    {
      name: 'Logistics & Warehousing',
      solutions: [
        'Shipping labels',
        'Inventory management',
        'Pallet labeling',
        'Asset tracking',
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-accent text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Comprehensive printing and packaging solutions tailored to your business needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="text-sm flex items-start gap-2">
                          <span className="text-primary mt-1">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industry-Specific Solutions */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Industry-Wise Solutions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Customized solutions designed for specific industry requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">{industry.name}</h3>
                  <ul className="space-y-2">
                    {industry.solutions.map((solution, idx) => (
                      <li key={idx} className="text-sm flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">How We Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'Consultation', desc: 'Understand your requirements' },
                { step: '02', title: 'Solution Design', desc: 'Recommend best products' },
                { step: '03', title: 'Implementation', desc: 'Install & configure' },
                { step: '04', title: 'Support', desc: 'Ongoing assistance' },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
            Contact our team to discuss your requirements and get a customized solution
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" variant="secondary">
                Request Consultation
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
