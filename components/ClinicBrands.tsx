"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const clinics = [
  {
    name: "Doctor360",
    specialty: "Concierge General Practice",
    url: "https://www.doctor360.co.nz",
    logo: "https://www.doctor360.co.nz/wp-content/uploads/elementor/thumbs/logo-3-qonwerqyadxs7neir96sxq8zfra01m0cyc0rty3eva.png",
  },
  {
    name: "drips.nz",
    specialty: "IV Drip Therapy",
    url: "https://drips.nz",
    logo: "https://drips.nz/wp-content/uploads/logo.png",
  },
  {
    name: "CannaPlus",
    specialty: "Medicinal Cannabis",
    url: "https://cannaplus.co.nz",
    logo: "https://cannaplus.co.nz/wp-content/uploads/logo.png",
  },
  {
    name: "MR Healthcare",
    specialty: "Men's Health",
    url: "https://mrhealthcare.co.nz",
    logo: "https://mrhealthcare.co.nz/wp-content/uploads/logo.png",
  },
];

function ClinicCard({ clinic }: { clinic: (typeof clinics)[0] }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={clinic.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="glass-card p-10 flex flex-col items-center gap-6 text-center group"
      style={{
        borderColor: hovered ? "rgba(201,168,76,0.4)" : "rgba(201,168,76,0.15)",
        transition: "border-color 0.3s ease",
      }}
    >
      {/* Logo or wordmark */}
      <div className="h-14 flex items-center justify-center">
        {!imgFailed ? (
          <Image
            src={clinic.logo}
            alt={`${clinic.name} logo`}
            width={160}
            height={56}
            unoptimized
            onError={() => setImgFailed(true)}
            className="object-contain max-h-14 w-auto"
            style={{
              filter: hovered ? "none" : "brightness(0) invert(1)",
              transition: "filter 0.4s ease",
            }}
          />
        ) : (
          <span
            className="font-cormorant italic text-2xl"
            style={{ color: hovered ? "#C9A84C" : "#F5F0E8", transition: "color 0.3s ease" }}
          >
            {clinic.name}
          </span>
        )}
      </div>

      {/* Brand name */}
      <div>
        <p className="font-cormorant italic text-text-primary text-xl mb-1">
          {clinic.name}
        </p>
        <p className="eyebrow text-text-muted">{clinic.specialty}</p>
      </div>

      {/* Link arrow */}
      <div className="flex items-center gap-2 text-gold text-[11px] uppercase tracking-[3px]">
        <span>Visit</span>
        <ExternalLink size={12} />
      </div>
    </motion.a>
  );
}

export default function ClinicBrands() {
  return (
    <section
      id="clinics"
      className="section-padding"
      style={{ background: "#0a0a0a" }}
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
            Clinics
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-cormorant italic text-text-primary leading-tight mb-4"
            style={{ fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 300 }}
          >
            The practices of Dr. Afraz.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-text-secondary text-lg max-w-xl">
            Each clinic is a centre of excellence in its field.
          </motion.p>
        </motion.div>

        {/* Clinic grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px">
          {clinics.map((clinic) => (
            <ClinicCard key={clinic.name} clinic={clinic} />
          ))}
        </div>
      </div>
    </section>
  );
}
