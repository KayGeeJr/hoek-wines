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
        paper:    "#F1EBDC",
        "paper-dark": "#E8DFC8",
        "paper-deep": "#DDD2B8",
        wine:     "#3A1C1A",
        "wine-soft": "#5C3030",
        "wine-pale": "#C4A09A",
        vine:     "#4A5A3A",
        "vine-light": "#6B7D5A",
        "vine-pale": "#C8D4BC",
        brass:    "#A88B4A",
        "brass-light": "#C4A860",
        "brass-pale": "#E8DEB8",
        ink:      "#1E1410",
        "ink-soft": "#3D2B28",
        muted:    "#8C7B6E",
        "muted-light": "#B8A99A",
      },
      fontFamily: {
        serif: ["Lora", "Cormorant Garamond", "Georgia", "serif"],
        sans:  ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(3.5rem, 7vw, 7.5rem)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        "display-xl":  ["clamp(2.5rem, 5vw, 5.5rem)", { lineHeight: "1.06", letterSpacing: "-0.02em" }],
        "display-lg":  ["clamp(2rem, 3.5vw, 3.75rem)", { lineHeight: "1.1",  letterSpacing: "-0.015em" }],
        "display-md":  ["clamp(1.5rem, 2.5vw, 2.5rem)", { lineHeight: "1.2",  letterSpacing: "-0.01em" }],
        "body-lg":     ["1.125rem", { lineHeight: "1.8" }],
        "body-md":     ["1rem",     { lineHeight: "1.75" }],
        "body-sm":     ["0.875rem", { lineHeight: "1.65" }],
        "label":       ["0.6875rem", { lineHeight: "1.4", letterSpacing: "0.14em" }],
        "micro":       ["0.625rem",  { lineHeight: "1.4", letterSpacing: "0.18em" }],
      },
      animation: {
        "grain": "grain 8s steps(10) infinite",
        "fade-in": "fadeIn 1.4s ease forwards",
        "fade-up": "fadeUp 1s cubic-bezier(0.22,1,0.36,1) forwards",
        "slide-in": "slideIn 0.9s cubic-bezier(0.22,1,0.36,1) forwards",
      },
      keyframes: {
        grain: {
          "0%,100%": { transform: "translate(0,0)" },
          "10%":     { transform: "translate(-2%,-3%)" },
          "20%":     { transform: "translate(3%,2%)" },
          "30%":     { transform: "translate(-1%,4%)" },
          "40%":     { transform: "translate(4%,-1%)" },
          "50%":     { transform: "translate(-3%,3%)" },
          "60%":     { transform: "translate(2%,-4%)" },
          "70%":     { transform: "translate(-4%,1%)" },
          "80%":     { transform: "translate(1%,3%)" },
          "90%":     { transform: "translate(-2%,-2%)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(32px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideIn: {
          "0%":   { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
