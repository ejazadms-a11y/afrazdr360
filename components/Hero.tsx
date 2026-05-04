"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, slideInRight, luxuryEase } from "@/lib/animations";

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: Math.random() * 2 + 1,
  opacity: Math.random() * 0.3 + 0.1,
  top: Math.random() * 100,
  left: Math.random() * 100,
  duration: Math.random() * 12 + 8,
  delay: Math.random() * 8,
}));

const PLACEHOLDER =
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800";

export default function Hero() {
  const [imgSrc, setImgSrc] = useState("/dr-afraz-profile.jpg");
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center overflow-hidden"
      style={{ background: "#080808" }}
    >
      {/* Radial gold glow background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: p.size,
            height: p.size,
            top: `${p.top}%`,
            left: `${p.left}%`,
            background: "#C9A84C",
            opacity: p.opacity,
            animation: `float-particle ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pt-32 pb-20 lg:pt-24 lg:pb-0 min-h-screen flex items-center">
        <div className="w-full grid lg:grid-cols-[60%_40%] gap-12 lg:gap-0 items-center">
          {/* Left content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-8 lg:pr-16"
          >
            {/* Eyebrow */}
            <motion.p variants={fadeUp} className="eyebrow">
              Private Medicine · New Zealand
            </motion.p>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="font-cormorant italic text-text-primary leading-[0.95]"
              style={{ fontSize: "clamp(52px, 7vw, 96px)", fontWeight: 300 }}
            >
              Medicine at its<br />most personal.
            </motion.h1>

            {/* Gold rule */}
            <motion.div
              variants={{
                hidden: { width: 0, opacity: 0 },
                visible: {
                  width: "100%",
                  opacity: 1,
                  transition: { duration: 1.2, ease: luxuryEase },
                },
              }}
              className="gold-rule max-w-xs"
            />

            {/* Body copy */}
            <motion.p
              variants={fadeUp}
              className="text-text-secondary text-base lg:text-lg leading-relaxed max-w-lg"
            >
              Dr. Afraz delivers concierge-level medical care across Auckland —
              from advanced diagnostics and hormone optimisation to IV therapy
              and medicinal wellness. By appointment only.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-8 py-4 text-[11px] uppercase tracking-[3px] font-medium transition-all duration-300"
                style={{
                  background: "#C9A84C",
                  color: "#080808",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#E8C97A";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#C9A84C";
                }}
              >
                Request a Consultation
              </a>
              <a
                href="#services"
                className="px-8 py-4 text-[11px] uppercase tracking-[3px] font-medium border text-gold hover:bg-gold hover:text-bg-primary transition-all duration-300"
                style={{ borderColor: "#C9A84C" }}
              >
                Explore Services
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-8 pt-4"
              style={{ borderTop: "1px solid rgba(201,168,76,0.15)" }}
            >
              {[
                "15+ Years Experience",
                "6 Specialist Clinics",
                "Auckland, New Zealand",
              ].map((stat) => (
                <span key={stat} className="eyebrow text-text-muted">
                  {stat}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right image */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            className="relative h-[70vh] lg:h-screen hidden lg:block"
            style={{ maxHeight: "90vh" }}
          >
            {/* Image container */}
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src={imgSrc}
                alt="Dr. Afraz — Private Physician Auckland"
                fill
                priority
                unoptimized
                onError={() => setImgSrc(PLACEHOLDER)}
                className="object-cover object-top"
                style={{
                  filter: "grayscale(20%) contrast(1.1)",
                }}
              />

              {/* Top fade overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to bottom, #080808 0%, transparent 25%, transparent 60%, #080808 100%)",
                }}
              />

              {/* Left fade overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to right, #080808 0%, transparent 40%)",
                }}
              />

              {/* Radial gold glow overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.15) 0%, transparent 70%)",
                  mixBlendMode: "color",
                  opacity: 0.2,
                }}
              />
            </div>

            {/* Floating credential badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8, ease: luxuryEase }}
              className="absolute bottom-8 left-6 glass-card px-5 py-4"
            >
              <p className="eyebrow mb-1">Private Physician</p>
              <p className="font-cormorant italic text-xl text-text-primary">
                Dr. Afraz
              </p>
              <p className="text-[11px] text-text-secondary mt-1 tracking-wider">
                FRNZCGP · Auckland, NZ
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
