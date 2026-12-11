import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        star: "hsl(var(--star))",
        starlight: "hsl(var(--starlight))",
        alpenglow: "hsl(var(--alpenglow))",
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      // `text-accent` and `border-accent` use the brighter red of the wine
      // accent; `bg-accent` keeps the full wine colour (see index.css).
      textColor: {
        accent: {
          DEFAULT: "hsl(var(--accent-text))",
          foreground: "hsl(var(--accent-foreground))",
        },
      },
      borderColor: {
        accent: "hsl(var(--accent-text))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "marquee-left": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-right": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        // CSS replacements for the framer-motion entrance animations that used
        // to ship in the entry bundle. `both` fill applies the from-state before
        // the first frame, so there is no unstyled flash before the animation.
        "fade-up": {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        // Transform-only variant for above-the-fold content: text first painted
        // at opacity 0 is skipped as an LCP candidate, so the hero has to be
        // visible from the very first frame.
        rise: {
          from: { transform: "translateY(30px)" },
          to: { transform: "translateY(0)" },
        },
        "fade-in-blur": {
          from: { opacity: "0", filter: "blur(4px)", transform: "scale(0.95)" },
          to: { opacity: "1", filter: "blur(0px)", transform: "scale(1)" },
        },
        "fade-out-blur": {
          from: { opacity: "1", filter: "blur(0px)", transform: "scale(1)" },
          to: { opacity: "0", filter: "blur(4px)", transform: "scale(0.95)" },
        },
        // The north star whirls, throws off sparks and lets out a small saucer
        // (HeroStar.tsx). Percentages are of the star's own box.
        "star-whirl": {
          "0%": { transform: "scale(1) rotate(0deg)" },
          "35%": { transform: "scale(0.8) rotate(-20deg)" },
          "75%": { transform: "scale(1.3) rotate(195deg)" },
          "100%": { transform: "scale(1) rotate(180deg)" },
        },
        spark: {
          "0%": { opacity: "1", transform: "translate(-50%, -50%) scale(0.2)" },
          "60%": { opacity: "1" },
          "100%": {
            opacity: "0",
            transform:
              "translate(calc(-50% + var(--spark-x)), calc(-50% + var(--spark-y))) scale(1) rotate(120deg)",
          },
        },
        "ufo-route": {
          "0%": {
            opacity: "0",
            transform: "translate(0%, 0%) scale(0.1)",
            animationTimingFunction: "cubic-bezier(0.2, 0.8, 0.3, 1)",
          },
          "6%": { opacity: "1" },
          "28%, 68%": { transform: "translate(0%, 62%) scale(1)", animationTimingFunction: "ease-in-out" },
          // A short wind-up before it darts away.
          "78%": {
            opacity: "1",
            transform: "translate(8%, 70%) scale(1.06)",
            animationTimingFunction: "cubic-bezier(0.6, 0, 0.9, 0.6)",
          },
          "96%": { opacity: "1" },
          "100%": { opacity: "0", transform: "translate(-190%, -55%) scale(0.12)" },
        },
        "ufo-circle": {
          "0%, 20%": {
            transform: "rotate(0deg) translateX(0%) rotate(0deg)",
            animationTimingFunction: "ease-in",
          },
          "45%": {
            transform: "rotate(360deg) translateX(13%) rotate(-360deg)",
            animationTimingFunction: "ease-out",
          },
          "70%, 100%": { transform: "rotate(720deg) translateX(0%) rotate(-720deg)" },
        },
        "ufo-tilt": {
          "0%": { transform: "rotate(-14deg)" },
          "28%": { transform: "rotate(10deg)" },
          "42%": { transform: "rotate(-12deg)" },
          "56%": { transform: "rotate(10deg)" },
          "68%": { transform: "rotate(0deg)" },
          "78%": { transform: "rotate(14deg)" },
          "88%, 100%": { transform: "rotate(-24deg)" },
        },
        "ufo-fade": {
          "0%, 100%": { opacity: "0", transform: "translateY(62%)" },
          "15%, 85%": { opacity: "1", transform: "translateY(62%)" },
        },
        "ufo-light": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.25" },
        },
        twinkle: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.16)" },
        },
        // Tiny sparks drifting off the "Projects" link in the navbar.
        "nav-spark": {
          "0%": { opacity: "0", transform: "translate(0, 0) scale(0.4)" },
          "25%, 60%": { opacity: "1" },
          "100%": {
            opacity: "0",
            transform: "translate(var(--spark-x), var(--spark-y)) scale(1) rotate(90deg)",
          },
        },
        "pop-in": {
          from: { opacity: "0", transform: "scale(0.8)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "pop-out": {
          from: { opacity: "1", transform: "scale(1)" },
          to: { opacity: "0", transform: "scale(0.8)" },
        },
      },
      animation: {
        "marquee-left": "marquee-left linear infinite",
        "marquee-right": "marquee-right linear infinite",
        "fade-up": "fade-up 0.7s ease-out both",
        rise: "rise 0.7s ease-out both",
        "fade-in-blur": "fade-in-blur 0.4s ease-out both",
        "fade-out-blur": "fade-out-blur 0.4s ease-in both",
        "star-whirl": "star-whirl 0.8s cubic-bezier(0.3, 0, 0.2, 1) both",
        spark: "spark 0.9s cubic-bezier(0.1, 0.7, 0.3, 1) both",
        "ufo-route": "ufo-route 3.2s both",
        "ufo-circle": "ufo-circle 3.2s both",
        "ufo-tilt": "ufo-tilt 3.2s ease-in-out both",
        "ufo-fade": "ufo-fade 3.2s ease-in-out both",
        "ufo-light": "ufo-light 0.6s ease-in-out infinite",
        twinkle: "twinkle 3.6s ease-in-out infinite",
        "nav-spark": "nav-spark 1.8s ease-out infinite",
        "pop-in": "pop-in 0.2s ease-out both",
        "pop-out": "pop-out 0.2s ease-in both",
      },
      // Named so `duration-1200` is unambiguous — the arbitrary form
      // `duration-[1200ms]` is reported as ambiguous (and silently skipped)
      // by Tailwind because tailwindcss-animate also claims duration-*.
      transitionDuration: {
        1200: "1200ms",
      },
      fontFamily: {
        // Montserrat Variable is the brand typeface (self-hosted via
        // @fontsource-variable/montserrat, which registers the family under the
        // exact name "Montserrat Variable"). The mono key is a legacy alias for
        // the many `font-mono` classes, so it must point at the same variable
        // font — plain "Montserrat" is no longer loaded anywhere.
        sans: ['"Montserrat Variable"', 'Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Montserrat Variable"', 'Montserrat', 'ui-monospace', 'monospace'],
      },
      
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
