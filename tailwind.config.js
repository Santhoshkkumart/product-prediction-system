/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        glow: "0 0 24px rgba(56, 189, 248, 0.35)",
        glass: "0 10px 30px rgba(15, 23, 42, 0.25)",
      },
      backgroundImage: {
        "brand-gradient":
          "radial-gradient(circle at 20% 20%, rgba(56,189,248,0.35), transparent 30%), radial-gradient(circle at 80% 0%, rgba(14,165,233,0.3), transparent 25%), linear-gradient(135deg, #0f172a 0%, #111827 35%, #1e293b 100%)",
        "light-gradient":
          "radial-gradient(circle at 15% 20%, rgba(59,130,246,0.22), transparent 26%), radial-gradient(circle at 80% 10%, rgba(14,165,233,0.2), transparent 24%), linear-gradient(130deg, #eff6ff 0%, #f8fafc 45%, #e0f2fe 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
