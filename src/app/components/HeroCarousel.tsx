import { useState, useEffect } from 'react';
import Slider from 'react-slick';
import { Button } from '../../app/components/ui/button';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import advancedBarcodePrintingImage from '../../asset/6c8f4a7e3d3ceef3a51f2752765bb8cf3d02dac2.png';
import customPackagingImage from '../../asset/0fad5a26ebd9533863c5a14a8bc6289fa1e647fd.png';
import precisionScannerImage from '../../asset/48ab70a11ecef498fc0ccef4ff67fc44196e3942.png';
import premiumLabelsImage from '../../asset/e10cdeb27076940f0a081e4bf4d069a6ae537ab1.png';

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  primaryCta: {
    text: string;
    link: string;
  };
  secondaryCta: {
    text: string;
    link: string;
  };
}

const slides: Slide[] = [
  {
    id: 1,
    image: advancedBarcodePrintingImage,
    title: 'Advanced Barcode Printing Solutions',
    subtitle: 'Industrial-Grade Performance',
    description: 'High-speed thermal printers for manufacturing, logistics, and retail. Built for 24/7 operations.',
    primaryCta: {
      text: 'Explore Printers',
      link: '/products',
    },
    secondaryCta: {
      text: 'Get Quote',
      link: '/contact',
    },
  },
  {
    id: 2,
    image: precisionScannerImage,
    title: 'Precision Barcode Scanners',
    subtitle: 'Faster, Smarter, More Accurate',
    description: 'Wired & wireless scanners for warehouse, retail & inventory management. Industry-leading scan rates.',
    primaryCta: {
      text: 'View Scanners',
      link: '/products',
    },
    secondaryCta: {
      text: 'Contact Sales',
      link: '/contact',
    },
  },
  {
    id: 3,
    image: premiumLabelsImage,
    title: 'Premium Labels & Ribbons',
    subtitle: 'Quality That Lasts',
    description: 'Thermal transfer ribbons, adhesive labels, and tags for all printer models. Low MOQ available.',
    primaryCta: {
      text: 'Shop Consumables',
      link: '/products',
    },
    secondaryCta: {
      text: 'Download Catalog',
      link: '/contact',
    },
  },
  {
    id: 4,
    image: customPackagingImage,
    title: 'Custom Printed Packaging',
    subtitle: 'Stand Out. Make an Impact.',
    description: 'Pouches, boxes, and custom packaging for pharma, FMCG, cosmetics & more. Fast turnaround.',
    primaryCta: {
      text: 'View Packaging',
      link: '/services',
    },
    secondaryCta: {
      text: 'Request Sample',
      link: '/contact',
    },
  },
];

function NextArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-primary rounded-full p-3 md:p-4 shadow-lg transition-all hover:scale-110"
      aria-label="Next slide"
    >
      <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
    </button>
  );
}

function PrevArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-primary rounded-full p-3 md:p-4 shadow-lg transition-all hover:scale-110"
      aria-label="Previous slide"
    >
      <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
    </button>
  );
}

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    fade: true,
    cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    beforeChange: (current: number, next: number) => setCurrentSlide(next),
    appendDots: (dots: any) => (
      <div className="absolute bottom-6 md:bottom-8 w-full">
        <ul className="flex justify-center gap-2 m-0"> {dots} </ul>
      </div>
    ),
    customPaging: (i: number) => (
      <button
        className={`w-3 h-3 rounded-full transition-all duration-300 ${
          i === currentSlide
            ? 'bg-white w-8'
            : 'bg-white/50 hover:bg-white/75'
        }`}
        aria-label={`Go to slide ${i + 1}`}
      />
    ),
  };

  return (
    <div className="relative overflow-hidden bg-gray-900">
      <Slider {...settings}>
        {slides.map((slide) => (
          <div key={slide.id} className="relative">
            {/* Background Image with Overlay */}
            <div className="relative h-[500px] md:h-[600px] lg:h-[700px]">
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent z-10" />
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />

              {/* Content */}
              <div className="absolute inset-0 z-20 flex items-center">
                <div className="container mx-auto px-4 md:px-8">
                  <div className="max-w-2xl lg:max-w-3xl">
                    {/* Subtitle Badge */}
                    <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 text-primary px-4 py-2 rounded-full mb-4 md:mb-6 animate-[fadeInDown_0.6s_ease-out]">
                      <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                      <span className="text-sm md:text-base font-semibold tracking-wide">
                        {slide.subtitle}
                      </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight animate-[fadeInUp_0.8s_ease-out]">
                      {slide.title}
                    </h1>

                    {/* Description */}
                    <p className="text-base md:text-lg lg:text-xl text-white/90 mb-6 md:mb-8 leading-relaxed max-w-xl animate-[fadeInUp_1s_ease-out]">
                      {slide.description}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 animate-[fadeInUp_1.2s_ease-out]">
                      <Link to={slide.primaryCta.link}>
                        <Button
                          size="lg"
                          className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white shadow-xl hover:shadow-2xl transition-all duration-300 text-base md:text-lg px-6 md:px-8 py-5 md:py-6 group"
                        >
                          {slide.primaryCta.text}
                          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                      <Link to={slide.secondaryCta.link}>
                        <Button
                          size="lg"
                          variant="outline"
                          className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-primary transition-all duration-300 text-base md:text-lg px-6 md:px-8 py-5 md:py-6"
                        >
                          {slide.secondaryCta.text}
                        </Button>
                      </Link>
                    </div>

                    {/* Trust Indicators */}
                    <div className="mt-8 md:mt-12 flex flex-wrap items-center gap-4 md:gap-8 text-white/80 text-xs md:text-sm animate-[fadeIn_1.5s_ease-out]">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                          ✓
                        </div>
                        <span>Trusted by 500+ Companies</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                          ✓
                        </div>
                        <span>Pan-India Service</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                          ✓
                        </div>
                        <span>Low MOQ Available</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Additional Styling for Slick Dots */}
      <style>{`
        .slick-dots {
          position: static !important;
        }
        .slick-dots li {
          margin: 0 !important;
        }
        .slick-dots li button:before {
          content: '' !important;
        }
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}