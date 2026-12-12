import animate from "tailwindcss-animate";
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1rem", screens: { "2xl": "1280px" } },
    extend: {
      fontFamily: {
        display: ['"Merriweather"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans Variable"', "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        brand: {
          50: "#FEF4EE", 100: "#FDE5D7", 200: "#FAC8AE", 300: "#F5A07B",
          400: "#EC6E43", 500: "#E0501F", 600: "#C8360D", 700: "#A62A0B",
          800: "#852410", 900: "#6C2111", 950: "#3B0D05",
        },
        cream: { 50: "#FFFDF8", 100: "#FBF6EC", 200: "#F5ECDA", 300: "#ECDDBF", 400: "#DCC79C" },
        gold: { 100: "#FBF0D2", 200: "#F5DE9C", 300: "#EDC765", 400: "#E2AF3A", 500: "#C9921F", 600: "#A47317", 700: "#7C5614" },
        navy: { 50: "#EEF3F9", 100: "#D7E2F0", 400: "#4A6C99", 500: "#2E4E7A", 600: "#22406A", 700: "#1B3355", 800: "#152842", 900: "#0F1D31" },
        ink: { DEFAULT: "#2A1D17", soft: "#5B4A40", faint: "#8A776B" },
      },
      borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 2px)", sm: "calc(var(--radius) - 4px)", xl: "calc(var(--radius) + 4px)", "2xl": "calc(var(--radius) + 8px)" },
      boxShadow: {
        card: "0 1px 2px rgba(108,33,17,.06), 0 4px 16px -4px rgba(108,33,17,.10)",
        lift: "0 2px 4px rgba(108,33,17,.06), 0 16px 32px -12px rgba(108,33,17,.22)",
        button: "0 1px 0 rgba(255,255,255,.25) inset, 0 6px 14px -6px rgba(166,42,11,.55)",
      },
      keyframes: {
        "fade-up": { from: { opacity: 0, transform: "translateY(8px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        "fade-in": { from: { opacity: 0 }, to: { opacity: 1 } },
        "slide-in-right": { from: { transform: "translateX(100%)" }, to: { transform: "translateX(0)" } },
        "slide-in-left": { from: { transform: "translateX(-100%)" }, to: { transform: "translateX(0)" } },
        "toast-in": { from: { opacity: 0, transform: "translateY(12px) scale(.98)" }, to: { opacity: 1, transform: "translateY(0) scale(1)" } },
        shimmer: { from: { backgroundPosition: "200% 0" }, to: { backgroundPosition: "-200% 0" } },
      },
      animation: {
        "fade-up": "fade-up .45s cubic-bezier(.2,.7,.2,1) both",
        "fade-in": "fade-in .25s ease-out both",
        "slide-in-right": "slide-in-right .3s cubic-bezier(.2,.7,.2,1)",
        "slide-in-left": "slide-in-left .3s cubic-bezier(.2,.7,.2,1)",
        "toast-in": "toast-in .3s cubic-bezier(.2,.7,.2,1) both",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [animate],
};
