import { Cpu } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5 relative z-20 bg-primary/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 text-xl font-display font-bold tracking-tighter text-text-primary">
          <Cpu className="text-highlight" size={24} />
          AI<span className="text-highlight">PORTFOLIO</span>
        </div>
        
        <p className="text-sm text-text-secondary">
          © {new Date().getFullYear()} Neural Network Portfolio. All systems operational.
        </p>
        
        <div className="flex items-center gap-6 text-sm font-medium text-text-secondary">
          <a href="#" className="hover:text-highlight transition-colors">Twitter</a>
          <a href="#" className="hover:text-highlight transition-colors">GitHub</a>
          <a href="#" className="hover:text-highlight transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

