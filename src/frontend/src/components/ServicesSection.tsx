import { Monitor, Volume2, Wifi, Zap, Radio, Settings } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Screen Repair',
    description: 'Cracked, broken, or damaged screens repaired or replaced for all TV models.',
  },
  {
    icon: Volume2,
    title: 'Audio Issues',
    description: 'No sound, distorted audio, or speaker problems diagnosed and fixed.',
  },
  {
    icon: Wifi,
    title: 'Connectivity Problems',
    description: 'HDMI, WiFi, Bluetooth, and other connection issues resolved quickly.',
  },
  {
    icon: Zap,
    title: 'Power Issues',
    description: 'TV won\'t turn on, power cycling, or electrical problems repaired.',
  },
  {
    icon: Radio,
    title: 'Remote Control',
    description: 'Remote not working, pairing issues, or replacement remotes available.',
  },
  {
    icon: Settings,
    title: 'Smart TV Setup',
    description: 'Installation, configuration, and troubleshooting for smart TV features.',
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-neon-cyan neon-text">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive TV repair solutions for all your television problems
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative p-6 bg-card/50 backdrop-blur-sm border border-neon-blue/20 rounded-xl hover:border-neon-cyan/50 transition-all duration-300 hover:scale-105 service-card"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-neon-cyan/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-neon-blue/20 to-neon-cyan/20 flex items-center justify-center mb-4 group-hover:neon-glow transition-all duration-300">
                    <Icon className="w-7 h-7 text-neon-cyan" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-neon-cyan transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
