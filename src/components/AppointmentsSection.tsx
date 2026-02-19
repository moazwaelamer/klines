import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Check } from "lucide-react";

const AppointmentsSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", date: "", time: "", message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const update = (field: string, value: string) => setForm((p) => ({ ...p, [field]: value }));

  const inputClass = "w-full bg-transparent border-b border-border py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors duration-300";

  return (
    <section id="appointments" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-body text-xs uppercase tracking-[0.4em] text-muted-foreground mb-3">Get in Touch</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Book an Appointment
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-8 max-w-md">
              Schedule a visit to our showroom or request a consultation with our design experts. We'll help bring your vision to life.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-secondary flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="font-body text-sm font-medium text-foreground">Showroom Hours</p>
                  <p className="font-body text-xs text-muted-foreground">Mon - Sat: 10AM - 8PM</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-secondary flex items-center justify-center">
                  <Clock className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="font-body text-sm font-medium text-foreground">Response Time</p>
                  <p className="font-body text-xs text-muted-foreground">Within 24 hours</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full text-center py-20"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-6"
                  >
                    <Check className="w-8 h-8 text-accent-foreground" />
                  </motion.div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">Appointment Requested</h3>
                  <p className="font-body text-sm text-muted-foreground">We'll confirm your appointment within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <input required placeholder="Full Name *" value={form.name} onChange={(e) => update("name", e.target.value)} className={inputClass} />
                    <input required type="email" placeholder="Email *" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputClass} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <input required placeholder="Phone *" value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputClass} />
                    <input placeholder="Company (optional)" value={form.company} onChange={(e) => update("company", e.target.value)} className={inputClass} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="relative">
                      <input
                        required type="date" value={form.date}
                        onChange={(e) => update("date", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <select
                      required value={form.time}
                      onChange={(e) => update("time", e.target.value)}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="">Preferred Time</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="15:00">3:00 PM</option>
                      <option value="16:00">4:00 PM</option>
                      <option value="17:00">5:00 PM</option>
                    </select>
                  </div>
                  <textarea
                    placeholder="Your Message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    className={`${inputClass} resize-none`}
                  />
                  <button
                    type="submit"
                    className="w-full bg-foreground text-background py-4 font-body text-xs font-semibold uppercase tracking-[0.2em] hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
                  >
                    Request Appointment
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentsSection;
