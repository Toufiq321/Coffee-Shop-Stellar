import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
              {/* landing page about section barista pouring coffee */}
              <img
                src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=1000&q=80"
                alt="Barista preparing coffee"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative background shape */}
            <div className="absolute -top-10 -left-10 w-full h-full border-2 border-accent rounded-3xl z-0" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-display text-foreground mb-6">
              A Symphony in <br />
              <span className="italic text-primary">Every Cup.</span>
            </h2>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                Founded on a simple belief: coffee is more than a beverage; it's a momentary escape, a daily ritual, and a catalyst for connection. We source our beans directly from sustainable farms across the globe.
              </p>
              <p>
                Our master roasters treat every batch with uncompromising precision, ensuring the unique characteristics of each origin shine through. From crop to cup, we are dedicated to excellence.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-display text-3xl text-foreground mb-2">Fair</h4>
                <p className="text-sm text-muted-foreground">Direct trade partnerships</p>
              </div>
              <div>
                <h4 className="font-display text-3xl text-foreground mb-2">Fresh</h4>
                <p className="text-sm text-muted-foreground">Roasted in-house daily</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
