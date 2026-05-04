"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/animations";

const steps = [
  {
    number: "01",
    title: "Request a Consultation",
    description:
      "Submit a brief enquiry. Dr. Afraz's team responds within 24 hours.",
  },
  {
    number: "02",
    title: "Initial Assessment",
    description:
      "A comprehensive 60–90 minute private consultation with Dr. Afraz.",
  },
  {
    number: "03",
    title: "Advanced Diagnostics",
    description:
      "Tailored testing including bloods, hormones, imaging, and microbiome.",
  },
  {
    number: "04",
    title: "Personalised Protocol",
    description: "A bespoke treatment plan explained in full.",
  },
  {
    number: "05",
    title: "Ongoing Partnership",
    description:
      "Direct access to Dr. Afraz for follow-up and long-term oversight.",
  },
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

  return (
    <section
      id="philosophy"
      className="section-padding"
      style={{ background: "#080808" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="mb-20"
        >
          <motion.p variants={fadeUp} className="eyebrow mb-6">
            Process
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-cormorant italic text-text-primary leading-tight"
            style={{ fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 300 }}
          >
            From first contact to ongoing care.
          </motion.h2>
        </motion.div>

        {/* Timeline */}
        <div ref={containerRef} className="relative">
          {/* Animated vertical gold line */}
          <div className="absolute left-[31px] top-0 bottom-0 w-px bg-[rgba(201,168,76,0.1)] hidden lg:block">
            <motion.div
              className="w-full origin-top"
              style={{
                height: "100%",
                background: "#C9A84C",
                scaleY,
                transformOrigin: "top",
              }}
            />
          </div>

          <div className="flex flex-col gap-16">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex gap-10 lg:gap-16 items-start"
              >
                {/* Number circle */}
                <div
                  className="flex-shrink-0 w-16 h-16 flex items-center justify-center relative z-10"
                  style={{
                    border: "1px solid rgba(201,168,76,0.4)",
                    background: "#080808",
                  }}
                >
                  <span className="eyebrow text-gold">{step.number}</span>
                </div>

                {/* Content */}
                <div className="pt-3 flex-1">
                  <h3
                    className="font-cormorant italic text-text-primary mb-3"
                    style={{ fontSize: "32px", fontWeight: 300 }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed max-w-lg">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
