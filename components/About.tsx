"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const credentials = [
  "RNZCGP Member",
  "RNZCUC Member",
  "Longevity Medicine",
];

export default function About() {
  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden"
      style={{ background: "#080808" }}
    >
      {/* Decorative Roman numeral */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none select-none font-cormorant"
        style={{
          fontSize: "clamp(200px, 30vw, 400px)",
          fontWeight: 300,
          color: "rgba(201,168,76,0.02)",
          lineHeight: 1,
          userSelect: "none",
        }}
        aria-hidden="true"
      >
        I
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section headline */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-20"
        >
          <motion.p variants={fadeUp} className="eyebrow mb-6">
            About
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-cormorant italic text-text-primary leading-tight"
            style={{ fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 300 }}
          >
            An uncommon standard of care.
          </motion.h2>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Pull quote */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.8 }}
          >
            <blockquote
              className="font-cormorant italic leading-tight text-text-primary mb-6"
              style={{ fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 300 }}
            >
              &ldquo;I believe medicine should be as individual as you are.&rdquo;
            </blockquote>
            <p className="eyebrow text-text-muted">— Dr. Afraz</p>
          </motion.div>

          {/* Right: Paragraphs */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-6"
          >
            <motion.p variants={fadeUp} className="text-text-secondary leading-relaxed">
              Dr. Afraz practices a form of medicine that has become increasingly
              rare — unhurried, deeply personalised, and rooted in genuine
              partnership between physician and patient. No waiting rooms.
              No seven-minute appointments. No compromise.
            </motion.p>
            <motion.p variants={fadeUp} className="text-text-secondary leading-relaxed">
              Every patient receives direct access to Dr. Afraz himself —
              for consultations, follow-up, and the kind of ongoing oversight
              that allows conditions to be identified, addressed, and optimised
              before they become problems. This is evidence-based medicine
              delivered with the attention it deserves.
            </motion.p>
            <motion.p variants={fadeUp} className="text-text-secondary leading-relaxed">
              Drawing on advanced diagnostics, premium laboratory testing, and
              an integrative lens across multiple health disciplines, Dr. Afraz
              offers a standard of care that is simply not available within the
              public system.
            </motion.p>

            {/* Credential badges */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-3 pt-6"
            >
              {credentials.map((cred) => (
                <span
                  key={cred}
                  className="px-4 py-2 text-[11px] uppercase tracking-[3px] text-gold"
                  style={{ border: "1px solid rgba(201,168,76,0.4)" }}
                >
                  {cred}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
