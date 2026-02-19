import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Eye, ArrowLeft } from "lucide-react"; // ضفنا سهم الرجوع
import { categories, products, type Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ItemDetailModal from "@/components/ItemDetailModal";

const CategoriesSection = () => {
  // الحالة الافتراضية "all" عشان نعرض الكاتيجوريز نفسها الأول
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { addItem } = useCart();

  // تصفية المنتجات بناءً على الكاتيجوري المختار
  const filteredProducts = useMemo(
    () => products.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <section id="categories" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex justify-between items-end"
        >
          <div>
            <p className="font-body text-xs uppercase tracking-[0.4em] text-muted-foreground mb-3">Our Collection</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground">
              {activeCategory === "all" ? "Categories" : categories.find(c => c.id === activeCategory)?.name}
            </h2>
          </div>

          {/* زرار الرجوع بيظهر بس لما نكون جوه كاتيجوري */}
          {activeCategory !== "all" && (
            <button 
              onClick={() => setActiveCategory("all")}
              className="flex items-center gap-2 text-sm uppercase tracking-widest hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Categories
            </button>
          )}
        </motion.div>

        <AnimatePresence mode="wait">
          {activeCategory === "all" ? (
            /* --- الحالة الأولى: عرض الكاتيجوريز كـ Grid --- */
            <motion.div 
              key="categories-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
             className="
  flex gap-4 overflow-x-auto pb-4
  md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible
"

            >
              {categories.map((cat) => (
                <div 
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                 className="
  group relative
  min-w-[80%] sm:min-w-[60%] md:min-w-0
  h-[260px] md:h-[400px]
  overflow-hidden cursor-pointer bg-secondary
"

                >
                  <img 
                    src={cat.image} 
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <h3 className="font-display text-2xl md:text-3xl font-bold mb-1">
{cat.name}</h3>
                    <p className="text-xs uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity">View Products</p>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            /* --- الحالة الثانية: عرض منتجات الكاتيجوري اللي اخترناه --- */
            <motion.div 
              key="products-grid"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredProducts.map((product) => (
                <motion.div key={product.id} layout className="group cursor-pointer">
                  <div className="relative overflow-hidden bg-secondary aspect-[3/4]">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800"; // صورة احتياطية لو اللينك باظ
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity bg-foreground/20">
                      <button onClick={() => setSelectedProduct(product)} className="bg-background p-3 hover:bg-accent"><Eye className="w-4 h-4" /></button>
                      <button onClick={() => addItem(product)} className="bg-background p-3 hover:bg-accent"><ShoppingBag className="w-4 h-4" /></button>
                    </div>
                  </div>
                  <div className="pt-4" onClick={() => setSelectedProduct(product)}>
                    <h3 className="font-display text-lg font-medium">{product.name}</h3>
                    <p className="font-body text-sm text-muted-foreground">{product.price.toLocaleString()} EGP</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {selectedProduct && (
        <ItemDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </section>
  );
};

export default CategoriesSection;