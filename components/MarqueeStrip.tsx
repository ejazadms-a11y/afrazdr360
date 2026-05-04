"use client";

const TEXT =
  "LONGEVITY MEDICINE · IV THERAPY · HORMONE OPTIMISATION · MEN'S HEALTH · MEDICINAL CANNABIS · PREVENTIVE CARE · CONCIERGE MEDICINE · ";

export default function MarqueeStrip() {
  return (
    <div
      className="relative w-full overflow-hidden py-5"
      style={{
        background: "#0a0a0a",
        borderTop: "1px solid rgba(201,168,76,0.3)",
        borderBottom: "1px solid rgba(201,168,76,0.3)",
      }}
    >
      <div className="marquee-track">
        {/* Duplicate for seamless loop */}
        <span
          className="eyebrow mr-0"
          style={{ letterSpacing: "5px", color: "#C9A84C" }}
        >
          {TEXT}
          {TEXT}
        </span>
      </div>
    </div>
  );
}
