"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { viewportOnce, luxuryEase } from "@/lib/animations";

/* Placeholder testimonials — replace with real client quotes before launch */
const testimonials = [
  {
    quote:
      "Dr. Afraz completely changed how I think about my health. The level of attention and expertise is unlike anything I've experienced in New Zealand.",
    attribution: "M.K., Auckland Executive",
  },
  {
    quote:
      "Finally, a doctor who listens, investigates, and actually solves the problem. The IV therapy has been transformative for my recovery.",
    attribution: "J.R., Professional Athlete",
  },
  {
    quote:
      "The consultation was thorough, professional, and genuinely compassionate. I felt in incredibly safe hands.",
    attribution: "S.L., Auckland",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="section-padding"
      style={{ background: "#0a0a0a" }}
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7 }}
          className="eyebrow mb-16"
        >
          Trusted by those who expect the best
        </motion.p>

        {/* Quote carousel */}
        <div className="relative min-h-[240px] flex items-center justify-center">
          {/* Decorative quotation mark */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 font-cormorant text-gold select-none pointer-events-none"
            style={{ fontSize: "120px", lineHeight: 1, opacity: 0.15 }}
            aria-hidden="true"
          >
            &ldquo;
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: luxuryEase }}
              className="relative z-10"
            >
              <blockquote
                className="font-cormorant italic text-text-primary leading-relaxed mb-8"
                style={{ fontSize: "clamp(20px, 2.5vw, 32px)", fontWeight: 300 }}
              >
                &ldquo;{testimonials[active].quote}&rdquo;
              </blockquote>
              <p className="eyebrow text-text-muted">
                — {testimonials[active].attribution}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot navigation */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="transition-all duration-300"
              aria-label={`Go to testimonial ${i + 1}`}
              style={{
                width: i === active ? "24px" : "8px",
                height: "2px",
                background: i === active ? "#C9A84C" : "rgba(201,168,76,0.3)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
