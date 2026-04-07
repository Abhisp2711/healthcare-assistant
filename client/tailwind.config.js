/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./lib/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: "#f5f1e8",
        ink: "#12332b",
        muted: "#5f746d",
        card: "#fffdf8",
        accent: "#0f766e",
        accentDark: "#0b4f4a",
        sand: "#eadfc4",
        warning: "#d97706",
        danger: "#dc6555"
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 60px rgba(18, 51, 43, 0.12)"
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(circle at top left, rgba(15,118,110,0.18), transparent 34%), radial-gradient(circle at bottom right, rgba(234,223,196,0.9), transparent 38%)"
      }
    }
  },
  plugins: []
};
