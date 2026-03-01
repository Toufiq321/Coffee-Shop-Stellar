import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* landing page hero cozy coffee shop interior pouring latte art */}
        <img
          src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1920&q=80"
          alt="Coffee shop interior"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/30" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-accent font-semibold tracking-widest uppercase text-sm mb-4 block">
              Established 2024
            </span>
            <h1 className="text-5xl md:text-7xl font-display text-foreground leading-[1.1] mb-6 text-balance">
              Artisan Coffee, <br />
              <span className="italic text-primary">Crafted with Passion.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 text-balance max-w-lg leading-relaxed">
              Experience the perfect blend of ethically sourced beans and masterful roasting. 
              Your daily ritual elevated in a space designed for connection.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a
                href="#menu"
                className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium flex items-center gap-2 hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1"
              >
                Explore Menu
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#about"
                className="px-8 py-4 bg-transparent border-2 border-primary text-primary rounded-full font-medium hover:bg-primary/5 transition-all"
              >
                Our Story
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative element */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground rotate-90 translate-y-12">
          Scroll
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-muted-foreground/0 via-muted-foreground to-muted-foreground/0 mt-12 animate-pulse" />
      </motion.div>
    </section>
  );
}
