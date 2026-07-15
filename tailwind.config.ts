import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{ts,tsx,mdx}",
    "./src/content/**/*.mdx",
  ],
  theme: {
    extend: {
      colors: {
        // Midnight base
        base: "#0A0A0F",
        surface: "#12131A",
        "surface-2": "#171922",
        line: "#23252F",
        // Electric violet (primary)
        violet: {
          DEFAULT: "#7C5CFF",
          50: "#F1EEFF",
          100: "#E4DCFF",
          200: "#C9BAFF",
          300: "#AD97FF",
          400: "#9375FF",
          500: "#7C5CFF",
          600: "#6039F5",
          700: "#4C2BD6",
          800: "#3B23A6",
          900: "#2A1A73",
        },
        // Mint (savings accent)
        mint: {
          DEFAULT: "#3FE0C5",
          light: "#7FF0DE",
          dark: "#1FB8A0",
        },
        ink: "#E7E8EE",
        muted: "#9BA0AE",
        faint: "#6C7182",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        glow: "0 0 60px -12px rgba(124, 92, 255, 0.55)",
        "glow-sm": "0 0 30px -10px rgba(124, 92, 255, 0.5)",
        "glow-mint": "0 0 50px -12px rgba(63, 224, 197, 0.45)",
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 40px -24px rgba(0,0,0,0.8)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, #0A0A0F 82%), linear-gradient(rgba(124,92,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(124,92,255,0.06) 1px, transparent 1px)",
        "violet-radial":
          "radial-gradient(60% 60% at 50% 0%, rgba(124,92,255,0.22), transparent 70%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%,100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
