"use client";

import { motion } from "framer-motion";
import {
  User,
  Droplets,
  Leaf,
  Shield,
  Activity,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce, luxuryEase } from "@/lib/animations";

const services = [
  {
    number: "01",
    icon: User,
    name: "Concierge General Practice",
    description:
      "Unhurried appointments, direct physician access, and whole-person care without the waiting room.",
  },
  {
    number: "02",
    icon: Droplets,
    name: "IV Drip Therapy",
    description:
      "Targeted intravenous infusions for energy, immunity, recovery, hydration, and performance.",
  },
  {
    number: "03",
    icon: Leaf,
    name: "Medicinal Cannabis",
    description:
      "Specialist-led medicinal cannabis prescribing for pain, sleep, anxiety, and complex conditions.",
  },
  {
    number: "04",
    icon: Shield,
    name: "Men's Health",
    description:
      "Testosterone optimisation, sexual health, hair restoration, and performance medicine for men.",
  },
  {
    number: "05",
    icon: Activity,
    name: "Longevity & Hormone Medicine",
    description:
      "Advanced diagnostics, DUTCH testing, biomarker optimisation, and evidence-based longevity protocols.",
  },
  {
    number: "06",
    icon: TrendingUp,
    name: "Weight & Metabolic Optimisation",
    description:
      "Personalised interventions including GLP-1 therapy, metabolic testing, and body composition medicine.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: luxuryEase, delay: i * 0.1 },
  }),
};

export default function Services() {
  return (
    <section
      id="services"
      className="section-padding"
      style={{ background: "#080808" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-16"
        >
          <motion.p variants={fadeUp} className="eyebrow mb-6">
            Services
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-cormorant italic text-text-primary leading-tight mb-4"
            style={{ fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 300 }}
          >
            Six disciplines. One physician.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-text-secondary text-lg max-w-xl">
            Comprehensive private medicine across Auckland&apos;s most exclusive health verticals.
          </motion.p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.number}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                whileHover={{ y: -4 }}
                transition={{ type: "tween" }}
                className="group relative p-8 glass-card flex flex-col gap-5 cursor-pointer"
                style={{
                  transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "0 20px 60px rgba(201,168,76,0.1)";
                  el.style.borderColor = "rgba(201,168,76,0.4)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "none";
                  el.style.borderColor = "rgba(201,168,76,0.15)";
                }}
              >
                {/* Number */}
                <span className="eyebrow text-gold">{service.number}</span>

                {/* Icon */}
                <Icon
                  size={24}
                  className="text-gold opacity-80"
                  strokeWidth={1.5}
                />

                {/* Name */}
                <h3
                  className="font-cormorant italic text-text-primary"
                  style={{ fontSize: "28px", fontWeight: 300 }}
                >
                  {service.name}
                </h3>

                {/* Description */}
                <p className="text-text-secondary text-sm leading-relaxed flex-1">
                  {service.description}
                </p>

                {/* Arrow link */}
                <div className="flex items-center gap-2 text-gold text-[11px] uppercase tracking-[3px] group-hover:gap-3 transition-all duration-300">
                  <span>Explore</span>
                  <ArrowRight size={14} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
