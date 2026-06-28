import type { Config } from "tailwindcss";

// Deutschland Kompass AI — warm, calming, German-flavored travel palette.
// These tokens are the shared design contract for every component.
const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        mahogany: {
          DEFAULT: "#4B2B20",
          deep: "#3A2018",
          soft: "#5C382B",
        },
        chestnut: "#7A4532",
        terracotta: {
          DEFAULT: "#B86B4B",
          soft: "#CB8467",
        },
        cream: {
          DEFAULT: "#F7F1EA",
          deep: "#F1E7DA",
        },
        sand: {
          DEFAULT: "#E8D8C5",
          soft: "#EFE3D4",
        },
        moss: {
          DEFAULT: "#586B4D",
          soft: "#6E815F",
          deep: "#43523A",
        },
        mist: "#DDE7E6",
        charcoal: {
          DEFAULT: "#24201D",
          soft: "#4A433D",
          muted: "#7C736B",
        },
        gold: {
          DEFAULT: "#C49A5A",
          soft: "#D7B57E",
        },
      },
      fontFamily: {
        display: ['"Fraunces"', '"Playfair Display"', "Georgia", "serif"],
        sans: ['"Manrope"', '"Inter"', "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      boxShadow: {
        soft: "0 2px 8px -2px rgba(75,43,32,0.10), 0 4px 18px -6px rgba(75,43,32,0.10)",
        card: "0 6px 28px -10px rgba(75,43,32,0.20)",
        lift: "0 18px 50px -18px rgba(75,43,32,0.32)",
        glow: "0 0 0 1px rgba(196,154,90,0.35), 0 10px 30px -12px rgba(75,43,32,0.30)",
      },
      backgroundImage: {
        "warm-grain":
          "radial-gradient(circle at 18% 12%, rgba(196,154,90,0.10), transparent 42%), radial-gradient(circle at 84% 78%, rgba(88,107,77,0.10), transparent 46%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "soft-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both",
        "soft-pulse": "soft-pulse 1.8s ease-in-out infinite",
        shimmer: "shimmer 1.6s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
