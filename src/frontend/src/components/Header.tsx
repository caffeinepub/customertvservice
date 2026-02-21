import { Tv } from 'lucide-react';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-neon-blue/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-blue to-neon-cyan flex items-center justify-center neon-glow">
              <Tv className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-neon-cyan neon-text">Customer TV Service</h1>
              <p className="text-xs text-muted-foreground">Professional TV Repair</p>
            </div>
          </div>
          <a
            href="tel:8282825643"
            className="px-6 py-2 bg-neon-blue text-black font-semibold rounded-lg neon-glow hover:bg-neon-cyan transition-all duration-300 hover:scale-105"
          >
            Call Now
          </a>
        </div>
      </div>
    </header>
  );
}
