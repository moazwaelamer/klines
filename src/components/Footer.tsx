import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Categories", href: "#categories" },
  { label: "Collaborations", href: "#collaborations" },
  { label: "Appointments", href: "#appointments" },
  { label: "Order Online", href: "#order" },
];

const Footer = () => {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="contact" className="bg-foreground text-primary-foreground border-t border-primary-foreground/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
        >
          {/* Brand */}
          <div>
            <span className="font-display text-2xl font-bold tracking-wider">KLINES</span>
            <p className="font-body text-sm text-primary-foreground/60 mt-4 leading-relaxed">
              Premium manufacturing for modern spaces. Quality craftsmanship, timeless design.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-xs uppercase tracking-[0.3em] text-primary-foreground/40 mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="font-body text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs uppercase tracking-[0.3em] text-primary-foreground/40 mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent" />
                <span className="font-body text-sm text-primary-foreground/70">+20 123 456 7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent" />
                <span className="font-body text-sm text-primary-foreground/70">info@klines.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent mt-0.5" />
                <span className="font-body text-sm text-primary-foreground/70">Cairo, Egypt</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-body text-xs uppercase tracking-[0.3em] text-primary-foreground/40 mb-6">Follow Us</h4>
            <div className="flex gap-4">
              {["Facebook", "Instagram", "LinkedIn"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-10 h-10 border border-primary-foreground/20 flex items-center justify-center font-body text-xs text-primary-foreground/60 hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300"
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Copyright Bottom Bar - الجزء المطلوب */}
      <div className="border-t border-primary-foreground/10 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-body text-[10px] uppercase tracking-[0.2em] text-primary-foreground/40 order-2 md:order-1">
            © 2026 KLINES. ALL RIGHTS RESERVED.
          </p>

          <div className="font-body text-[10px] uppercase tracking-[0.2em] text-primary-foreground/40 order-1 md:order-2">
            POWERED BY{" "}
            <a 
              href="https://aztec-eg.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-foreground/80 hover:text-accent transition-colors font-bold underline underline-offset-4"
            >
              AZ TEC
            </a>
          </div>

          <p className="font-body text-[10px] uppercase tracking-[0.2em] text-primary-foreground/40 order-3 italic">
            DESIGNED WITH PRECISION
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;