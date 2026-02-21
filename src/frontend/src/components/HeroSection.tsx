import { Phone, Wrench, Clock } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/assets/generated/hero-bg.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/80 to-background"></div>
      </div>

      {/* Animated Grid Overlay */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-grid-pattern"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <img 
                src="/assets/generated/logo.dim_256x256.png" 
                alt="Customer TV Service Logo" 
                className="w-32 h-32 rounded-2xl neon-glow-strong"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-cyan/20 animate-pulse"></div>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-neon-cyan neon-text-strong">
            Customer TV Service
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-4">
            Expert TV Repair & Maintenance
          </p>
          
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Professional television repair services for all brands and models. 
            Fast, reliable, and affordable solutions for your TV problems.
          </p>

          {/* CTA Button */}
          <a
            href="tel:8282825643"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-cyan text-black text-xl font-bold rounded-xl neon-glow-strong hover:scale-105 transition-all duration-300 mb-12"
          >
            <Phone className="w-6 h-6" />
            <span>828-282-5643</span>
          </a>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <div className="flex items-center gap-2 px-6 py-3 bg-card/50 backdrop-blur-sm border border-neon-blue/30 rounded-full">
              <Wrench className="w-5 h-5 text-neon-cyan" />
              <span className="text-sm font-medium text-gray-300">All Brands</span>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 bg-card/50 backdrop-blur-sm border border-neon-blue/30 rounded-full">
              <Clock className="w-5 h-5 text-neon-cyan" />
              <span className="text-sm font-medium text-gray-300">Same Day Service</span>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 bg-card/50 backdrop-blur-sm border border-neon-blue/30 rounded-full">
              <Phone className="w-5 h-5 text-neon-cyan" />
              <span className="text-sm font-medium text-gray-300">Free Estimates</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-0"></div>
    </section>
  );
}
