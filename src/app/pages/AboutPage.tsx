import { useRef, useEffect, useState } from 'react';
import { Target, Eye, Award, Users, Zap, Shield, TrendingUp, MapPin, Phone, Mail, ChevronRight, Star } from 'lucide-react';
import { ImageWithFallback } from '../../app/components/figma/ImageWithFallback';
import { Link } from 'react-router-dom';

const factoryImg = "https://images.unsplash.com/photo-1583737097428-af53774819a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwcmludGluZyUyMGZhY3RvcnklMjBpbmR1c3RyaWFsJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NzI2MTU0NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080";
const teamImg = "https://images.unsplash.com/photo-1758518731457-5ef826b75b3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG9mZmljZSUyMGJ1c2luZXNzJTIwcHJvZmVzc2lvbmFsc3xlbnwxfHx8fDE3NzI1MjgxOTB8MA&ixlib=rb-4.1.0&q=80&w=1080";

function useCountUp(target: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatCard({ value, suffix, label, icon: Icon }: { value: number; suffix: string; label: string; icon: any }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(value, 1800, visible);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative group">
      <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 text-center">
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div className="text-3xl font-bold text-gray-900 mb-1">
          {count}{suffix}
        </div>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
      </div>
    </div>
  );
}

const values = [
  {
    icon: Award,
    title: 'Quality First',
    description: 'We never compromise on product quality and service excellence. Every product meets rigorous standards before reaching you.',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Users,
    title: 'Customer-Centric',
    description: 'Your success is our priority. We offer personalized solutions tailored to the unique requirements of each client.',
    color: 'from-teal-500 to-cyan-500',
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Staying ahead with the latest technology and trends to provide cutting-edge solutions that keep your business competitive.',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Shield,
    title: 'Reliability',
    description: 'Count on us for consistent supply, on-time delivery, and unwavering support whenever you need it most.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: TrendingUp,
    title: 'Growth Focused',
    description: 'We partner with your business for the long term — growing with you and adapting to your evolving needs.',
    color: 'from-green-500 to-teal-500',
  },
  {
    icon: Star,
    title: 'Trusted Partner',
    description: 'Over 500+ companies across India trust Sridha Print & Techno for their critical printing and packaging needs.',
    color: 'from-yellow-500 to-orange-500',
  },
];

const milestones = [
  { year: 'Day 1', title: 'Foundation', desc: 'Sridha Print & Techno was established in Vadodara, Gujarat with a vision to transform industrial printing.' },
  { year: 'Year 2', title: 'Product Expansion', desc: 'Expanded portfolio to include barcode scanners, thermal ribbons, and adhesive labels.' },
  { year: 'Year 4', title: 'Pan-India Reach', desc: 'Grew customer base to 200+ companies across Gujarat, Maharashtra, and Rajasthan.' },
  { year: 'Today', title: '500+ Clients Strong', desc: 'Serving 500+ manufacturers, FMCG brands, pharma companies, and logistics firms across India.' },
];

const industries = ['Manufacturing', 'FMCG', 'Pharma', 'Logistics', 'Retail', 'E-Commerce'];

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">

      {/* ── Hero ── */}
      <section className="relative min-h-[520px] flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <ImageWithFallback src={factoryImg} alt="Factory" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
        </div>

        {/* Decorative circles */}
        <div className="absolute top-10 right-1/4 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-accent/10 blur-3xl" />

        <div className="relative z-10 container mx-auto px-4 py-24">
          <div className="max-w-3xl">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-white/60 text-sm mb-6">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-primary">About Us</span>
            </div>

            <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 backdrop-blur-sm text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              Est. in Vadodara, Gujarat
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              We Make <span className="text-primary">Your Identity</span><br />
              Our Mission
            </h1>
            <p className="text-lg text-white/80 max-w-xl leading-relaxed">
              Sridha Print & Techno is India's trusted partner for barcode printers, scanners, labels, ribbons, and custom printed packaging solutions.
            </p>

            {/* Industry pills */}
            <div className="flex flex-wrap gap-2 mt-8">
              {industries.map((ind) => (
                <span key={ind} className="bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 px-3 py-1 rounded-full text-xs font-medium">
                  {ind}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-12 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <StatCard value={500} suffix="+" label="Happy Clients" icon={Users} />
            <StatCard value={10} suffix="+" label="Years Experience" icon={Award} />
            <StatCard value={1000} suffix="+" label="Products Delivered" icon={TrendingUp} />
            <StatCard value={28} suffix="+" label="States Served" icon={MapPin} />
          </div>
        </div>
      </section>

      {/* ── Who We Are ── */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image collage */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback src={teamImg} alt="Our team" className="w-full h-[420px] object-cover" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-primary text-white rounded-2xl p-5 shadow-2xl">
                <div className="text-3xl font-bold">10+</div>
                <div className="text-xs text-white/80 font-medium">Years of Trust</div>
              </div>
              {/* Accent dot grid */}
              <div className="absolute -top-4 -left-4 w-24 h-24 grid grid-cols-4 gap-1 opacity-30">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 bg-primary rounded-full" />
                ))}
              </div>
            </div>

            {/* Text */}
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                <span className="w-2 h-2 bg-primary rounded-full" />
                Our Story
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Building Businesses with<br />
                <span className="text-primary">Precision & Trust</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Sridha Print & Techno is a leading provider of printing and packaging solutions based in <strong className="text-gray-800">Vadodara, Gujarat</strong>. We specialize in barcode printers, barcode scanners, labels, ribbons, and custom printed packaging materials.
                </p>
                <p>
                  With years of industry experience, we understand the unique needs of manufacturers, FMCG brands, pharmaceutical companies, and logistics firms across India. Our commitment to quality and customer satisfaction has made us a trusted partner for businesses of all sizes.
                </p>
                <p>
                  We offer comprehensive solutions — from hardware like printers and scanners to consumables and custom packaging — all backed by expert technical support and competitive pricing.
                </p>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link to="/products">
                  <button className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-primary/30 flex items-center gap-2">
                    Explore Products <ChevronRight className="h-4 w-4" />
                  </button>
                </Link>
                <Link to="/contact">
                  <button className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2">
                    Contact Us <ChevronRight className="h-4 w-4" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Philosophy Banner ── */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#006064] via-primary to-[#0097A7]" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full"
            style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}
          />
        </div>
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-black/10 blur-2xl" />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="text-6xl mb-6 opacity-60">"</div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              We Make Your Identity
            </h2>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
              This philosophy drives everything we do. Your products need clear, professional identification — and we provide the tools and materials to make that happen. Whether it's barcode labels, custom packaging, or industrial printers, we help you stand out in the market.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              {['Barcode Labels', 'Custom Packaging', 'Industrial Printers', 'Thermal Ribbons', 'Barcode Scanners'].map((tag) => (
                <span key={tag} className="bg-white/15 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full text-sm font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <span className="w-2 h-2 bg-primary rounded-full" />
              What Drives Us
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Mission & Vision</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Mission */}
            <div className="relative bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-500" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-[#0097A7] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/30">
                  <Target className="h-7 w-7 text-white" />
                </div>
                <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Our Mission</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Empowering Businesses</h3>
                <p className="text-gray-600 leading-relaxed">
                  To empower businesses with high-quality printing and packaging solutions that enhance operational efficiency and brand identity. We strive to be the go-to partner for all printing and labeling needs across industries.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="relative bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-500" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-gradient-to-br from-accent to-orange-400 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-accent/30">
                  <Eye className="h-7 w-7 text-white" />
                </div>
                <div className="text-xs font-bold text-accent uppercase tracking-widest mb-2">Our Vision</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">India's #1 Choice</h3>
                <p className="text-gray-600 leading-relaxed">
                  To be the most trusted and innovative printing & packaging solutions provider in India, known for our commitment to quality, customer service, and technological advancement in every product we deliver.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Our DNA
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Core Values</h2>
            <p className="text-gray-500 max-w-xl mx-auto">The principles that guide every decision we make and every product we deliver.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-5 shadow-md`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Journey / Timeline ── */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Our Journey
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Milestones</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/40 to-transparent -translate-x-1/2" />

              <div className="space-y-10">
                {milestones.map((m, i) => (
                  <div key={i} className={`relative flex items-start gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Content */}
                    <div className={`ml-16 md:ml-0 md:w-5/12 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                      <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                        <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">{m.year}</div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{m.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">{m.desc}</p>
                      </div>
                    </div>

                    {/* Dot */}
                    <div className="absolute left-6 md:left-1/2 top-6 w-4 h-4 bg-primary rounded-full border-4 border-white shadow-md -translate-x-1/2 z-10" />

                    {/* Spacer */}
                    <div className="hidden md:block md:w-5/12" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Location ── */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Find Us
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Location</h2>
          </div>

          <div className="max-w-6xl mx-auto bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100">
            <div className="grid md:grid-cols-2">
              {/* Map */}
              <div className="h-72 md:h-auto min-h-[360px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29547.445719286634!2d73.17089687431645!3d22.299405099999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc5e5d4c1e5b1%3A0x5d6c1a8c9a2d9b3f!2sVadodara%2C%20Gujarat%2C%20India!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sridha Print & Techno Location - Vadodara"
                />
              </div>

              {/* Info */}
              <div className="p-10 flex flex-col justify-center">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Vadodara, Gujarat</h3>
                <p className="text-gray-500 leading-relaxed mb-8">
                  Strategically located in Vadodara, we serve clients across Gujarat and the entire Indian market with fast delivery and on-site support.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Address</div>
                      <div className="text-sm text-gray-700 font-medium">123 Industrial Area, Vadodara, Gujarat 390001</div>
                    </div>
                  </div>

                  <a href="tel:+919876543210" className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Phone</div>
                      <div className="text-sm text-primary hover:underline font-medium">+91 98765 43210</div>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Service Area</div>
                      <div className="text-sm text-gray-700 font-medium">Pan India — All 28 States</div>
                    </div>
                  </div>
                </div>

                <Link to="/contact" className="mt-8">
                  <button className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2">
                    Get in Touch <ChevronRight className="h-4 w-4" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Work with Us?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Join 500+ businesses across India that trust Sridha Print & Techno for their printing and packaging needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products">
              <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-primary/30">
                Browse Products
              </button>
            </Link>
            <Link to="/contact">
              <button className="border border-gray-600 hover:border-white text-gray-300 hover:text-white px-8 py-3 rounded-xl font-semibold transition-all">
                Request a Quote
              </button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
