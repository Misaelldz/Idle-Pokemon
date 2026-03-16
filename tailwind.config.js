export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        pixel: ["'Press Start 2P'", "cursive"],
        ui: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        poke: {
          yellow:  "#FFD700",
          red:     "#CC0000",
          blue:    "#3B5CA8",
          green:   "#4CAF50",
          dark:    "#1a1a2e",
          darker:  "#16213e",
          panel:   "#0f3460",
          gold:    "#FFD700",
          exp:     "#78C850",
          friend:  "#F85888",
        },
      },
      animation: {
        "walk-right": "walkRight 8s linear infinite",
        "walk-left":  "walkLeft  8s linear infinite",
        "float":      "float 3s ease-in-out infinite",
        "bounce-sm":  "bounceSm 0.5s ease infinite",
        "shine":      "shine 2s ease-in-out infinite",
        "fadeIn":     "fadeIn 0.3s ease",
      },
      keyframes: {
        walkRight: {
          "0%":   { transform: "translateX(-80px)" },
          "100%": { transform: "translateX(calc(100vw + 80px))" },
        },
        walkLeft: {
          "0%":   { transform: "translateX(calc(100vw + 80px)) scaleX(-1)" },
          "100%": { transform: "translateX(-80px) scaleX(-1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-6px)" },
        },
        bounceSm: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-3px)" },
        },
        shine: {
          "0%, 100%": { opacity: "0.6" },
          "50%":      { opacity: "1" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
