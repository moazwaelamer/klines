import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface Props {
  product: Product;
  onClose: () => void;
}

const ItemDetailModal = ({ product, onClose }: Props) => {
  const [imgIndex, setImgIndex] = useState(0);
  const { addItem } = useCart();

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4 }}
          className="bg-background max-w-5xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 lg:grid-cols-2"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Image gallery */}
          <div className="relative aspect-square bg-secondary overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={imgIndex}
                src={product.images[imgIndex]}
                alt={product.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            {product.images.length > 1 && (
              <>
                <button
                  onClick={() => setImgIndex((p) => (p - 1 + product.images.length) % product.images.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 p-2 hover:bg-background transition-colors"
                >
                  <ChevronLeft className="w-4 h-4 text-foreground" />
                </button>
                <button
                  onClick={() => setImgIndex((p) => (p + 1) % product.images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 p-2 hover:bg-background transition-colors"
                >
                  <ChevronRight className="w-4 h-4 text-foreground" />
                </button>
              </>
            )}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {product.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setImgIndex(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${i === imgIndex ? "bg-accent" : "bg-foreground/30"}`}
                />
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="p-8 lg:p-12 flex flex-col justify-center relative">
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <p className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
              {product.category}
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {product.name}
            </h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">
              {product.description}
            </p>
            <div className="mb-6">
              <p className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Specifications</p>
              <ul className="space-y-2">
                {product.specs.map((spec) => (
                  <li key={spec} className="font-body text-sm text-foreground flex items-center gap-2">
                    <span className="w-1 h-1 bg-accent rounded-full" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-between mt-auto pt-6 border-t border-border">
              <span className="font-display text-2xl font-bold text-foreground">
                {product.price.toLocaleString()} EGP
              </span>
              <button
                onClick={() => { addItem(product); onClose(); }}
                className="flex items-center gap-2 bg-foreground text-background px-6 py-3 font-body text-xs font-semibold uppercase tracking-[0.15em] hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ItemDetailModal;
