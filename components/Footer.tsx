"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);
import { viewportOnce } from "@/lib/animations";

const clinicLinks = [
  { name: "Doctor360", url: "https://www.doctor360.co.nz" },
  { name: "drips.nz", url: "https://drips.nz" },
  { name: "CannaPlus", url: "https://cannaplus.co.nz" },
  { name: "MR Healthcare", url: "https://mrhealthcare.co.nz" },
];

const navLinks = ["About", "Services", "Clinics", "Philosophy", "Contact"];

export default function Footer() {
  return (
    <footer style={{ background: "#080808", borderTop: "1px solid rgba(201,168,76,0.15)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            <span
              className="font-cormorant italic text-text-primary"
              style={{ fontSize: "36px", fontWeight: 300 }}
            >
              Dr. Afraz
            </span>

            <p className="text-text-secondary">Auckland, New Zealand</p>

            <div className="flex flex-col gap-3">
              <a
                href="mailto:hello@drafraz.co.nz"
                className="flex items-center gap-3 text-text-secondary hover:text-gold transition-colors"
              >
                <Mail size={14} strokeWidth={1.5} />
                <span className="text-sm">hello@drafraz.co.nz</span>
              </a>
              <a
                href="tel:+6490000000"
                className="flex items-center gap-3 text-text-secondary hover:text-gold transition-colors"
              >
                <Phone size={14} strokeWidth={1.5} />
                <span className="text-sm">+64 9 XXX XXXX</span>
              </a>
            </div>

            <div className="flex gap-5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-gold transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-gold transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon />
              </a>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid sm:grid-cols-2 gap-10"
          >
            {/* Nav links */}
            <div>
              <p className="eyebrow mb-6">Navigation</p>
              <div className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-text-secondary hover:text-gold transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Clinic links */}
            <div>
              <p className="eyebrow mb-6">Our Clinics</p>
              <div className="flex flex-col gap-3">
                {clinicLinks.map((clinic) => (
                  <a
                    key={clinic.name}
                    href={clinic.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-text-secondary hover:text-gold transition-colors"
                  >
                    {clinic.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="py-6"
        style={{ borderTop: "1px solid rgba(201,168,76,0.1)" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-text-muted text-[11px] uppercase tracking-[3px]">
            © 2025 Dr. Afraz. All rights reserved.
          </p>
          <p className="text-text-muted text-[11px] uppercase tracking-[3px]">
            Private practice. By appointment only.
          </p>
        </div>
      </div>
    </footer>
  );
}
