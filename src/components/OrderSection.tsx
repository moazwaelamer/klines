import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, X, CreditCard, Check, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

const OrderSection = () => {
  const { items, updateQuantity, removeItem, totalPrice, clearCart, totalItems } = useCart();
  const [step, setStep] = useState<1 | 2 | 3>(1); // cart, info, payment
  const [orderComplete, setOrderComplete] = useState(false);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderComplete(true);
    clearCart();
  };

  const inputClass = "w-full bg-transparent border border-border px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors";

  if (orderComplete) {
    return (
      <section id="order" className="py-24 lg:py-32 bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg mx-auto text-center px-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-8 h-8 text-accent-foreground" />
          </motion.div>
          <h2 className="font-display text-3xl font-bold text-foreground mb-3">Order Confirmed</h2>
          <p className="font-body text-sm text-muted-foreground">Thank you! Your order has been placed successfully.</p>
          <button
            onClick={() => { setOrderComplete(false); setStep(1); }}
            className="mt-8 font-body text-xs uppercase tracking-widest text-accent hover:text-foreground transition-colors"
          >
            Continue Shopping
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="order" className="py-24 lg:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-body text-xs uppercase tracking-[0.4em] text-muted-foreground mb-3">Shopping</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground">Order Online</h2>
        </motion.div>

        {/* Steps indicator */}
        <div className="flex items-center gap-4 mb-12 max-w-lg">
          {["Cart", "Information", "Payment"].map((label, i) => (
            <div key={label} className="flex items-center gap-3 flex-1">
              <div className={`w-8 h-8 flex items-center justify-center text-xs font-bold font-body transition-colors ${step > i ? "bg-accent text-accent-foreground" : step === i + 1 ? "bg-foreground text-background" : "bg-muted text-muted-foreground"}`}>
                {i + 1}
              </div>
              <span className="font-body text-xs uppercase tracking-wider text-muted-foreground hidden sm:block">{label}</span>
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="cart" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }}>
              {items.length === 0 ? (
                <div className="text-center py-20">
                  <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="font-body text-muted-foreground">Your cart is empty.</p>
                  <p className="font-body text-xs text-muted-foreground mt-1">Browse our categories to add products.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  <div className="lg:col-span-2 space-y-4">
                    {items.map((item) => (
                      <div key={item.product.id} className="flex gap-4 bg-background p-4 border border-border">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-24 h-24 object-cover bg-muted" />
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h4 className="font-display text-base font-medium text-foreground">{item.product.name}</h4>
                            <p className="font-body text-xs text-muted-foreground">{item.product.price.toLocaleString()} EGP</p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-7 h-7 border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors">
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-body text-sm w-6 text-center">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="w-7 h-7 border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors">
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button onClick={() => removeItem(item.product.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-background p-6 border border-border h-fit">
                    <h3 className="font-display text-lg font-bold text-foreground mb-6">Order Summary</h3>
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between font-body text-sm">
                        <span className="text-muted-foreground">Items ({totalItems})</span>
                        <span className="text-foreground">{totalPrice.toLocaleString()} EGP</span>
                      </div>
                      <div className="flex justify-between font-body text-sm">
                        <span className="text-muted-foreground">Shipping</span>
                        <span className="text-foreground">Free</span>
                      </div>
                      <div className="border-t border-border pt-3 flex justify-between font-body font-bold">
                        <span className="text-foreground">Total</span>
                        <span className="text-foreground">{totalPrice.toLocaleString()} EGP</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setStep(2)}
                      className="w-full flex items-center justify-center gap-2 bg-foreground text-background py-3.5 font-body text-xs font-semibold uppercase tracking-[0.15em] hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      Checkout <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="info" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="max-w-2xl">
              <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input required placeholder="First Name *" className={inputClass} />
                  <input required placeholder="Last Name *" className={inputClass} />
                </div>
                <input required type="email" placeholder="Email *" className={inputClass} />
                <input required placeholder="Address *" className={inputClass} />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input required placeholder="City *" className={inputClass} />
                  <input placeholder="State" className={inputClass} />
                  <input required placeholder="Zip Code *" className={inputClass} />
                </div>
                <input required placeholder="Phone *" className={inputClass} />
                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setStep(1)} className="font-body text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
                    ← Back
                  </button>
                  <button type="submit" className="flex-1 bg-foreground text-background py-3.5 font-body text-xs font-semibold uppercase tracking-[0.15em] hover:bg-accent hover:text-accent-foreground transition-colors">
                    Continue to Payment
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="payment" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="max-w-2xl">
              <form onSubmit={handlePlaceOrder} className="space-y-4">
                <div className="flex items-center gap-3 mb-6 p-4 bg-background border border-border">
                  <CreditCard className="w-5 h-5 text-accent" />
                  <span className="font-body text-sm font-medium text-foreground">Credit / Debit Card</span>
                </div>
                <input required placeholder="Card Number" maxLength={19} className={inputClass} />
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="MM / YY" maxLength={5} className={inputClass} />
                  <input required placeholder="CVC" maxLength={4} className={inputClass} />
                </div>
                <input required placeholder="Name on Card" className={inputClass} />
                <div className="bg-background border border-border p-4 mt-6">
                  <div className="flex justify-between font-body text-sm mb-2">
                    <span className="text-muted-foreground">Total</span>
                    <span className="font-bold text-foreground">{totalPrice.toLocaleString()} EGP</span>
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setStep(2)} className="font-body text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
                    ← Back
                  </button>
                  <button type="submit" className="flex-1 bg-accent text-accent-foreground py-3.5 font-body text-xs font-semibold uppercase tracking-[0.15em] hover:bg-foreground hover:text-background transition-colors">
                    Place Order
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default OrderSection;
