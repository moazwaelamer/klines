import { useCallback, useState } from "react";
import { Calendar, ArrowRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const events = [
  {
    id: "evt-1",
    title: "PlayStation Masterclass",
    date: "Mar 15, 2026",
    time: "06:00 PM",
    category: "Course",
    price: 300,
    description:
      "Learn advanced techniques from pro gamers. 3-hour intensive workshop.",
  },
  {
    id: "evt-2",
    title: "Weekend Tournament",
    date: "Mar 22, 2026",
    time: "04:00 PM",
    category: "Tournament",
    price: 500,
    description:
      "32-player bracket. Winner takes home a brand new PS5 Pro.",
  },
  {
    id: "evt-3",
    title: "FIFA Pro Night",
    date: "Apr 5, 2026",
    time: "08:00 PM",
    category: "Tournament",
    price: 400,
    description:
      "Competitive FIFA night with prizes and pro rules.",
  },
];

interface EventData {
  id: string;
  title: string;
  date: string;
  time: string;
  category: string;
  price: number;
  description: string;
}

const EventsSection = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeEvent, setActiveEvent] = useState<EventData | null>(null);

  const resetStates = useCallback(() => {
    setActiveEvent(null);
    setHoveredId(null);
  }, []);

  const handleBookNow = useCallback(
    (event: EventData) => {
      window.dispatchEvent(
        new CustomEvent("BOOK_EVENT", {
          detail: {
            id: event.id,
            name: event.title,
            price: event.price,
            isEvent: true,
            step: 4,
          },
        })
      );

      resetStates();

      setTimeout(() => {
        document
          .getElementById("booking")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    },
    [resetStates]
  );

  return (
    <section
      id="events"
      className="relative py-20 md:py-32 bg-background overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-8xl italic tracking-tighter uppercase text-foreground">
            UPCO<span className="text-primary">MING</span> EVENTS
          </h2>
          <p className="text-muted-foreground text-xs tracking-[0.5em] uppercase mt-4 font-bold">
            Exclusive workshops and tournaments
          </p>
        </motion.div>

        {/* Active Event Details */}
        <AnimatePresence mode="wait">
          {activeEvent && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mb-20 bg-card border border-border rounded-[2.5rem] p-8 md:p-12 max-w-4xl mx-auto"
            >
              <span className="px-4 py-1 bg-primary text-primary-foreground text-xs font-black uppercase rounded-full">
                {activeEvent.category}
              </span>

              <h3 className="font-display text-4xl md:text-5xl italic uppercase mt-6 mb-4 text-foreground">
                {activeEvent.title}
              </h3>

              <div className="flex items-center gap-3 text-muted-foreground text-sm mb-6">
                <Calendar className="w-5 h-5 text-primary" />
                {activeEvent.date} • {activeEvent.time}
              </div>

              <p className="text-lg leading-relaxed mb-10 text-foreground/80">
                {activeEvent.description}
              </p>

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <span className="text-3xl font-black italic text-muted-foreground">
                  {activeEvent.price} EGP
                </span>

                <button
                  onClick={() => handleBookNow(activeEvent)}
                  className="bg-primary text-primary-foreground px-10 py-4 font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-transform"
                >
                  Checkout Now
                </button>
              </div>

              <button
                onClick={resetStates}
                className="mt-8 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
              >
                <X className="w-3 h-3" /> Back to events
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Event Cards — always rendered, visibility controlled via opacity */}
        <AnimatePresence>
          {!activeEvent && (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {events.map((event, index) => {
                const isOther = hoveredId !== null && hoveredId !== event.id;

                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group relative bg-card border border-border rounded-[2rem] p-8 cursor-pointer overflow-hidden"
                    style={{ willChange: "opacity, transform" }}
                    onMouseEnter={() => setHoveredId(event.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => setActiveEvent(event)}
                  >
                    {/* Overlay to visually dim non-hovered cards — no layout shift */}
                    <motion.div
                      className="absolute inset-0 z-10 rounded-[2rem]"
                      initial={false}
                      animate={{
                        opacity: isOther ? 1 : 0,
                      }}
                      transition={{ duration: 0.25 }}
                      style={{
                        backgroundColor: "hsl(var(--background) / 0.75)",
                        pointerEvents: isOther ? "auto" : "none",
                      }}
                    />

                    {/* Scale wrapper */}
                    <motion.div
                      initial={false}
                      animate={{
                        scale: hoveredId === event.id ? 1.02 : 1,
                      }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <span className="px-4 py-1 bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-widest rounded-full">
                          {event.category}
                        </span>
                        <span className="flex items-center gap-2 text-muted-foreground text-xs font-bold uppercase tracking-tight">
                          <Calendar className="w-4 h-4 text-primary" />
                          {event.date} • {event.time}
                        </span>
                      </div>

                      <h3 className="font-display text-3xl md:text-4xl italic uppercase mb-4 text-foreground group-hover:text-primary transition-colors">
                        {event.title}
                      </h3>

                      <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                        {event.description}
                      </p>

                      <div className="flex justify-between items-center">
                        <span className="text-xl font-black italic text-muted-foreground">
                          {event.price} EGP
                        </span>
                        <div className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest">
                          VIEW DETAILS <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </motion.div>

                    {/* Glow effect */}
                    <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/5 blur-[100px] group-hover:bg-primary/20 transition-all duration-700 pointer-events-none" />
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default EventsSection;
