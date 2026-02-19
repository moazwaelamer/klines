import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { partners } from "@/data/products";

const CollaborationsSection = () => {
  const [activePartner, setActivePartner] = useState<string | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const partner = partners.find((p) => p.id === activePartner);

  return (
    <section id="collaborations" className="py-24 lg:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-body text-xs uppercase tracking-[0.4em] text-muted-foreground mb-3">Trusted Partners</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground">
            Our Collaborations
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {partners.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              onClick={() => { setActivePartner(p.id); setGalleryIndex(0); }}
              className="group cursor-pointer bg-background p-8 flex flex-col items-center text-center hover:shadow-lg transition-all duration-500 border border-transparent hover:border-border"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden mb-4 bg-muted">
                <img src={p.logo} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="font-display text-lg font-medium text-foreground">{p.name}</h3>
              <p className="font-body text-xs text-muted-foreground mt-1 uppercase tracking-widest">View Projects</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Gallery modal */}
      <AnimatePresence>
        {partner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/70 backdrop-blur-sm p-4"
            onClick={() => setActivePartner(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-background max-w-4xl w-full p-6 lg:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-display text-2xl font-bold text-foreground">{partner.name}</h3>
                <button onClick={() => setActivePartner(null)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="relative aspect-video bg-muted overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={galleryIndex}
                    src={partner.gallery[galleryIndex]}
                    alt={`${partner.name} project`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <button
                  onClick={() => setGalleryIndex((p) => (p - 1 + partner.gallery.length) % partner.gallery.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 p-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setGalleryIndex((p) => (p + 1) % partner.gallery.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 p-2"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="flex gap-3 mt-4">
                {partner.gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setGalleryIndex(i)}
                    className={`w-20 h-14 overflow-hidden border-2 transition-colors ${i === galleryIndex ? "border-accent" : "border-transparent"}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CollaborationsSection;
