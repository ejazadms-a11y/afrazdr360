import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: "#C9A84C",
        "gold-light": "#E8C97A",
        "gold-dim": "#8A6E32",
        "bg-primary": "#080808",
        "bg-secondary": "#0f0f0f",
        "bg-card": "#111111",
        "text-primary": "#F5F0E8",
        "text-secondary": "#A09880",
        "text-muted": "#5A5040",
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
      letterSpacing: {
        ultra: "0.4em",
        "wide-xl": "0.25em",
      },
    },
  },
  plugins: [],
};

export default config;
