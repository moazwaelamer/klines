import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
    headline: "Crafting Spaces,\nDefining Elegance",
    sub: "Premium manufacturing for modern living",
  },
  {
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=80",
    headline: "Where Precision\nMeets Design",
    sub: "Industrial excellence since 2005",
  },
  {
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80",
    headline: "Built for\nModern Life",
    sub: "Kitchens, wardrobes, doors & more",
  },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-foreground/50" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <p className="font-body text-xs uppercase tracking-[0.4em] text-primary-foreground/70 mb-6">
                {slide.sub}
              </p>
              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold text-primary-foreground leading-[0.95] whitespace-pre-line">
                {slide.headline}
              </h1>
              <div className="flex flex-wrap gap-4 mt-12">
                <button
                  onClick={() => document.querySelector("#categories")?.scrollIntoView({ behavior: "smooth" })}
                  className="group flex items-center gap-3 bg-accent text-accent-foreground px-8 py-4 font-body text-xs font-semibold uppercase tracking-[0.15em] hover:bg-accent/90 transition-all duration-300"
                >
                  Explore Products
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => document.querySelector("#appointments")?.scrollIntoView({ behavior: "smooth" })}
                  className="flex items-center gap-3 border border-primary-foreground/30 text-primary-foreground px-8 py-4 font-body text-xs font-semibold uppercase tracking-[0.15em] hover:bg-primary-foreground/10 transition-all duration-300"
                >
                  Book Appointment
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-6">
        <button onClick={() => setCurrent((p) => (p - 1 + slides.length) % slides.length)} className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-[2px] transition-all duration-500 ${
                i === current ? "w-10 bg-accent" : "w-5 bg-primary-foreground/30"
              }`}
            />
          ))}
        </div>
        <button onClick={() => setCurrent((p) => (p + 1) % slides.length)} className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
