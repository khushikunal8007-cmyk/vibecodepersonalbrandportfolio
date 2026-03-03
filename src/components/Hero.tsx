import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Twitter, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center section-padding pt-32 pb-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 lg:order-1 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-highlight/10 border border-highlight/20 text-highlight text-sm font-medium mb-6 backdrop-blur-sm"
          >
            <Sparkles size={14} className="animate-pulse" />
            AI-Driven Digital Architect
          </motion.div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight mb-6 leading-[1.1] text-text-primary">
            Building the <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-highlight">Future</span> of Intelligence.
          </h1>
          
          <p className="text-base sm:text-lg text-text-secondary mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            I specialize in crafting high-performance, AI-integrated web applications 
            that bridge the gap between human intuition and machine intelligence.
          </p>
          
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center gap-2"
            >
              Explore Systems <ArrowRight size={18} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 glass rounded-[12px] font-semibold text-text-primary hover:bg-white/10 transition-all"
            >
              Initialize Contact
            </motion.a>
          </div>
          
          <div className="flex items-center justify-center lg:justify-start gap-6 text-text-secondary">
            <a href="#" className="hover:text-highlight transition-colors"><Github size={24} /></a>
            <a href="#" className="hover:text-highlight transition-colors"><Linkedin size={24} /></a>
            <a href="#" className="hover:text-highlight transition-colors"><Twitter size={24} /></a>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="order-1 lg:order-2 relative"
        >
          <div className="relative z-10 rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden border border-highlight/30 shadow-[0_0_50px_rgba(34,211,238,0.2)] group max-w-[500px] mx-auto lg:max-w-none">
            <img 
              src="https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&q=80&w=800&h=1000" 
              alt="AI Robot" 
              className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
            
            {/* Holographic Overlays */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-6 right-6 lg:top-10 lg:right-10 glass p-3 lg:p-4 rounded-xl border-highlight/40 scale-75 lg:scale-100"
            >
              <div className="text-[10px] font-mono text-highlight mb-1">SYSTEM_STATUS</div>
              <div className="text-xs font-bold text-text-primary">OPTIMIZED_100%</div>
            </motion.div>
          </div>
          
          {/* Decorative Glows */}
          <div className="absolute -top-10 -right-10 w-32 h-32 lg:w-40 lg:h-40 bg-accent/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 lg:w-60 lg:h-60 bg-highlight/20 rounded-full blur-3xl animate-pulse delay-700" />
        </motion.div>
      </div>
    </section>
  );
}

