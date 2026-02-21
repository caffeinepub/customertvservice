import { Phone, MapPin, Clock } from 'lucide-react';

export function ContactSection() {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative p-8 md:p-12 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm border border-neon-blue/30 rounded-2xl overflow-hidden">
            {/* Background Glow Effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-cyan/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="text-center mb-8">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-neon-cyan neon-text">
                  Get Your TV Fixed Today
                </h2>
                <p className="text-lg text-muted-foreground">
                  Call us now for a free estimate and fast, professional service
                </p>
              </div>

              {/* Phone Number CTA */}
              <div className="flex justify-center mb-8">
                <a
                  href="tel:8282825643"
                  className="inline-flex items-center gap-4 px-10 py-5 bg-gradient-to-r from-neon-blue to-neon-cyan text-black text-2xl md:text-3xl font-bold rounded-xl neon-glow-strong hover:scale-105 transition-all duration-300"
                >
                  <Phone className="w-8 h-8" />
                  <span>828-282-5643</span>
                </a>
              </div>

              {/* Contact Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <div className="flex flex-col items-center text-center p-4">
                  <div className="w-12 h-12 rounded-lg bg-neon-blue/20 flex items-center justify-center mb-3">
                    <Phone className="w-6 h-6 text-neon-cyan" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                  <a href="tel:8282825643" className="text-muted-foreground hover:text-neon-cyan transition-colors">
                    828-282-5643
                  </a>
                </div>

                <div className="flex flex-col items-center text-center p-4">
                  <div className="w-12 h-12 rounded-lg bg-neon-blue/20 flex items-center justify-center mb-3">
                    <Clock className="w-6 h-6 text-neon-cyan" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">Hours</h3>
                  <p className="text-muted-foreground">Mon-Sat: 8AM-8PM</p>
                  <p className="text-muted-foreground">Sun: 10AM-6PM</p>
                </div>

                <div className="flex flex-col items-center text-center p-4">
                  <div className="w-12 h-12 rounded-lg bg-neon-blue/20 flex items-center justify-center mb-3">
                    <MapPin className="w-6 h-6 text-neon-cyan" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">Service Area</h3>
                  <p className="text-muted-foreground">Local & Surrounding Areas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
