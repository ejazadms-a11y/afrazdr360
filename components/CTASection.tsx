"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce, luxuryEase } from "@/lib/animations";

const areaOptions = [
  "Concierge GP",
  "IV Therapy",
  "Medicinal Cannabis",
  "Men's Health",
  "Longevity Medicine",
  "Weight Optimisation",
];

const inputStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.02)",
  border: "1px solid rgba(201,168,76,0.2)",
  color: "#F5F0E8",
  outline: "none",
  width: "100%",
  padding: "14px 16px",
  fontSize: "14px",
  fontFamily: "var(--font-dm-sans)",
  borderRadius: 0,
};

export default function CTASection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    area: "",
    message: "",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ background: "#080808" }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-3xl mx-auto px-6 lg:px-12 relative z-10 text-center">
        {/* Headline */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-16"
        >
          <motion.p variants={fadeUp} className="eyebrow mb-8">
            Private Access
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-cormorant italic text-text-primary leading-tight mb-8"
            style={{ fontSize: "clamp(36px, 5vw, 72px)", fontWeight: 300 }}
          >
            Private medicine, the way it was always meant to be.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-text-secondary text-lg leading-relaxed mb-12">
            Dr. Afraz accepts a limited number of private patients to ensure
            every individual receives the time and attention they deserve.
            Enquire now to discuss availability.
          </motion.p>
          <motion.a
            variants={fadeUp}
            href="#enquiry-form"
            className="inline-block px-12 py-5 text-[11px] uppercase tracking-[4px] text-gold border border-gold hover:bg-gold hover:text-bg-primary transition-all duration-300"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Request Private Consultation
          </motion.a>
        </motion.div>

        {/* Enquiry form */}
        <motion.div
          id="enquiry-form"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.8, ease: luxuryEase }}
          className="glass-card p-10 text-left"
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="eyebrow block mb-2">Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="eyebrow block mb-2">Email</label>
                    <input
                      required
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="eyebrow block mb-2">Phone</label>
                    <input
                      type="tel"
                      placeholder="+64 ..."
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="eyebrow block mb-2">Area of Interest</label>
                    <select
                      value={form.area}
                      onChange={(e) => setForm({ ...form, area: e.target.value })}
                      style={{ ...inputStyle, appearance: "none" }}
                    >
                      <option value="" style={{ background: "#111" }}>Select a service</option>
                      {areaOptions.map((opt) => (
                        <option key={opt} value={opt} style={{ background: "#111" }}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="eyebrow block mb-2">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us a little about your needs..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={inputStyle}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="self-start px-10 py-4 text-[11px] uppercase tracking-[3px] font-medium transition-all duration-300"
                  style={{
                    background: loading ? "rgba(201,168,76,0.5)" : "#C9A84C",
                    color: "#080808",
                    cursor: loading ? "not-allowed" : "none",
                  }}
                >
                  {loading ? "Sending..." : "Submit Enquiry"}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: luxuryEase }}
                className="flex flex-col items-center gap-6 py-10 text-center"
              >
                <CheckCircle size={48} className="text-gold" strokeWidth={1} />
                <h3
                  className="font-cormorant italic text-text-primary"
                  style={{ fontSize: "36px", fontWeight: 300 }}
                >
                  Enquiry received.
                </h3>
                <p className="text-text-secondary leading-relaxed max-w-sm">
                  Dr. Afraz&apos;s team will be in touch within 24 hours to discuss
                  your consultation.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
